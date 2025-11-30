import React from "react";

interface QuizQuestionProps {
  question: string;
  variant?: "remotion" | "client";
}

export function QuizQuestion({ question, variant = "client" }: QuizQuestionProps) {
  if (variant === "remotion") {
    return (
      <div
        style={{
          fontSize: "48px",
          fontWeight: "600",
          marginBottom: "40px",
          lineHeight: "1.4",
        }}
      >
        {question}
      </div>
    );
  }

  return (
    <div className="text-sm font-semibold mb-3 text-center leading-tight px-2">
      {question}
    </div>
  );
}

