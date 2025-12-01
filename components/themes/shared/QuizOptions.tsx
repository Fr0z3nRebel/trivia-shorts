import React from "react";

interface QuizOptionsProps {
  options: string[];
  correctAnswer: number;
  showAnswer: boolean;
  primaryColor: string;
  secondaryColor: string;
}

export function QuizOptions({
  options,
  correctAnswer,
  showAnswer,
  primaryColor,
  secondaryColor,
}: QuizOptionsProps) {
  return (
    <div
      style={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        gap: "24px",
        padding: "0 20px",
      }}
    >
      {options.map((option, index) => {
        const isCorrect = index === correctAnswer;
        const isSelected = showAnswer && isCorrect;

        return (
          <div
            key={index}
            style={{
              padding: "32px",
              borderRadius: "16px",
              backgroundColor: isSelected
                ? primaryColor
                : "rgba(255, 255, 255, 0.1)",
              border: "3px solid",
              borderColor: isSelected ? secondaryColor : "transparent",
              fontSize: "36px",
              fontWeight: isSelected ? "bold" : "normal",
              display: "flex",
              alignItems: "center",
              minHeight: "60px",
              transition: "all 0.3s",
            }}
          >
            <span style={{ flex: 1 }}>
              {String.fromCharCode(65 + index)}. {option}
            </span>
            <span
              style={{
                marginLeft: "16px",
                fontSize: "32px",
                width: "32px",
                opacity: isSelected ? 1 : 0,
                transition: "opacity 0.3s",
              }}
            >
              ✓
            </span>
          </div>
        );
      })}
    </div>
  );
}

