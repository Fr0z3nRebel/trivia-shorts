import React from "react";

interface QuizTitleProps {
  title: string;
  textColor: string;
}

export function QuizTitle({ title, textColor }: QuizTitleProps) {
  return (
    <h1
      style={{
        fontSize: "64px",
        fontWeight: "bold",
        marginBottom: "40px",
        textAlign: "center",
        color: textColor,
      }}
    >
      {title}
    </h1>
  );
}

