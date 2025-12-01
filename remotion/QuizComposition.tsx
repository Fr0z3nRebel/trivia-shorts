import { useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { Quiz } from "@/types/quiz";
import { renderTheme } from "@/components/themes/themeRegistry";

interface QuizCompositionProps {
  quiz: Quiz;
}

const FPS = 30;
const SECONDS_PER_QUESTION = 10;
const FRAMES_PER_QUESTION = SECONDS_PER_QUESTION * FPS;

export const QuizComposition: React.FC<QuizCompositionProps> = ({ quiz }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  const currentQuestionIndex = Math.floor(frame / FRAMES_PER_QUESTION);
  const questionFrame = frame % FRAMES_PER_QUESTION;
  
  const currentQuestion = quiz.questions[currentQuestionIndex] || quiz.questions[quiz.questions.length - 1];
  const showAnswer = questionFrame > FRAMES_PER_QUESTION * 0.6;
  
  // Progress bar: fills completely at 58% of question time, giving clear buffer before answer at 60%
  const progressBarEndFrame = FRAMES_PER_QUESTION * 0.58;
  // Use linear calculation to ensure smooth, constant speed
  // Convert to percentage (0-100) for ProgressBar component
  const progressBarProgress = Math.min((questionFrame / progressBarEndFrame) * 100, 100);

  const fadeIn = interpolate(questionFrame, [0, 30], [0, 1], {
    extrapolateRight: "clamp",
  });

  const slideUp = interpolate(questionFrame, [0, 30], [50, 0], {
    extrapolateRight: "clamp",
  });

  return renderTheme({
    quiz,
    currentQuestion,
    currentQuestionIndex,
    showAnswer,
    progressBarProgress,
    fadeIn,
    slideUp,
  });
};

