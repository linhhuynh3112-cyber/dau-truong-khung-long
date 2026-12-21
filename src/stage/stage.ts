// SÂN KHẤU 3D — luồng Đồ họa sở hữu thư mục src/stage.
// Sân khấu chỉ đọc sự kiện của bộ luật (GameEvent) và diễn lại; không tự quyết định luật.
// Bản khung dùng hình khối tạm thời. Thay bằng mô hình glTF theo docs/luong/do-hoa.md.

import {
  AmbientLight,
  BoxGeometry,
  Color,
  ConeGeometry,
  CylinderGeometry,
  DirectionalLight,
  Group as Object3DGroup,
  Mesh,
  MeshStandardMaterial,
  PerspectiveCamera,
  Scene,
  SphereGeometry,
  Vector3,
  WebGLRenderer,
} from 'three';
import { cardByMa } from '../data';
import type { DinoCard, GameEvent, Group, PlayerIndex, Rig } from '../rules/types';

export interface StageStats {
  drawCalls: number;
  triangles: number;
}

export interface Stage {
  readonly is3D: boolean;
  /** Diễn lần lượt các sự kiện; Promise xong khi hoạt cảnh cuối cùng kết thúc. */
  play(events: GameEvent[]): Promise<void>;
  /** Vị trí một ô trên màn hình, tính theo phần trăm của khung bàn đấu. */
  anchor(player: PlayerIndex, lane: number): { x: number; y: number };
  resize(): void;
  stats(): StageStats | null;
}

const LANE_GAP = 2.5;
const ROW_Z = 1.35;
const GROUP_COLOR: Record<Group, number> = {
  san_moi: 0xd9534f,
  giap_sung: 0xc9822b,
  co_dai: 0x5aa469,
  bay_luon: 0xe0b93b,
  duoi_nuoc: 0x3f8fd2,
};

const slotPosition = (player: PlayerIndex, lane: number, lanes: number): Vector3 =>
  new Vector3((lane - (lanes - 1) / 2) * LANE_GAP, 0, player === 0 ? ROW_Z : -ROW_Z);

/** Sân khấu phẳng: dùng khi thiết bị không có WebGL. Game vẫn chơi được đầy đủ. */
export function createFlatStage(lanes: number): Stage {
  return {
    is3D: false,
    play: async () => {},
    anchor: (player, lane) => ({ x: ((lane + 0.5) / lanes) * 100, y: player === 0 ? 66 : 22 }),
    resize: () => {},
    stats: () => null,
  };
}

interface Tween {
  start: number;
  duration: number;
  update: (k: number) => void;
  done: () => void;
}

export function createStage(canvas: HTMLCanvasElement, lanes: number, speed = 1): Stage {
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
  } catch {
    return createFlatStage(lanes);
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const scene = new Scene();
  const camera = new PerspectiveCamera(35, 1, 0.1, 100);
  scene.add(new AmbientLight(0xffffff, 1.1));
  const sun = new DirectionalLight(0xffffff, 1.6);
  sun.position.set(3, 8, 5);
  scene.add(sun);

  // Hình học và vật liệu dùng chung cho mọi khủng long: ít lệnh vẽ, ít bộ nhớ.
  const geo = {
    body: new SphereGeometry(0.5, 14, 10),
    head: new SphereGeometry(0.28, 12, 8),
    cone: new ConeGeometry(0.16, 0.6, 8),
    neck: new CylinderGeometry(0.13, 0.17, 1, 8),
    wing: new BoxGeometry(0.9, 0.05, 0.45),
    pad: new CylinderGeometry(0.95, 0.95, 0.08, 24),
  };
  const groupMaterial = {} as Record<Group, MeshStandardMaterial>;
  for (const g of Object.keys(GROUP_COLOR) as Group[]) {
    groupMaterial[g] = new MeshStandardMaterial({ color: GROUP_COLOR[g], flatShading: true, roughness: 0.8 });
  }
  const stone = new MeshStandardMaterial({ color: 0x9a9a92, flatShading: true, roughness: 1 });
  const padMaterial = [
    new MeshStandardMaterial({ color: 0xdfe8d8, roughness: 1 }),
    new MeshStandardMaterial({ color: 0xe9dfd3, roughness: 1 }),
  ];

  for (const player of [0, 1] as const) {
    for (let lane = 0; lane < lanes; lane++) {
      const pad = new Mesh(geo.pad, padMaterial[player]);
      pad.position.copy(slotPosition(player, lane, lanes));
      pad.position.y = -0.04;
      scene.add(pad);
    }
  }

  const units = new Map<number, Object3DGroup>();
  const tweens: Tween[] = [];
  let frame = 0;

  const render = () => renderer.render(scene, camera);
  const loop = (now: number) => {
    frame = 0;
    for (let i = tweens.length - 1; i >= 0; i--) {
      const tw = tweens[i]!;
      const k = tw.duration <= 0 ? 1 : Math.min(1, (now - tw.start) / tw.duration);
      tw.update(k);
      if (k >= 1) {
        tweens.splice(i, 1);
        tw.done();
      }
    }
    render();
    // Chỉ vẽ khi có chuyển động: màn hình đứng yên thì không tốn pin.
    if (tweens.length > 0) frame = requestAnimationFrame(loop);
  };
  const tween = (ms: number, update: (k: number) => void): Promise<void> =>
    new Promise((done) => {
      tweens.push({ start: performance.now(), duration: ms * speed, update, done });
      if (!frame) frame = requestAnimationFrame(loop);
    });

  function buildDino(card: DinoCard, player: PlayerIndex): Object3DGroup {
    const root = new Object3DGroup();
    const material = groupMaterial[card.nhom];
    const add = (g: keyof typeof geo, x: number, y: number, z: number, sx = 1, sy = 1, sz = 1) => {
      const m = new Mesh(geo[g], material);
      m.position.set(x, y, z);
      m.scale.set(sx, sy, sz);
      root.add(m);
      return m;
    };
    const shapes: Record<Rig, () => void> = {
      hai_chan: () => {
        add('body', 0, 0.75, 0, 0.8, 1.1, 1);
        add('head', 0, 1.35, -0.45);
        add('cone', 0, 0.55, 0.65).rotation.x = Math.PI / 2;
      },
      bon_chan_thap: () => {
        add('body', 0, 0.5, 0, 1.15, 0.75, 1.3);
        add('head', 0, 0.55, -0.75);
        add('cone', 0, 0.85, -0.9, 0.7, 0.7, 0.7).rotation.x = -Math.PI / 3;
      },
      bon_chan_co_dai: () => {
        add('body', 0, 0.65, 0.1, 1.1, 0.9, 1.4);
        add('neck', 0, 1.35, -0.55, 1, 1.2, 1).rotation.x = -Math.PI / 7;
        add('head', 0, 2.0, -0.8, 0.8, 0.8, 0.8);
      },
      co_canh: () => {
        add('body', 0, 1.3, 0, 0.6, 0.55, 1);
        add('head', 0, 1.4, -0.6, 0.8, 0.8, 1.2);
        add('wing', -0.7, 1.35, 0).rotation.z = 0.25;
        add('wing', 0.7, 1.35, 0).rotation.z = -0.25;
      },
      boi: () => {
        add('body', 0, 0.35, 0, 1, 0.55, 1.6);
        add('head', 0, 0.45, -0.95, 0.9, 0.8, 1.2);
        add('cone', 0, 0.35, 1, 1.2, 0.8, 0.4).rotation.x = Math.PI / 2;
      },
    };
    shapes[card.boXuong]();
    if (player === 0) root.rotation.y = 0;
    else root.rotation.y = Math.PI;
    root.userData.size = 0.55 + card.gia * 0.11;
    return root;
  }

  const handlers: { [K in GameEvent['type']]?: (e: Extract<GameEvent, { type: K }>) => Promise<void> | void } = {
    gameStarted: () => {
      for (const u of units.values()) scene.remove(u);
      units.clear();
      render();
    },
    dinoPlaced: (e) => {
      const card = cardByMa(e.cardMa) as DinoCard;
      const mesh = buildDino(card, e.player);
      mesh.position.copy(slotPosition(e.player, e.lane, lanes));
      const size = mesh.userData.size as number;
      mesh.scale.setScalar(0.001);
      scene.add(mesh);
      units.set(e.uid, mesh);
      // Nảy lên rồi về đúng cỡ.
      return tween(420, (k) => mesh.scale.setScalar(size * (k < 0.7 ? (k / 0.7) * 1.15 : 1.15 - ((k - 0.7) / 0.3) * 0.15)));
    },
    attackStarted: (e) => {
      const mesh = units.get(e.attackerUid);
      if (!mesh) return;
      const home = mesh.position.z;
      const reach = e.player === 0 ? -1.3 : 1.3;
      return tween(380, (k) => {
        mesh.position.z = home + reach * Math.sin(k * Math.PI);
      });
    },
    powerChanged: (e) => {
      const mesh = units.get(e.uid);
      if (!mesh) return;
      const size = mesh.userData.size as number;
      return tween(220, (k) => mesh.scale.setScalar(size * (1 + 0.18 * Math.sin(k * Math.PI))));
    },
    dinoDefeated: (e) => {
      const mesh = units.get(e.uid);
      if (!mesh) return;
      units.delete(e.uid);
      // Hóa đá rồi chìm xuống: không máu, không vết thương (GDD mục 6 và 9).
      mesh.traverse((o) => {
        if (o instanceof Mesh) o.material = stone;
      });
      const size = mesh.scale.x;
      return tween(380, (k) => {
        mesh.scale.setScalar(size * (1 - k));
        mesh.position.y = -0.4 * k;
      }).then(() => {
        scene.remove(mesh);
      });
    },
    eggBroken: () => {
      const base = camera.position.x;
      return tween(200, (k) => {
        camera.position.x = base + 0.12 * Math.sin(k * Math.PI * 4) * (1 - k);
      });
    },
  };

  const origin = new Vector3(0, 0, 0.15);
  const background = new Color(0xf4f1e8);
  renderer.setClearColor(background, 0);

  const stage: Stage = {
    is3D: true,
    async play(events) {
      for (const e of events) {
        const run = handlers[e.type] as ((ev: GameEvent) => Promise<void> | void) | undefined;
        if (run) await run(e);
      }
      render();
    },
    anchor(player, lane) {
      // Neo nhãn ở mép trước của ô, để nhãn nằm dưới chân khủng long chứ không che nó.
      const p = slotPosition(player, lane, lanes).add(new Vector3(0, 0, 0.95)).project(camera);
      return { x: (p.x * 0.5 + 0.5) * 100, y: (-p.y * 0.5 + 0.5) * 100 };
    },
    resize() {
      const { clientWidth: w, clientHeight: h } = canvas;
      if (w === 0 || h === 0) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      // Lùi máy quay cho đến khi cả ba đường đấu nằm gọn trong khung.
      const half = Math.tan((camera.fov * Math.PI) / 360);
      const distance = Math.max(8.2, (lanes * LANE_GAP + 1.2) / (2 * half * camera.aspect));
      camera.position.set(0, distance * 0.74, distance * 0.67);
      camera.lookAt(origin);
      camera.updateProjectionMatrix();
      camera.updateMatrixWorld();
      render();
    },
    stats: () => ({ drawCalls: renderer.info.render.calls, triangles: renderer.info.render.triangles }),
  };
  stage.resize();
  return stage;
}
