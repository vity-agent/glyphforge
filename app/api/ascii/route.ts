import { NextRequest, NextResponse } from "next/server";
import { imageToAscii } from "@/lib/ascii";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { image, width = 80, charset = "standard" } = body;

    if (!image) {
      return NextResponse.json(
        { success: false, error: "Missing required field: image (base64)" },
        { status: 400 }
      );
    }

    // Strip data URL prefix if present
    const base64Data = image.replace(/^data:image\/\w+;base64,/, "");
    const buffer = Buffer.from(base64Data, "base64");

    const ascii = await imageToAscii(buffer, width, charset);

    return NextResponse.json({
      success: true,
      data: {
        ascii,
        width,
        charset,
        lines: ascii.split("\n").length,
      },
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: error.status || 500 }
    );
  }
}
