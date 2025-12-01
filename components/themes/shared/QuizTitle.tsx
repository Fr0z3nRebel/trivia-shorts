import React from "react";

interface QuizTitleProps {
  title: string;
  primaryColor: string;
}

export function QuizTitle({ title, primaryColor }: QuizTitleProps) {
  return (
    <h1
      style={{
        fontSize: "64px",
        fontWeight: "bold",
        marginBottom: "40px",
        textAlign: "center",
        color: primaryColor,
      }}
    >
      {title}
    </h1>
  );
}

