"use client";

import { Quiz } from "@/types/quiz";
import { renderTheme } from "@/components/themes/themeRegistry";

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
  
  // For preview, always show answer and progress at 60%
  return renderTheme({
    quiz,
    currentQuestion,
    currentQuestionIndex,
    showAnswer: true,
    progressBarProgress: 60, // Show 60% progress in preview
    fadeIn: 1,
    slideUp: 0,
    variant: "client",
    alwaysShowProgressBar: true, // Always show progress bar in preview
  });
}

