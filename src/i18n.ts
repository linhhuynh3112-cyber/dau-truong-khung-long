import doHoa from '../content/strings/do-hoa.vi.json';
import gameplay from '../content/strings/gameplay.vi.json';
import hieuNang from '../content/strings/hieu-nang.vi.json';
import vi from '../content/strings/vi.json';

// Mỗi luồng thêm lời mới vào tệp của riêng mình, nên hai luồng không bao giờ sửa cùng một tệp.
// vi.json (của luồng Cốt truyện) nạp sau cùng: khóa trùng thì lời trong vi.json thắng.
// Đó là cách Cốt truyện chỉnh câu chữ của luồng khác mà không sửa tệp của họ.
const strings: Record<string, string> = { ...doHoa, ...gameplay, ...hieuNang, ...vi };

/** Lấy lời tiếng Việt theo khóa. Mọi chữ hiện trên màn hình đều đi qua hàm này. */
export function t(key: string, params: Record<string, string | number> = {}): string {
  const template = strings[key];
  if (template === undefined) return key;
  return template.replace(/\{(\w+)\}/g, (_, name: string) => String(params[name] ?? `{${name}}`));
}
