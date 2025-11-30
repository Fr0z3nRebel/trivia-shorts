import React from "react";

interface QuestionCounterProps {
  current: number;
  total: number;
  variant?: "remotion" | "client";
}

export function QuestionCounter({ current, total, variant = "client" }: QuestionCounterProps) {
  if (variant === "remotion") {
    return (
      <div
        style={{
          position: "absolute",
          bottom: "40px",
          right: "40px",
          fontSize: "24px",
          opacity: 0.7,
        }}
      >
        {current} / {total}
      </div>
    );
  }

  return (
    <div className="absolute bottom-2 right-2 text-xs opacity-70">
      {current} / {total}
    </div>
  );
}

