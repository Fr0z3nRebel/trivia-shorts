import React from "react";

interface QuizQuestionProps {
  question: string;
}

export function QuizQuestion({ question }: QuizQuestionProps) {
  return (
    <div
      style={{
        fontSize: "48px",
        fontWeight: "600",
        marginBottom: "40px",
        textAlign: "center",
        lineHeight: "1.4",
        padding: "0 20px",
      }}
    >
      {question}
    </div>
  );
}

