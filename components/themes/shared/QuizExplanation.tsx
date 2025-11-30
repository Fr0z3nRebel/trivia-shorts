import React from "react";

interface QuizExplanationProps {
  explanation: string | undefined;
  primaryColor: string;
  variant?: "remotion" | "client";
  show?: boolean;
}

export function QuizExplanation({
  explanation,
  primaryColor,
  variant = "client",
  show = true,
}: QuizExplanationProps) {
  // Always reserve fixed space to prevent any layout shift when explanation appears
  if (variant === "remotion") {
    return (
      <div
        style={{
          marginTop: "60px",
          fontSize: "32px",
          color: primaryColor,
          fontStyle: "italic",
          height: "96px", // Fixed height to prevent layout shift (enough for 2-3 lines)
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          opacity: show && explanation ? 1 : 0, // Fade in/out instead of removing from layout
          transition: "opacity 0.3s",
          overflow: "hidden", // Prevent content from expanding beyond fixed height
        }}
      >
        {explanation || ""}
      </div>
    );
  }

  return (
    <div
      className="mt-3 text-xs italic text-center px-2"
      style={{
        color: primaryColor,
        height: "40px", // Fixed height to prevent layout shift (enough for 2-3 lines)
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: show && explanation ? 1 : 0, // Fade in/out instead of removing from layout
        transition: "opacity 0.3s",
        overflow: "hidden", // Prevent content from expanding beyond fixed height
      }}
    >
      {explanation || ""}
    </div>
  );
}

