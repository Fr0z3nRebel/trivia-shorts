import React from "react";

interface QuizExplanationProps {
  explanation: string | undefined;
  primaryColor: string;
  show?: boolean;
}

export function QuizExplanation({
  explanation,
  primaryColor,
  show = true,
}: QuizExplanationProps) {
  return (
    <div
      style={{
        marginTop: "40px",
        fontSize: "32px",
        fontStyle: "italic",
        textAlign: "center",
        color: primaryColor,
        height: "96px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "0 20px",
        opacity: show && explanation ? 1 : 0,
        transition: "opacity 0.3s",
        overflow: "hidden",
      }}
    >
      {explanation || ""}
    </div>
  );
}

