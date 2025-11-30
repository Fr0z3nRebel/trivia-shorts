import React from "react";

interface ProgressBarProps {
  progress: number; // 0 to 1 for remotion, 0 to 100 for client
  primaryColor: string;
  variant?: "remotion" | "client";
  show?: boolean;
}

export function ProgressBar({ progress, primaryColor, variant = "client", show = true }: ProgressBarProps) {
  // Always reserve space to prevent layout shift when progress bar is hidden
  if (variant === "remotion") {
    return (
      <div
        style={{
          width: "100%",
          maxWidth: "800px",
          margin: "0 auto 40px",
          height: "8px",
          backgroundColor: "rgba(255, 255, 255, 0.2)",
          borderRadius: "4px",
          overflow: "hidden",
          opacity: show ? 1 : 0, // Fade out instead of removing from layout
          transition: "opacity 0.3s",
        }}
      >
        <div
          style={{
            width: `${progress * 100}%`,
            height: "100%",
            backgroundColor: primaryColor,
          }}
        />
      </div>
    );
  }

  return (
    <div
      className="w-full max-w-[90%] rounded-full mb-3 overflow-hidden"
      style={{
        height: "4px", // Fixed height
        backgroundColor: "rgba(255, 255, 255, 0.2)",
        opacity: show ? 1 : 0, // Fade out instead of removing from layout
        transition: "opacity 0.3s",
      }}
    >
      <div
        className="h-full rounded-full"
        style={{
          width: `${progress}%`,
          backgroundColor: primaryColor,
        }}
      />
    </div>
  );
}

