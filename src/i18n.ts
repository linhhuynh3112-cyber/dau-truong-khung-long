import vi from '../content/strings/vi.json';

const strings = vi as Record<string, string>;

/** Lấy lời tiếng Việt theo khóa. Mọi chữ hiện trên màn hình đều đi qua hàm này. */
export function t(key: string, params: Record<string, string | number> = {}): string {
  const template = strings[key];
  if (template === undefined) return key;
  return template.replace(/\{(\w+)\}/g, (_, name: string) => String(params[name] ?? `{${name}}`));
}
