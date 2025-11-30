import React from "react";
import { Quiz, QuizQuestion } from "@/types/quiz";
import { ClassicBlueTheme } from "./ClassicBlueTheme";
import { ModernPurpleTheme } from "./ModernPurpleTheme";
import { VibrantOrangeTheme } from "./VibrantOrangeTheme";
import { ChristmasTheme } from "./ChristmasTheme";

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
  // Match by primary and secondary colors
  if (theme.primaryColor === "#DC2626" && theme.secondaryColor === "#16A34A") {
    return "Christmas";
  }
  if (theme.primaryColor === "#8B5CF6" && theme.secondaryColor === "#6D28D9") {
    return "ModernPurple";
  }
  if (theme.primaryColor === "#F97316" && theme.secondaryColor === "#EA580C") {
    return "VibrantOrange";
  }
  // Default to ClassicBlue
  return "ClassicBlue";
}

const themeComponents: Record<string, ThemeComponent> = {
  ClassicBlue: ClassicBlueTheme,
  ModernPurple: ModernPurpleTheme,
  VibrantOrange: VibrantOrangeTheme,
  Christmas: ChristmasTheme,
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

