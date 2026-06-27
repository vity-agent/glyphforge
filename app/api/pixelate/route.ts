import { NextRequest, NextResponse } from "next/server";
import { pixelateImage } from "@/lib/pixelate";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { image, pixelSize = 8, colors = 16 } = body;

    if (!image) {
      return NextResponse.json(
        { success: false, error: "Missing required field: image (base64)" },
        { status: 400 }
      );
    }

    const base64Data = image.replace(/^data:image\/\w+;base64,/, "");
    const buffer = Buffer.from(base64Data, "base64");

    const resultBuffer = await pixelateImage(buffer, pixelSize, colors);
    const resultBase64 = resultBuffer.toString("base64");

    return NextResponse.json({
      success: true,
      data: {
        image: resultBase64,
        format: "png",
        pixelSize,
        colors,
      },
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: error.status || 500 }
    );
  }
}
