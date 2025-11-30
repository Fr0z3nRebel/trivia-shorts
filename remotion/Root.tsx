import { Composition } from "remotion";
import { QuizComposition } from "./QuizComposition";
import { Quiz } from "@/types/quiz";

const defaultQuiz: Quiz = {
  title: "Sample Quiz",
  questions: [
    {
      question: "What is the capital of France?",
      options: ["London", "Berlin", "Paris", "Madrid"],
      correctAnswer: 2,
    },
  ],
};

// This is the Remotion root file that defines all compositions
export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="QuizVideo"
        component={QuizComposition as React.ComponentType<{ quiz: Quiz }>}
        durationInFrames={300}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          quiz: defaultQuiz,
        }}
      />
    </>
  );
};

