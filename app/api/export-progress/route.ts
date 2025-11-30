import { NextRequest, NextResponse } from "next/server";
import { getProgress } from "@/lib/progress-store";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const exportId = searchParams.get("id");

  if (!exportId) {
    return NextResponse.json(
      { error: "Export ID is required" },
      { status: 400 }
    );
  }

  const progress = getProgress(exportId);

  if (!progress) {
    return NextResponse.json(
      { error: "Progress not found" },
      { status: 404 }
    );
  }

  return NextResponse.json(progress);
}

