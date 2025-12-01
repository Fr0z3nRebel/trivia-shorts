import React from "react";

interface ProgressBarProps {
  progress: number; // 0 to 100
  primaryColor: string;
  show?: boolean;
}

export function ProgressBar({ progress, primaryColor, show = true }: ProgressBarProps) {
  return (
    <div
      style={{
        width: "100%",
        maxWidth: "800px",
        margin: "0 auto 40px",
        height: "8px",
        borderRadius: "4px",
        overflow: "hidden",
        backgroundColor: "rgba(255, 255, 255, 0.2)",
        opacity: show ? 1 : 0,
        transition: "opacity 0.3s",
      }}
    >
      <div
        style={{
          width: `${progress}%`,
          height: "100%",
          backgroundColor: primaryColor,
        }}
      />
    </div>
  );
}

