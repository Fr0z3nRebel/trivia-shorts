import React from "react";

interface QuizOptionsProps {
  options: string[];
  correctAnswer: number;
  showAnswer: boolean;
  primaryColor: string;
  secondaryColor: string;
  variant?: "remotion" | "client";
}

export function QuizOptions({
  options,
  correctAnswer,
  showAnswer,
  primaryColor,
  secondaryColor,
  variant = "client",
}: QuizOptionsProps) {
  if (variant === "remotion") {
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "24px",
          width: "100%",
          maxWidth: "800px",
          margin: "0 auto",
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
                border: "3px solid", // Always use 3px border to prevent layout shift
                borderColor: isSelected ? secondaryColor : "transparent",
                fontSize: "36px",
                fontWeight: isSelected ? "bold" : "normal",
                transition: "all 0.3s",
                minHeight: "60px", // Reserve space for content + checkmark
                display: "flex",
                alignItems: "center",
              }}
            >
              <span style={{ flex: 1 }}>
                {String.fromCharCode(65 + index)}. {option}
              </span>
              <span
                style={{
                  marginLeft: "16px",
                  fontSize: "32px",
                  width: "32px", // Reserve space for checkmark
                  opacity: isSelected ? 1 : 0, // Fade in checkmark instead of adding it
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

  return (
    <div className="w-full space-y-2 px-2">
      {options.map((option, index) => {
        const isCorrect = index === correctAnswer;
        const isSelected = showAnswer && isCorrect;

        return (
          <div
            key={index}
            className="p-2 rounded-lg text-xs border-2"
            style={{
              backgroundColor: isSelected
                ? primaryColor
                : "rgba(255, 255, 255, 0.1)",
              borderColor: isSelected ? secondaryColor : "transparent",
              fontWeight: isSelected ? "bold" : "normal",
              display: "flex",
              alignItems: "center",
              minHeight: "24px", // Reserve space for content + checkmark
            }}
          >
            <span style={{ flex: 1 }}>
              {String.fromCharCode(65 + index)}. {option}
            </span>
            <span
              className="ml-2 text-xs"
              style={{
                width: "16px", // Reserve space for checkmark
                opacity: isSelected ? 1 : 0, // Fade in checkmark instead of adding it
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

