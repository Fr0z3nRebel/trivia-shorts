"use client";

import { useState } from "react";
import { Quiz } from "@/types/quiz";
import VideoPreview from "./VideoPreview";
import VideoDemo from "./VideoDemo";

interface VideoExporterProps {
  quiz: Quiz;
}

export default function VideoExporter({ quiz }: VideoExporterProps) {
  const [exporting, setExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);
  const [exportStage, setExportStage] = useState<string>("");
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [showDemo, setShowDemo] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleExport = async () => {
    setExporting(true);
    setExportProgress(0);

    // Generate export ID for progress tracking
    const exportId = `export-${Date.now()}-${Math.random().toString(36).substring(7)}`;

    try {
      // Start polling for progress
      const progressInterval = setInterval(async () => {
        try {
          const progressResponse = await fetch(`/api/export-progress?id=${exportId}`);
          if (progressResponse.ok) {
            const progress = await progressResponse.json();
            
            // Calculate overall progress
            // Bundling: 0-5%, Rendering + Encoding: 5-95%, Complete: 100%
            // Note: Encoding happens concurrently with rendering in Remotion
            let overallProgress = 0;
            let stageText = "";
            
            if (progress.stage === "bundling") {
              overallProgress = 2;
              stageText = "Bundling Remotion code...";
            } else if (progress.stage === "rendering" || progress.stage === "encoding") {
              // Rendering and encoding happen together, so we track both
              // Rendering accounts for 60% of work, encoding for 30%
              const renderProgress = progress.totalFrames > 0 
                ? (progress.renderedFrames / progress.totalFrames) * 60 
                : 0;
              const encodeProgress = progress.totalFrames > 0
                ? (progress.encodedFrames / progress.totalFrames) * 30
                : 0;
              
              // Total progress is sum of both (they happen concurrently)
              overallProgress = 5 + renderProgress + encodeProgress;
              
              if (progress.renderedFrames >= progress.totalFrames) {
                stageText = `Encoding video: ${progress.encodedFrames}/${progress.totalFrames} frames`;
              } else {
                stageText = `Rendering frames: ${progress.renderedFrames}/${progress.totalFrames}`;
              }
            } else if (progress.stage === "complete") {
              overallProgress = 95;
              stageText = "Finalizing video...";
            } else if (progress.stage === "error") {
              clearInterval(progressInterval);
              throw new Error(progress.error || "Export failed");
            }
            
            setExportProgress(Math.min(overallProgress, 95)); // Cap at 95% until download starts
            setExportStage(stageText);
          }
        } catch (err) {
          // Progress polling failed, but don't stop the export
          console.error("Progress polling error:", err);
        }
      }, 2000); // Poll every 2 seconds

      // Start the export
      const response = await fetch("/api/export-video", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ quiz, exportId }),
      });

      clearInterval(progressInterval);
      setExportProgress(100);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: "Export failed" }));
        throw new Error(errorData.error || "Export failed");
      }
      
      // Get the video blob and trigger download
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${quiz.title.replace(/\s+/g, "-")}.mp4`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error("Export error:", error);
      alert(error instanceof Error ? error.message : "Failed to export video. Please try again.");
    } finally {
      setExporting(false);
      setExportStage("");
      setTimeout(() => setExportProgress(0), 2000);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-gray-900">Export Video</h2>

      <div className="mb-6">
        <div className="flex justify-center gap-4 mb-4">
          <button
            onClick={() => {
              setShowDemo(false);
              setIsPlaying(false);
            }}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              !showDemo
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            Preview
          </button>
          <button
            onClick={() => {
              setShowDemo(true);
              setIsPlaying(true);
            }}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              showDemo
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            Demo Video
          </button>
        </div>

        <div className="bg-black rounded-lg overflow-hidden mb-4 mx-auto" style={{ aspectRatio: "9/16", maxWidth: "320px", maxHeight: "568px" }}>
          <div
            style={{
              width: "1080px",
              height: "1920px",
              transform: "scale(0.2963)", // 320/1080 = 0.2963
              transformOrigin: "top left",
            }}
          >
            {showDemo ? (
              <VideoDemo
                quiz={quiz}
                isPlaying={isPlaying}
                onTogglePlay={() => setIsPlaying(!isPlaying)}
              />
            ) : (
              <VideoPreview
                quiz={quiz}
                currentQuestionIndex={currentQuestionIndex}
                onQuestionChange={setCurrentQuestionIndex}
              />
            )}
          </div>
        </div>

        {showDemo ? (
          <div className="flex justify-center mb-4">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition shadow-lg"
            >
              {isPlaying ? "⏸ Pause" : "▶ Play"}
            </button>
          </div>
        ) : (
          <div className="flex justify-center gap-2 mb-4">
            <button
              onClick={() =>
                setCurrentQuestionIndex(
                  currentQuestionIndex > 0
                    ? currentQuestionIndex - 1
                    : quiz.questions.length - 1
                )
              }
              className="px-4 py-2 bg-gray-200 text-gray-900 font-semibold rounded-lg hover:bg-gray-300 transition"
            >
              ← Prev
            </button>
            <button
              onClick={() =>
                setCurrentQuestionIndex(
                  currentQuestionIndex < quiz.questions.length - 1
                    ? currentQuestionIndex + 1
                    : 0
                )
              }
              className="px-4 py-2 bg-gray-200 text-gray-900 font-semibold rounded-lg hover:bg-gray-300 transition"
            >
              Next →
            </button>
          </div>
        )}

        <div className="bg-gray-100 rounded-lg p-4 mb-4">
          <h3 className="font-semibold mb-2">Video Settings</h3>
          <ul className="text-sm text-gray-600 space-y-1">
            <li>Resolution: 1080x1920 (YouTube Shorts format)</li>
            <li>Frame Rate: 30 FPS</li>
            <li>Duration: ~{Math.round((quiz.questions.length * 10) / 60)} minutes</li>
            <li>Questions: {quiz.questions.length}</li>
          </ul>
        </div>

        {exporting && (
          <div className="mb-4">
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>{exportStage || "Starting export..."}</span>
              <span>{Math.round(exportProgress)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2.5">
              <div
                className="bg-blue-600 h-2.5 rounded-full transition-all duration-300"
                style={{ width: `${exportProgress}%` }}
              />
            </div>
          </div>
        )}

        <button
          onClick={handleExport}
          disabled={exporting}
          className="w-full bg-green-600 text-white py-3 rounded-lg font-medium hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
        >
          {exporting ? "Exporting..." : "Export Video"}
        </button>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <p className="text-sm text-green-800">
          <strong>Ready to Export!</strong> Video export is now fully configured with Remotion.
          Click the export button to generate your YouTube Shorts video.
        </p>
      </div>
    </div>
  );
}

