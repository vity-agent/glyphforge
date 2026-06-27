import { Jimp } from "jimp";

export type Charset = "standard" | "detailed" | "simple" | "blocks";

const CHARSETS: Record<Charset, string> = {
  standard: "@%#*+=-:. ",
  detailed:
    "$@B%8&WM#*oahkbdpqwmZO0QLCJUYXzcvunxrjft/\\|()1{}[]?-_+~<>i!lI;:,\"^`'. ",
  simple: "#. ",
  blocks: "\u2588\u2593\u2592\u2591 ",
};

export function getCharset(name: string): string {
  return CHARSETS[name as Charset] || CHARSETS.standard;
}

function luminance(r: number, g: number, b: number): number {
  return 0.299 * r + 0.587 * g + 0.114 * b;
}

export async function imageToAscii(
  imageBuffer: Buffer,
  width: number = 80,
  charsetName: string = "standard"
): Promise<string> {
  const chars = getCharset(charsetName);
  const img = await Jimp.fromBuffer(imageBuffer);

  const aspectRatio = img.height / img.width;
  // Terminal chars are ~2x taller than wide, so halve the height in chars
  const height = Math.round(width * aspectRatio * 0.5);

  img.resize({ w: width, h: height });

  const lines: string[] = [];
  for (let y = 0; y < height; y++) {
    let line = "";
    for (let x = 0; x < width; x++) {
      const pixel = img.getPixelColor(x, y);
      const r = (pixel >> 24) & 0xff;
      const g = (pixel >> 16) & 0xff;
      const b = (pixel >> 8) & 0xff;
      const lum = luminance(r, g, b);
      const idx = Math.round((lum / 255) * (chars.length - 1));
      line += chars[idx];
    }
    lines.push(line);
  }
  return lines.join("\n");
}

export async function imageToColorAscii(
  imageBuffer: Buffer,
  width: number = 60,
  charsetName: string = "standard"
): Promise<string> {
  const chars = getCharset(charsetName);
  const img = await Jimp.fromBuffer(imageBuffer);

  const aspectRatio = img.height / img.width;
  const height = Math.round(width * aspectRatio * 0.5);

  img.resize({ w: width, h: height });

  const lines: string[] = [];
  for (let y = 0; y < height; y++) {
    let line = "";
    for (let x = 0; x < width; x++) {
      const pixel = img.getPixelColor(x, y);
      const r = (pixel >> 24) & 0xff;
      const g = (pixel >> 16) & 0xff;
      const b = (pixel >> 8) & 0xff;
      const lum = luminance(r, g, b);
      const idx = Math.round((lum / 255) * (chars.length - 1));
      // ANSI 24-bit true color
      line += `\x1b[38;2;${r};${g};${b}m${chars[idx]}`;
    }
    line += "\x1b[0m";
    lines.push(line);
  }
  return lines.join("\n");
}
