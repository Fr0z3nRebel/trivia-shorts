"use client";

import { useState, useEffect } from "react";
import { Quiz } from "@/types/quiz";
import { renderTheme } from "@/components/themes/themeRegistry";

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
  
  // Progress bar: fills completely at 58% of question time, giving clear buffer before answer at 60%
  const progressBarMaxFrames = FRAMES_PER_QUESTION * 0.58;
  // Use linear calculation to ensure smooth, constant speed
  const progressBarProgress = Math.min((questionFrame / progressBarMaxFrames) * 100, 100);

  // Calculate fade-in animation
  const fadeIn = Math.min(questionFrame / 30, 1);
  const slideUp = Math.max(0, 50 - (questionFrame / 30) * 50);

  return renderTheme({
    quiz,
    currentQuestion,
    currentQuestionIndex,
    showAnswer,
    progressBarProgress,
    fadeIn,
    slideUp,
    variant: "client",
  });
}

