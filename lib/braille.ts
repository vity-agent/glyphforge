import { Jimp } from "jimp";

// Braille Unicode block starts at U+2800
// Each braille character encodes a 2x4 dot grid:
// Dot positions:  1 4
//                 2 5
//                 3 6
//                 7 8
// Bit mapping: bit0=dot1, bit1=dot2, bit2=dot3, bit3=dot4, bit4=dot5, bit5=dot6, bit6=dot7, bit7=dot8

const BRAILLE_BASE = 0x2800;
// Map (col, row) within 2x4 cell to bit position
const DOT_MAP: number[][] = [
  [0, 3, 1, 4, 2, 5, 6, 7], // col 0: rows 0-3 -> bits 0,3,1,4... actually let's use standard mapping
];

// Standard braille dot positions for a 2-wide, 4-tall grid:
// (0,0)=bit0  (1,0)=bit3
// (0,1)=bit1  (1,1)=bit4
// (0,2)=bit2  (1,2)=bit5
// (0,3)=bit6  (1,3)=bit7
function dotBit(col: number, row: number): number {
  const map = [
    [0, 3],
    [1, 4],
    [2, 5],
    [6, 7],
  ];
  return map[row][col];
}

export async function imageToBraille(
  imageBuffer: Buffer,
  width: number = 80,
  threshold: number = 128
): Promise<string> {
  const img = await Jimp.fromBuffer(imageBuffer);

  // Each braille char = 2 pixels wide, 4 pixels tall
  // So pixel width = char width * 2, pixel height = char height * 4
  const pixelWidth = width * 2;
  const aspectRatio = img.height / img.width;
  // Adjust for character aspect ratio (~2:1 height:width for terminal chars)
  const pixelHeight = Math.round(pixelWidth * aspectRatio * 0.5) * 2;
  // Make sure pixelHeight is multiple of 4
  const adjustedHeight = Math.ceil(pixelHeight / 4) * 4;

  img.resize({ w: pixelWidth, h: adjustedHeight });

  const charRows = adjustedHeight / 4;
  const lines: string[] = [];

  for (let cy = 0; cy < charRows; cy++) {
    let line = "";
    for (let cx = 0; cx < width; cx++) {
      let bits = 0;
      for (let dy = 0; dy < 4; dy++) {
        for (let dx = 0; dx < 2; dx++) {
          const px = cx * 2 + dx;
          const py = cy * 4 + dy;
          if (px < pixelWidth && py < adjustedHeight) {
            const pixel = img.getPixelColor(px, py);
            const r = (pixel >> 24) & 0xff;
            const g = (pixel >> 16) & 0xff;
            const b = (pixel >> 8) & 0xff;
            const lum = 0.299 * r + 0.587 * g + 0.114 * b;
            if (lum < threshold) {
              bits |= 1 << dotBit(dx, dy);
            }
          }
        }
      }
      line += String.fromCharCode(BRAILLE_BASE + bits);
    }
    lines.push(line);
  }
  return lines.join("\n");
}
