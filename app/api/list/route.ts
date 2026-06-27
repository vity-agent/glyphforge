import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    success: true,
    data: {
      name: "glyphforge",
      description: "Image-to-text-art conversion API",
      version: "0.1.0",
      endpoints: [
        {
          path: "/api/ascii",
          method: "POST",
          price: "$0.05",
          description: "Convert image to ASCII art",
          params: { image: "base64 (required)", width: "80 (optional)", charset: "standard | detailed | simple | blocks (optional)" },
        },
        {
          path: "/api/braille",
          method: "POST",
          price: "$0.05",
          description: "Convert image to Braille Unicode art",
          params: { image: "base64 (required)", width: "80 (optional)", threshold: "128 (optional)" },
        },
        {
          path: "/api/color-ascii",
          method: "POST",
          price: "$0.10",
          description: "Convert image to ANSI-colored ASCII art for terminals",
          params: { image: "base64 (required)", width: "60 (optional)", charset: "standard | detailed | simple | blocks (optional)" },
        },
        {
          path: "/api/pixelate",
          method: "POST",
          price: "$0.05",
          description: "Pixelate image and return as base64 PNG",
          params: { image: "base64 (required)", pixelSize: "8 (optional)", colors: "16 (optional)" },
        },
        {
          path: "/api/unicode-block",
          method: "POST",
          price: "$0.10",
          description: "Convert image to Unicode block art with color",
          params: { image: "base64 (required)", width: "60 (optional)" },
        },
        {
          path: "/api/text-banner",
          method: "POST",
          price: "$0.05",
          description: "Convert text to ASCII art banner (FIGlet)",
          params: { text: "string (required)", font: "Slant (optional, GET /api/text-banner for font list)" },
        },
        {
          path: "/api/list",
          method: "GET",
          price: "FREE",
          description: "List all available endpoints with pricing",
          params: {},
        },
      ],
    },
  });
}
