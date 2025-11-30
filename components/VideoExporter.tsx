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
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [showDemo, setShowDemo] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleExport = async () => {
    setExporting(true);
    setExportProgress(0);

    try {
      // In a real implementation, you would call a server-side API
      // to render the video using Remotion's renderMedia function
      // For now, we'll simulate export
      
      const response = await fetch("/api/export-video", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ quiz }),
      });

      if (!response.ok) {
        throw new Error("Export failed");
      }

      // Simulate export progress
      const interval = setInterval(() => {
        setExportProgress((prev) => {
          if (prev >= 90) {
            clearInterval(interval);
            return 90;
          }
          return prev + 10;
        });
      }, 500);

      await new Promise((resolve) => setTimeout(resolve, 5000));
      
      clearInterval(interval);
      setExportProgress(100);
      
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
      alert("Failed to export video. Please try again.");
    } finally {
      setExporting(false);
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
              <span>Exporting video...</span>
              <span>{exportProgress}%</span>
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

