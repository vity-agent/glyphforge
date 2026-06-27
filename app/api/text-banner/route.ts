import { NextRequest, NextResponse } from "next/server";
import { textToBanner, listFonts } from "@/lib/figlet";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { text, font = "Slant" } = body;

    if (!text) {
      return NextResponse.json(
        { success: false, error: "Missing required field: text" },
        { status: 400 }
      );
    }

    const banner = await textToBanner(text, font);

    return NextResponse.json({
      success: true,
      data: {
        banner,
        text,
        font,
      },
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: error.status || 500 }
    );
  }
}

export async function GET() {
  try {
    const fonts = listFonts();
    return NextResponse.json({
      success: true,
      data: { fonts, count: fonts.length },
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
