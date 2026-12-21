// Nạp các chương truyện trong content/story/chapters. Luồng Cốt truyện sở hữu thư mục này.

export interface StoryLine {
  nguoiNoi: string;
  loi: string;
}

export interface StoryScene {
  ma: string;
  /** Thời điểm phát cảnh: truoc_tran | sau_tran_thang | sau_tran_thua. */
  luc: string;
  /** Mã các lá bài xuất hiện trong cảnh, để lớp trình diễn chiếu hình tương ứng. */
  theBai: string[];
  loiThoai: StoryLine[];
}

export interface StoryChapter {
  ma: string;
  tieuDe: string;
  vung: string;
  canh: StoryScene[];
}

const modules = import.meta.glob<StoryChapter>('../../content/story/chapters/*.json', {
  eager: true,
  import: 'default',
});

export const chapters: StoryChapter[] = Object.keys(modules)
  .sort()
  .map((path) => modules[path]!);

export function findScene(chapterMa: string, luc: string): StoryScene | null {
  const chapter = chapters.find((c) => c.ma === chapterMa);
  return chapter?.canh.find((s) => s.luc === luc) ?? null;
}
