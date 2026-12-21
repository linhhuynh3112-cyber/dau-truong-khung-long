import { config } from './data';
import { t } from './i18n';
import { mountFpsMeter } from './perf/fps';
import { createStage } from './stage/stage';
import { App, shell } from './ui/app';
import './ui/style.css';

// Tham số địa chỉ dùng khi thử nghiệm:
//   ?seed=123   chơi lại đúng một ván
//   ?fps=1      hiện đồng hồ khung hình
//   ?nhanh=1    bỏ hoạt cảnh và thời gian chờ (dùng cho kiểm thử tự động)
//   ?tudong=12  máy chơi thay người 12 hành động (đo hiệu năng, chụp ảnh kiểm thử)
const params = new URLSearchParams(location.search);
const fast = params.has('nhanh') || matchMedia('(prefers-reduced-motion: reduce)').matches;
const seed = Number(params.get('seed') ?? Date.now() % 1_000_000) >>> 0;

document.title = t('app.title');
const root = document.querySelector<HTMLElement>('#app')!;
root.innerHTML = shell();

const canvas = root.querySelector<HTMLCanvasElement>('#stage')!;
const stage = createStage(canvas, config.soDuong, fast ? 0 : 1);
if (params.has('fps')) mountFpsMeter(() => stage.stats());

const app = new App(root, stage, seed, fast ? 0 : 650);
void app.newGame().then(() => app.autoPlay(Number(params.get('tudong') ?? 0)));
