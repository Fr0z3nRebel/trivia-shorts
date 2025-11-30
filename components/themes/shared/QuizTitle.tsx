import React from "react";

interface QuizTitleProps {
  title: string;
  primaryColor: string;
  variant?: "remotion" | "client";
}

export function QuizTitle({ title, primaryColor, variant = "client" }: QuizTitleProps) {
  if (variant === "remotion") {
    return (
      <h1
        style={{
          fontSize: "64px",
          fontWeight: "bold",
          marginBottom: "40px",
          color: primaryColor,
        }}
      >
        {title}
      </h1>
    );
  }

  return (
    <h1
      className="text-xl font-bold mb-3 text-center"
      style={{ color: primaryColor }}
    >
      {title}
    </h1>
  );
}

