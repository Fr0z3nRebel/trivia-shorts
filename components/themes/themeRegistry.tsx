import React from "react";
import { Quiz, QuizQuestion } from "@/types/quiz";
import { ClassicBlueTheme } from "./ClassicBlueTheme";

export interface ThemeComponentProps {
  quiz: Quiz;
  currentQuestion: QuizQuestion;
  currentQuestionIndex: number;
  showAnswer: boolean;
  progressBarProgress: number; // 0 to 1 for remotion, 0 to 100 for client
  fadeIn?: number;
  slideUp?: number;
  variant?: "remotion" | "client";
  alwaysShowProgressBar?: boolean; // For preview mode
}

type ThemeComponent = React.ComponentType<ThemeComponentProps>;

function getThemeName(theme: NonNullable<Quiz["theme"]>): string {
  // Default to ClassicBlue
  return "ClassicBlue";
}

const themeComponents: Record<string, ThemeComponent> = {
  ClassicBlue: ClassicBlueTheme,
};

export function getThemeComponent(theme: NonNullable<Quiz["theme"]>): ThemeComponent {
  const themeName = getThemeName(theme);
  return themeComponents[themeName] || ClassicBlueTheme;
}

export function renderTheme(
  props: ThemeComponentProps
): React.ReactElement {
  const theme = props.quiz.theme || {
    primaryColor: "#3B82F6",
    secondaryColor: "#1E40AF",
    backgroundColor: "#000000",
    textColor: "#FFFFFF",
    fontFamily: "Inter, sans-serif",
  };
  
  const ThemeComponent = getThemeComponent(theme);
  return <ThemeComponent {...props} />;
}

