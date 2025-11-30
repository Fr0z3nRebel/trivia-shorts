"use client";

import { useState, useEffect } from "react";
import { Quiz } from "@/types/quiz";

interface VideoDemoProps {
  quiz: Quiz;
  isPlaying: boolean;
  onTogglePlay: () => void;
}

const FPS = 30;
const SECONDS_PER_QUESTION = 10;
const FRAMES_PER_QUESTION = SECONDS_PER_QUESTION * FPS;

export default function VideoDemo({ quiz, isPlaying, onTogglePlay }: VideoDemoProps) {
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setFrame((prev) => {
        const totalFrames = quiz.questions.length * FRAMES_PER_QUESTION;
        if (prev >= totalFrames - 1) {
          return 0; // Loop back to start
        }
        return prev + 1;
      });
    }, 1000 / FPS);

    return () => clearInterval(interval);
  }, [isPlaying, quiz.questions.length]);

  const currentQuestionIndex = Math.floor(frame / FRAMES_PER_QUESTION);
  const questionFrame = frame % FRAMES_PER_QUESTION;
  const currentQuestion = quiz.questions[currentQuestionIndex] || quiz.questions[0];
  const showAnswer = questionFrame > FRAMES_PER_QUESTION * 0.6;

  const theme = quiz.theme || {
    primaryColor: "#3B82F6",
    secondaryColor: "#1E40AF",
    backgroundColor: "#000000",
    textColor: "#FFFFFF",
    fontFamily: "Inter, sans-serif",
  };

  // Calculate fade-in animation
  const fadeIn = Math.min(questionFrame / 30, 1);
  const slideUp = Math.max(0, 50 - (questionFrame / 30) * 50);

  return (
    <div className="relative w-full h-full" style={{ backgroundColor: theme.backgroundColor }}>
      <div
        className="w-full h-full flex flex-col items-center justify-center p-4"
        style={{
          color: theme.textColor,
          fontFamily: theme.fontFamily,
          opacity: fadeIn,
          transform: `translateY(${slideUp}px)`,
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
            const isSelected = showAnswer && isCorrect;
            
            return (
              <div
                key={index}
                className={`p-2 rounded-lg text-xs transition-all ${
                  isSelected
                    ? "border-2 font-bold"
                    : "border border-transparent bg-white bg-opacity-10"
                }`}
                style={{
                  backgroundColor: isSelected
                    ? theme.primaryColor
                    : "rgba(255, 255, 255, 0.1)",
                  borderColor: isSelected ? theme.secondaryColor : "transparent",
                }}
              >
                {String.fromCharCode(65 + index)}. {option}
                {isSelected && (
                  <span className="ml-2 text-xs">✓</span>
                )}
              </div>
            );
          })}
        </div>

        {showAnswer && currentQuestion.explanation && (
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
      </div>
    </div>
  );
}

