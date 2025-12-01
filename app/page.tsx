"use client";

import { useState } from "react";
import { Quiz, TokenUsage } from "@/types/quiz";
import QuizGenerator from "@/components/QuizGenerator";
import QuizEditor from "@/components/QuizEditor";
import ThemeSelector from "@/components/ThemeSelector";
import QuizCustomizer from "@/components/QuizCustomizer";
import VideoExporter from "@/components/VideoExporter";

export default function Home() {
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [step, setStep] = useState<"generate" | "refine" | "theme" | "customize" | "export">("generate");
  const [tokenUsage, setTokenUsage] = useState<TokenUsage | null>(null);

  const handleQuizGenerated = (generatedQuiz: Quiz, usage: TokenUsage | null) => {
    setQuiz(generatedQuiz);
    setTokenUsage(usage);
    setStep("refine");
  };

  const handleQuizUpdated = (updatedQuiz: Quiz) => {
    setQuiz(updatedQuiz);
  };

  const handleThemeSelected = (theme: Quiz["theme"]) => {
    if (quiz) {
      const updatedQuiz = { ...quiz, theme };
      setQuiz(updatedQuiz);
    }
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
          <nav className="flex justify-center mb-6 space-x-2 flex-wrap">
            <button
              onClick={() => setStep("generate")}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                step === "generate"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              1. Generate
            </button>
            <button
              onClick={() => setStep("refine")}
              disabled={!quiz}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                step === "refine"
                  ? "bg-blue-600 text-white"
                  : quiz
                  ? "bg-gray-200 text-gray-700 hover:bg-gray-300"
                  : "bg-gray-100 text-gray-400 cursor-not-allowed"
              }`}
            >
              2. Refine
            </button>
            <button
              onClick={() => setStep("theme")}
              disabled={!quiz}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                step === "theme"
                  ? "bg-blue-600 text-white"
                  : quiz
                  ? "bg-gray-200 text-gray-700 hover:bg-gray-300"
                  : "bg-gray-100 text-gray-400 cursor-not-allowed"
              }`}
            >
              3. Theme
            </button>
            <button
              onClick={() => setStep("customize")}
              disabled={!quiz}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                step === "customize"
                  ? "bg-blue-600 text-white"
                  : quiz
                  ? "bg-gray-200 text-gray-700 hover:bg-gray-300"
                  : "bg-gray-100 text-gray-400 cursor-not-allowed"
              }`}
            >
              4. Customize
            </button>
            <button
              onClick={() => setStep("export")}
              disabled={!quiz}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                step === "export"
                  ? "bg-blue-600 text-white"
                  : quiz
                  ? "bg-gray-200 text-gray-700 hover:bg-gray-300"
                  : "bg-gray-100 text-gray-400 cursor-not-allowed"
              }`}
            >
              5. Export
            </button>
          </nav>

          {step === "generate" && (
            <QuizGenerator onQuizGenerated={handleQuizGenerated} />
          )}

          {step === "refine" && quiz && (
            <QuizEditor quiz={quiz} onQuizUpdated={handleQuizUpdated} />
          )}

          {step === "theme" && quiz && (
            <ThemeSelector quiz={quiz} onThemeSelected={handleThemeSelected} />
          )}

          {step === "customize" && quiz && (
            <QuizCustomizer quiz={quiz} onQuizUpdated={handleQuizUpdated} />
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
