import { NextRequest, NextResponse } from "next/server";
import { Quiz } from "@/types/quiz";
import { readFile } from "fs/promises";

// Increase timeout for video rendering (up to 5 minutes)
export const maxDuration = 300;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const quiz: Quiz = body.quiz;
    const exportId: string = body.exportId || `export-${Date.now()}-${Math.random().toString(36).substring(7)}`;

    if (!quiz) {
      return NextResponse.json(
        { error: "Quiz data is required" },
        { status: 400 }
      );
    }

    if (!quiz.questions || quiz.questions.length === 0) {
      return NextResponse.json(
        { error: "Quiz must have at least one question" },
        { status: 400 }
      );
    }

    console.log("Starting video export for quiz:", quiz.title);
    
    // Dynamically import Remotion server code to avoid bundling issues
    const { renderQuizVideo } = await import("@/lib/remotion-server");

    // Render the video (this will update progress in the store)
    console.log("Calling renderQuizVideo with exportId:", exportId);
    const outputPath = await renderQuizVideo(quiz, exportId);
    console.log("Video rendered successfully:", outputPath);

    // Read the video file
    const videoBuffer = await readFile(outputPath);

    // Clean up the temporary file (optional, but good practice)
    // Note: In production, you might want to keep files for a period or use a storage service

    // Clean up progress entry
    const { deleteProgress } = await import("@/lib/progress-store");
    deleteProgress(exportId);

    // Return the video as a blob
    return new NextResponse(videoBuffer, {
      headers: {
        "Content-Type": "video/mp4",
        "Content-Disposition": `attachment; filename="${quiz.title.replace(/\s+/g, "-")}.mp4"`,
      },
    });
  } catch (error) {
    console.error("Export error:", error);
    const errorMessage = error instanceof Error ? error.message : "Failed to export video";
    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    );
  }
}

