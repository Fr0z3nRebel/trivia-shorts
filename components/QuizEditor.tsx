"use client";

import { useState, useEffect } from "react";
import { Quiz, QuizQuestion } from "@/types/quiz";

interface QuizEditorProps {
  quiz: Quiz;
  onQuizUpdated: (quiz: Quiz) => void;
}

export default function QuizEditor({ quiz, onQuizUpdated }: QuizEditorProps) {
  const [editedQuiz, setEditedQuiz] = useState<Quiz>(quiz);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  useEffect(() => {
    setEditedQuiz(quiz);
  }, [quiz]);

  const updateQuiz = (updates: Partial<Quiz>) => {
    const updated = { ...editedQuiz, ...updates };
    setEditedQuiz(updated);
    onQuizUpdated(updated);
  };

  const updateQuestion = (index: number, updates: Partial<QuizQuestion>) => {
    const updatedQuestions = [...editedQuiz.questions];
    updatedQuestions[index] = { ...updatedQuestions[index], ...updates };
    updateQuiz({ questions: updatedQuestions });
  };

  const updateOption = (questionIndex: number, optionIndex: number, value: string) => {
    const updatedQuestions = [...editedQuiz.questions];
    const updatedOptions = [...updatedQuestions[questionIndex].options];
    updatedOptions[optionIndex] = value;
    updateQuestion(questionIndex, { options: updatedOptions });
  };

  const setCorrectAnswer = (questionIndex: number, answerIndex: number) => {
    updateQuestion(questionIndex, { correctAnswer: answerIndex });
  };

  const deleteQuestion = (index: number) => {
    const updatedQuestions = editedQuiz.questions.filter((_, i) => i !== index);
    updateQuiz({ questions: updatedQuestions });
  };

  const addQuestion = () => {
    const newQuestion: QuizQuestion = {
      question: "New question?",
      options: ["Option 1", "Option 2", "Option 3", "Option 4"],
      correctAnswer: 0,
    };
    updateQuiz({ questions: [...editedQuiz.questions, newQuestion] });
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-bold mb-4 text-gray-900">Customize Quiz</h2>
        
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Quiz Title
          </label>
          <input
            type="text"
            value={editedQuiz.title}
            onChange={(e) => updateQuiz({ title: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 placeholder:text-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Description (optional)
          </label>
          <textarea
            value={editedQuiz.description || ""}
            onChange={(e) => updateQuiz({ description: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 placeholder:text-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            rows={2}
          />
        </div>
      </div>

      <div className="space-y-6">
        {editedQuiz.questions.map((question, qIndex) => (
          <div
            key={qIndex}
            className="border border-gray-200 rounded-lg p-4 bg-gray-50"
          >
            <div className="flex justify-between items-start mb-3">
              <h3 className="font-semibold text-gray-900">
                Question {qIndex + 1}
              </h3>
              <button
                onClick={() => deleteQuestion(qIndex)}
                className="text-red-600 hover:text-red-800 text-sm font-medium"
              >
                Delete
              </button>
            </div>

            <div className="mb-4">
              <input
                type="text"
                value={question.question}
                onChange={(e) => updateQuestion(qIndex, { question: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 placeholder:text-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent mb-3"
                placeholder="Enter your question"
              />
            </div>

            <div className="space-y-2">
              {question.options.map((option, oIndex) => (
                <div key={oIndex} className="flex items-center space-x-3">
                  <input
                    type="radio"
                    name={`correct-${qIndex}`}
                    checked={question.correctAnswer === oIndex}
                    onChange={() => setCorrectAnswer(qIndex, oIndex)}
                    className="w-4 h-4 text-blue-600"
                  />
                  <input
                    type="text"
                    value={option}
                    onChange={(e) => updateOption(qIndex, oIndex, e.target.value)}
                    className={`flex-1 px-4 py-2 border rounded-lg text-gray-900 placeholder:text-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      question.correctAnswer === oIndex
                        ? "border-green-500 bg-green-50"
                        : "border-gray-300 bg-white"
                    }`}
                    placeholder={`Option ${oIndex + 1}`}
                  />
                  {question.correctAnswer === oIndex && (
                    <span className="text-green-600 font-medium text-sm">✓ Correct</span>
                  )}
                </div>
              ))}
            </div>

            {question.explanation && (
              <div className="mt-3">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Explanation (optional)
                </label>
                <textarea
                  value={question.explanation}
                  onChange={(e) => updateQuestion(qIndex, { explanation: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 placeholder:text-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows={2}
                />
              </div>
            )}
          </div>
        ))}
      </div>

      <button
        onClick={addQuestion}
        className="mt-6 w-full bg-green-600 text-white py-3 rounded-lg font-medium hover:bg-green-700 transition-colors"
      >
        + Add Question
      </button>
    </div>
  );
}

