import { useCurrentFrame, useVideoConfig, interpolate, Sequence } from "remotion";
import { Quiz } from "@/types/quiz";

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

  const fadeIn = interpolate(questionFrame, [0, 30], [0, 1], {
    extrapolateRight: "clamp",
  });

  const slideUp = interpolate(questionFrame, [0, 30], [50, 0], {
    extrapolateRight: "clamp",
  });

  const theme = quiz.theme || {
    primaryColor: "#3B82F6",
    secondaryColor: "#1E40AF",
    backgroundColor: "#000000",
    textColor: "#FFFFFF",
    fontFamily: "Inter, sans-serif",
  };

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
      }}
    >
      <div
        style={{
          textAlign: "center",
          width: "100%",
        }}
      >
        <h1
          style={{
            fontSize: "64px",
            fontWeight: "bold",
            marginBottom: "40px",
            color: theme.primaryColor,
          }}
        >
          {quiz.title}
        </h1>

        <div
          style={{
            fontSize: "48px",
            fontWeight: "600",
            marginBottom: "60px",
            lineHeight: "1.4",
          }}
        >
          {currentQuestion.question}
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "24px",
            width: "100%",
            maxWidth: "800px",
            margin: "0 auto",
          }}
        >
          {currentQuestion.options.map((option, index) => {
            const isCorrect = index === currentQuestion.correctAnswer;
            const isSelected = showAnswer && isCorrect;
            
            return (
              <div
                key={index}
                style={{
                  padding: "32px",
                  borderRadius: "16px",
                  backgroundColor: isSelected
                    ? theme.primaryColor
                    : "rgba(255, 255, 255, 0.1)",
                  border: `3px solid ${
                    isSelected ? theme.secondaryColor : "transparent"
                  }`,
                  fontSize: "36px",
                  fontWeight: isSelected ? "bold" : "normal",
                  transition: "all 0.3s",
                }}
              >
                {String.fromCharCode(65 + index)}. {option}
                {isSelected && (
                  <span
                    style={{
                      marginLeft: "16px",
                      fontSize: "32px",
                    }}
                  >
                    ✓
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {showAnswer && currentQuestion.explanation && (
          <div
            style={{
              marginTop: "60px",
              fontSize: "32px",
              color: theme.primaryColor,
              fontStyle: "italic",
            }}
          >
            {currentQuestion.explanation}
          </div>
        )}

        <div
          style={{
            position: "absolute",
            bottom: "40px",
            right: "40px",
            fontSize: "24px",
            opacity: 0.7,
          }}
        >
          {currentQuestionIndex + 1} / {quiz.questions.length}
        </div>
      </div>
    </div>
  );
};

