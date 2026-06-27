import { NextRequest, NextResponse } from "next/server";
import { imageToUnicodeBlock } from "@/lib/pixelate";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { image, width = 60 } = body;

    if (!image) {
      return NextResponse.json(
        { success: false, error: "Missing required field: image (base64)" },
        { status: 400 }
      );
    }

    const base64Data = image.replace(/^data:image\/\w+;base64,/, "");
    const buffer = Buffer.from(base64Data, "base64");

    const blocks = await imageToUnicodeBlock(buffer, width);

    return NextResponse.json({
      success: true,
      data: {
        art: blocks,
        width,
        lines: blocks.split("\n").length,
        note: "Unicode half-block art with ANSI color. Use cat or less -R to view in terminal.",
      },
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: error.status || 500 }
    );
  }
}
