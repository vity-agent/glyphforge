import { Jimp } from "jimp";

function quantizeColor(r: number, g: number, b: number, levels: number): [number, number, number] {
  const step = 255 / (levels - 1);
  return [
    Math.round(Math.round(r / step) * step),
    Math.round(Math.round(g / step) * step),
    Math.round(Math.round(b / step) * step),
  ];
}

export async function pixelateImage(
  imageBuffer: Buffer,
  pixelSize: number = 8,
  colors: number = 16
): Promise<Buffer> {
  const img = await Jimp.fromBuffer(imageBuffer);

  const w = img.width;
  const h = img.height;

  // Quantize color levels per channel based on total color count
  // For N total colors, use cube root for per-channel levels
  const levelsPerChannel = Math.max(2, Math.round(Math.cbrt(colors)));

  for (let y = 0; y < h; y += pixelSize) {
    for (let x = 0; x < w; x += pixelSize) {
      // Sample the center pixel of the block
      const cx = Math.min(x + Math.floor(pixelSize / 2), w - 1);
      const cy = Math.min(y + Math.floor(pixelSize / 2), h - 1);
      const pixel = img.getPixelColor(cx, cy);
      let r = (pixel >> 24) & 0xff;
      let g = (pixel >> 16) & 0xff;
      let b = (pixel >> 8) & 0xff;

      // Quantize
      [r, g, b] = quantizeColor(r, g, b, levelsPerChannel);

      // Fill the block
      for (let dy = 0; dy < pixelSize && y + dy < h; dy++) {
        for (let dx = 0; dx < pixelSize && x + dx < w; dx++) {
          img.setPixelColor(
            ((r << 24) | (g << 16) | (b << 8) | 0xff) >>> 0,
            x + dx,
            y + dy
          );
        }
      }
    }
  }

  return img.getBuffer("image/png" as any);
}

export async function imageToUnicodeBlock(
  imageBuffer: Buffer,
  width: number = 60
): Promise<string> {
  const img = await Jimp.fromBuffer(imageBuffer);

  // Each block char represents 1 pixel, using half-block for 2 rows per char
  const aspectRatio = img.height / img.width;
  const height = Math.round(width * aspectRatio * 0.5);

  img.resize({ w: width, h: height * 2 });

  const lines: string[] = [];
  for (let y = 0; y < height; y++) {
    let line = "";
    for (let x = 0; x < width; x++) {
      // Top pixel
      const topPixel = img.getPixelColor(x, y * 2);
      const tr = (topPixel >> 24) & 0xff;
      const tg = (topPixel >> 16) & 0xff;
      const tb = (topPixel >> 8) & 0xff;

      // Bottom pixel
      const botPixel = img.getPixelColor(x, y * 2 + 1);
      const br = (botPixel >> 24) & 0xff;
      const bg = (botPixel >> 16) & 0xff;
      const bb = (botPixel >> 8) & 0xff;

      // Use upper half block character with foreground=top, background=bottom
      line += `\x1b[38;2;${tr};${tg};${tb}m\x1b[48;2;${br};${bg};${bb}m\u2580`;
    }
    line += "\x1b[0m";
    lines.push(line);
  }
  return lines.join("\n");
}
