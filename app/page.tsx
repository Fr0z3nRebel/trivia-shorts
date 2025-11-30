"use client";

import { useState } from "react";
import { Quiz, TokenUsage } from "@/types/quiz";
import QuizGenerator from "@/components/QuizGenerator";
import QuizEditor from "@/components/QuizEditor";
import VideoExporter from "@/components/VideoExporter";

export default function Home() {
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [step, setStep] = useState<"generate" | "edit" | "export">("generate");
  const [tokenUsage, setTokenUsage] = useState<TokenUsage | null>(null);

  const handleQuizGenerated = (generatedQuiz: Quiz, usage: TokenUsage | null) => {
    setQuiz(generatedQuiz);
    setTokenUsage(usage);
    setStep("edit");
  };

  const handleQuizUpdated = (updatedQuiz: Quiz) => {
    setQuiz(updatedQuiz);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-6xl mx-auto">
        <header className="text-center py-8">
          <h1 className="text-5xl font-bold text-gray-900 mb-2">
            Trivia Shorts
          </h1>
          <p className="text-xl text-gray-600">
            Create, customize, and export trivia quizzes as YouTube Shorts
          </p>
        </header>

        <div className="bg-white rounded-lg shadow-xl p-6">
          <nav className="flex justify-center mb-6 space-x-4">
            <button
              onClick={() => setStep("generate")}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                step === "generate"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              1. Generate
            </button>
            <button
              onClick={() => setStep("edit")}
              disabled={!quiz}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                step === "edit"
                  ? "bg-blue-600 text-white"
                  : quiz
                  ? "bg-gray-200 text-gray-700 hover:bg-gray-300"
                  : "bg-gray-100 text-gray-400 cursor-not-allowed"
              }`}
            >
              2. Customize
            </button>
            <button
              onClick={() => setStep("export")}
              disabled={!quiz}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                step === "export"
                  ? "bg-blue-600 text-white"
                  : quiz
                  ? "bg-gray-200 text-gray-700 hover:bg-gray-300"
                  : "bg-gray-100 text-gray-400 cursor-not-allowed"
              }`}
            >
              3. Export
            </button>
          </nav>

          {step === "generate" && (
            <QuizGenerator onQuizGenerated={handleQuizGenerated} />
          )}

          {step === "edit" && quiz && (
            <QuizEditor quiz={quiz} onQuizUpdated={handleQuizUpdated} />
          )}

          {step === "export" && quiz && <VideoExporter quiz={quiz} />}
        </div>

        {tokenUsage && (
          <div className="mt-6 bg-white rounded-lg shadow-md p-4 border border-gray-200">
            <h3 className="text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wide">Token Usage</h3>
            <div className="grid grid-cols-3 gap-4 text-sm">
              <div>
                <div className="text-gray-500 text-xs font-medium mb-1">Prompt</div>
                <div className="text-gray-700">{tokenUsage.promptTokens.toLocaleString()} tokens</div>
              </div>
              <div>
                <div className="text-gray-500 text-xs font-medium mb-1">Completion</div>
                <div className="text-gray-700">{tokenUsage.completionTokens.toLocaleString()} tokens</div>
              </div>
              <div>
                <div className="text-gray-500 text-xs font-medium mb-1">Total</div>
                <div className="text-gray-900 font-semibold">{tokenUsage.totalTokens.toLocaleString()} tokens</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
