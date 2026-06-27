import { NextRequest, NextResponse } from "next/server";
import { imageToColorAscii } from "@/lib/ascii";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { image, width = 60, charset = "standard" } = body;

    if (!image) {
      return NextResponse.json(
        { success: false, error: "Missing required field: image (base64)" },
        { status: 400 }
      );
    }

    const base64Data = image.replace(/^data:image\/\w+;base64,/, "");
    const buffer = Buffer.from(base64Data, "base64");

    const colored = await imageToColorAscii(buffer, width, charset);

    return NextResponse.json({
      success: true,
      data: {
        ascii: colored,
        width,
        charset,
        lines: colored.split("\n").length,
        note: "ANSI 24-bit color. Use cat or less -R to view in terminal.",
      },
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: error.status || 500 }
    );
  }
}
