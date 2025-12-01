import React from "react";

interface QuestionCounterProps {
  current: number;
  total: number;
}

export function QuestionCounter({ current, total }: QuestionCounterProps) {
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

