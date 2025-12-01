import { z } from "zod";

export const QuizQuestionSchema = z.object({
  question: z.string(),
  options: z.array(z.string()).length(4),
  correctAnswer: z.number().min(0).max(3),
  explanation: z.string().optional(),
});

export const QuizSchema = z.object({
  title: z.string(),
  description: z.string().optional(),
  questions: z.array(QuizQuestionSchema).min(1),
  theme: z.object({
    primaryColor: z.string().default("#3B82F6"),
    secondaryColor: z.string().default("#1E40AF"),
    backgroundColor: z.string().default("#000000"),
    textColor: z.string().default("#FFFFFF"),
    fontFamily: z.string().default("Inter"),
    backgroundImage: z.string().optional(), // URL or base64
    backgroundImageBrightness: z.number().min(0).max(100).default(50).optional(), // 0-100, 50 is normal
  }).optional(),
});

export type QuizQuestion = z.infer<typeof QuizQuestionSchema>;
export type Quiz = z.infer<typeof QuizSchema>;

export interface QuizGenerationRequest {
  topic: string;
  numberOfQuestions?: number;
  difficulty?: "easy" | "medium" | "hard";
}

export interface TokenUsage {
  promptTokens: number;
  completionTokens: number;
  totalTokens: number;
}

export interface QuizGenerationResponse {
  quiz: Quiz;
  tokenUsage: TokenUsage | null;
}

