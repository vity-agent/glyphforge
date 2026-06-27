/**
 * ANSI color utilities for terminal output
 */

export function ansi24bit(r: number, g: number, b: number, text: string): string {
  return `\x1b[38;2;${r};${g};${b}m${text}\x1b[0m`;
}

export function ansiBg24bit(r: number, g: number, b: number, text: string): string {
  return `\x1b[48;2;${r};${g};${b}m${text}\x1b[0m`;
}

export function ansiColorAndBg(
  fgR: number, fgG: number, fgB: number,
  bgR: number, bgG: number, bgB: number,
  text: string
): string {
  return `\x1b[38;2;${fgR};${fgG};${fgB}m\x1b[48;2;${bgR};${bgG};${bgB}m${text}\x1b[0m`;
}

// Convert RGB to nearest ANSI 256 color index (for fallback)
export function rgbToAnsi256(r: number, g: number, b: number): number {
  if (r === g && g === b) {
    if (r < 8) return 16;
    if (r > 248) return 231;
    return Math.round(((r - 8) / 247) * 24) + 232;
  }
  return (
    16 +
    Math.round((r / 255) * 5) * 36 +
    Math.round((g / 255) * 5) * 6 +
    Math.round((b / 255) * 5)
  );
}
