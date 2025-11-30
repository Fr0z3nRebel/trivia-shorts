import React from "react";
import { Quiz, QuizQuestion } from "@/types/quiz";
import { QuizTitle } from "./shared/QuizTitle";
import { QuizQuestion as QuizQuestionComponent } from "./shared/QuizQuestion";
import { ProgressBar } from "./shared/ProgressBar";
import { QuizOptions } from "./shared/QuizOptions";
import { QuizExplanation } from "./shared/QuizExplanation";
import { QuestionCounter } from "./shared/QuestionCounter";

interface ClassicBlueThemeProps {
  quiz: Quiz;
  currentQuestion: QuizQuestion;
  currentQuestionIndex: number;
  showAnswer: boolean;
  progressBarProgress: number; // 0 to 1 for remotion, 0 to 100 for client
  fadeIn?: number;
  slideUp?: number;
  variant?: "remotion" | "client";
  alwaysShowProgressBar?: boolean;
}

const THEME = {
  primaryColor: "#3B82F6",
  secondaryColor: "#1E40AF",
  backgroundColor: "#000000",
  textColor: "#FFFFFF",
  fontFamily: "Inter, sans-serif",
};

export function ClassicBlueTheme({
  quiz,
  currentQuestion,
  currentQuestionIndex,
  showAnswer,
  progressBarProgress,
  fadeIn = 1,
  slideUp = 0,
  variant = "client",
  alwaysShowProgressBar = false,
}: ClassicBlueThemeProps) {
  const theme = quiz.theme || THEME;

  if (variant === "remotion") {
    return (
      <div
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: theme.backgroundColor,
          color: theme.textColor,
          fontFamily: theme.fontFamily,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "80px 60px",
          opacity: fadeIn,
          transform: `translateY(${slideUp}px)`,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            textAlign: "center",
            width: "100%",
          }}
        >
          <QuizTitle title={quiz.title} primaryColor={theme.primaryColor} variant="remotion" />
          <QuizQuestionComponent question={currentQuestion.question} variant="remotion" />
          <ProgressBar
            progress={progressBarProgress}
            primaryColor={theme.primaryColor}
            variant="remotion"
            show={alwaysShowProgressBar || !showAnswer}
          />
          <QuizOptions
            options={currentQuestion.options}
            correctAnswer={currentQuestion.correctAnswer}
            showAnswer={showAnswer}
            primaryColor={theme.primaryColor}
            secondaryColor={theme.secondaryColor}
            variant="remotion"
          />
          <QuizExplanation
            explanation={currentQuestion.explanation}
            primaryColor={theme.primaryColor}
            variant="remotion"
            show={showAnswer}
          />
          <QuestionCounter
            current={currentQuestionIndex + 1}
            total={quiz.questions.length}
            variant="remotion"
          />
        </div>
      </div>
    );
  }

  return (
    <div
      className="relative w-full h-full overflow-hidden"
      style={{ backgroundColor: theme.backgroundColor }}
    >
      <div
        className="w-full h-full flex flex-col items-center justify-center p-4"
        style={{
          color: theme.textColor,
          fontFamily: theme.fontFamily,
          opacity: fadeIn,
          transform: `translateY(${slideUp}px)`,
        }}
      >
        <QuizTitle title={quiz.title} primaryColor={theme.primaryColor} variant="client" />
        <QuizQuestionComponent question={currentQuestion.question} variant="client" />
        <ProgressBar
          progress={progressBarProgress}
          primaryColor={theme.primaryColor}
          variant="client"
          show={alwaysShowProgressBar || !showAnswer}
        />
        <QuizOptions
          options={currentQuestion.options}
          correctAnswer={currentQuestion.correctAnswer}
          showAnswer={showAnswer}
          primaryColor={theme.primaryColor}
          secondaryColor={theme.secondaryColor}
          variant="client"
        />
        <QuizExplanation
          explanation={currentQuestion.explanation}
          primaryColor={theme.primaryColor}
          variant="client"
          show={showAnswer}
        />
        <QuestionCounter
          current={currentQuestionIndex + 1}
          total={quiz.questions.length}
          variant="client"
        />
      </div>
    </div>
  );
}

