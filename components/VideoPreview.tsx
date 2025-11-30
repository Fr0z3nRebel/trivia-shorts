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
      className="relative w-full h-full flex flex-col items-center justify-center p-12"
      style={{
        backgroundColor: theme.backgroundColor,
        color: theme.textColor,
        fontFamily: theme.fontFamily,
      }}
    >
      <h1
        className="text-5xl font-bold mb-8 text-center"
        style={{ color: theme.primaryColor }}
      >
        {quiz.title}
      </h1>

      <div className="text-3xl font-semibold mb-12 text-center leading-relaxed">
        {currentQuestion.question}
      </div>

      <div className="w-full max-w-2xl space-y-4">
        {currentQuestion.options.map((option, index) => {
          const isCorrect = index === currentQuestion.correctAnswer;
          return (
            <div
              key={index}
              className={`p-6 rounded-xl text-2xl ${
                isCorrect
                  ? "border-4 font-bold"
                  : "border-2 border-transparent bg-white bg-opacity-10"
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
                <span className="ml-4 text-2xl">✓</span>
              )}
            </div>
          );
        })}
      </div>

      {currentQuestion.explanation && (
        <div
          className="mt-12 text-xl italic text-center"
          style={{ color: theme.primaryColor }}
        >
          {currentQuestion.explanation}
        </div>
      )}

      <div className="absolute bottom-8 right-8 text-xl opacity-70">
        {currentQuestionIndex + 1} / {quiz.questions.length}
      </div>

      <div className="absolute bottom-8 left-8 flex space-x-2">
        <button
          onClick={() =>
            onQuestionChange(
              currentQuestionIndex > 0
                ? currentQuestionIndex - 1
                : quiz.questions.length - 1
            )
          }
          className="px-4 py-2 bg-white bg-opacity-20 rounded-lg hover:bg-opacity-30 transition"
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
          className="px-4 py-2 bg-white bg-opacity-20 rounded-lg hover:bg-opacity-30 transition"
        >
          Next →
        </button>
      </div>
    </div>
  );
}

