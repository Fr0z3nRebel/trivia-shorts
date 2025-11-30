import React from "react";
import { Quiz, QuizQuestion } from "@/types/quiz";
import { QuizTitle } from "./shared/QuizTitle";
import { QuizQuestion as QuizQuestionComponent } from "./shared/QuizQuestion";
import { ProgressBar } from "./shared/ProgressBar";
import { QuizOptions } from "./shared/QuizOptions";
import { QuizExplanation } from "./shared/QuizExplanation";
import { QuestionCounter } from "./shared/QuestionCounter";

interface ChristmasThemeProps {
  quiz: Quiz;
  currentQuestion: QuizQuestion;
  currentQuestionIndex: number;
  showAnswer: boolean;
  progressBarProgress: number;
  fadeIn?: number;
  slideUp?: number;
  variant?: "remotion" | "client";
  alwaysShowProgressBar?: boolean;
}

const THEME = {
  primaryColor: "#DC2626",
  secondaryColor: "#16A34A",
  backgroundColor: "#0F2027",
  textColor: "#FFFFFF",
  fontFamily: "Inter, sans-serif",
};

export function ChristmasTheme({
  quiz,
  currentQuestion,
  currentQuestionIndex,
  showAnswer,
  progressBarProgress,
  fadeIn = 1,
  slideUp = 0,
  variant = "client",
  alwaysShowProgressBar = false,
}: ChristmasThemeProps) {
  const theme = quiz.theme || THEME;

  const renderDecorations = () => {
    if (variant === "remotion") {
      return (
        <>
          {/* Christmas Tree - Top Left */}
          <div
            style={{
              position: "absolute",
              top: "40px",
              left: "40px",
              fontSize: "80px",
              opacity: 0.3,
            }}
          >
            🎄
          </div>
          {/* Santa Hat - Top Right */}
          <div
            style={{
              position: "absolute",
              top: "40px",
              right: "40px",
              fontSize: "60px",
              opacity: 0.3,
            }}
          >
            🎅
          </div>
          {/* Snowflakes */}
          <div
            style={{
              position: "absolute",
              top: "100px",
              left: "200px",
              fontSize: "40px",
              opacity: 0.2,
            }}
          >
            ❄️
          </div>
          <div
            style={{
              position: "absolute",
              top: "150px",
              right: "150px",
              fontSize: "35px",
              opacity: 0.2,
            }}
          >
            ❄️
          </div>
          {/* Gift Box */}
          <div
            style={{
              position: "absolute",
              bottom: "100px",
              left: "60px",
              fontSize: "50px",
              opacity: 0.25,
            }}
          >
            🎁
          </div>
        </>
      );
    }

    return (
      <>
        <div className="absolute top-2 left-2 text-4xl opacity-30">🎄</div>
        <div className="absolute top-2 right-2 text-3xl opacity-30">🎅</div>
        <div className="absolute top-8 left-16 text-2xl opacity-20">❄️</div>
        <div className="absolute top-12 right-12 text-xl opacity-20">❄️</div>
        <div className="absolute bottom-8 left-4 text-2xl opacity-25">🎁</div>
      </>
    );
  };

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
        {renderDecorations()}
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
      {renderDecorations()}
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

