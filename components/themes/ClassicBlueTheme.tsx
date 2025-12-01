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
  progressBarProgress: number; // 0 to 100
  fadeIn?: number;
  slideUp?: number;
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
  alwaysShowProgressBar = false,
}: ClassicBlueThemeProps) {
  const theme: NonNullable<Quiz["theme"]> = { ...THEME, ...(quiz.theme || {}) };

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        overflow: "hidden",
        backgroundColor: theme.backgroundColor,
        backgroundImage: theme.backgroundImage ? `url(${theme.backgroundImage})` : undefined,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "80px 60px",
          color: theme.textColor,
          fontFamily: theme.fontFamily,
          opacity: fadeIn,
          transform: `translateY(${slideUp}px)`,
        }}
      >
        <QuizTitle title={quiz.title} primaryColor={theme.primaryColor} />
        <QuizQuestionComponent question={currentQuestion.question} />
        <ProgressBar
          progress={progressBarProgress}
          primaryColor={theme.primaryColor}
          show={alwaysShowProgressBar || !showAnswer}
        />
        <QuizOptions
          options={currentQuestion.options}
          correctAnswer={currentQuestion.correctAnswer}
          showAnswer={showAnswer}
          primaryColor={theme.primaryColor}
          secondaryColor={theme.secondaryColor}
        />
        <QuizExplanation
          explanation={currentQuestion.explanation}
          primaryColor={theme.primaryColor}
          show={showAnswer}
        />
        <QuestionCounter
          current={currentQuestionIndex + 1}
          total={quiz.questions.length}
        />
      </div>
    </div>
  );
}

