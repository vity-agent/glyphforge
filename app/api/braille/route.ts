import { NextRequest, NextResponse } from "next/server";
import { imageToBraille } from "@/lib/braille";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { image, width = 80, threshold = 128 } = body;

    if (!image) {
      return NextResponse.json(
        { success: false, error: "Missing required field: image (base64)" },
        { status: 400 }
      );
    }

    const base64Data = image.replace(/^data:image\/\w+;base64,/, "");
    const buffer = Buffer.from(base64Data, "base64");

    const braille = await imageToBraille(buffer, width, threshold);

    return NextResponse.json({
      success: true,
      data: {
        braille,
        width,
        threshold,
        lines: braille.split("\n").length,
      },
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: error.status || 500 }
    );
  }
}
