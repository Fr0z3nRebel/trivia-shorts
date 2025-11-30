"use client";

import { Quiz } from "@/types/quiz";

interface VideoPreviewProps {
  quiz: Quiz;
  currentQuestionIndex: number;
  onQuestionChange: (index: number) => void;
}

export default function VideoPreview({
  quiz,
  currentQuestionIndex,
  onQuestionChange,
}: VideoPreviewProps) {
  const currentQuestion = quiz.questions[currentQuestionIndex] || quiz.questions[0];
  const theme = quiz.theme || {
    primaryColor: "#3B82F6",
    secondaryColor: "#1E40AF",
    backgroundColor: "#000000",
    textColor: "#FFFFFF",
    fontFamily: "Inter",
  };

  return (
    <div
      className="relative w-full h-full flex flex-col items-center justify-center p-4"
      style={{
        backgroundColor: theme.backgroundColor,
        color: theme.textColor,
        fontFamily: theme.fontFamily,
      }}
    >
      <h1
        className="text-xl font-bold mb-3 text-center"
        style={{ color: theme.primaryColor }}
      >
        {quiz.title}
      </h1>

      <div className="text-sm font-semibold mb-4 text-center leading-tight px-2">
        {currentQuestion.question}
      </div>

      <div className="w-full space-y-2 px-2">
        {currentQuestion.options.map((option, index) => {
          const isCorrect = index === currentQuestion.correctAnswer;
          return (
            <div
              key={index}
              className={`p-2 rounded-lg text-xs ${
                isCorrect
                  ? "border-2 font-bold"
                  : "border border-transparent bg-white bg-opacity-10"
              }`}
              style={{
                backgroundColor: isCorrect
                  ? theme.primaryColor
                  : "rgba(255, 255, 255, 0.1)",
                borderColor: isCorrect ? theme.secondaryColor : "transparent",
              }}
            >
              {String.fromCharCode(65 + index)}. {option}
              {isCorrect && (
                <span className="ml-2 text-xs">✓</span>
              )}
            </div>
          );
        })}
      </div>

      {currentQuestion.explanation && (
        <div
          className="mt-3 text-xs italic text-center px-2"
          style={{ color: theme.primaryColor }}
        >
          {currentQuestion.explanation}
        </div>
      )}

      <div className="absolute bottom-2 right-2 text-xs opacity-70">
        {currentQuestionIndex + 1} / {quiz.questions.length}
      </div>

      <div className="absolute bottom-2 left-2 flex space-x-1">
        <button
          onClick={() =>
            onQuestionChange(
              currentQuestionIndex > 0
                ? currentQuestionIndex - 1
                : quiz.questions.length - 1
            )
          }
          className="px-2 py-1 text-xs bg-white bg-opacity-20 rounded hover:bg-opacity-30 transition"
        >
          ← Prev
        </button>
        <button
          onClick={() =>
            onQuestionChange(
              currentQuestionIndex < quiz.questions.length - 1
                ? currentQuestionIndex + 1
                : 0
            )
          }
          className="px-2 py-1 text-xs bg-white bg-opacity-20 rounded hover:bg-opacity-30 transition"
        >
          Next →
        </button>
      </div>
    </div>
  );
}

