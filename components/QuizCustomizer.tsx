"use client";

import { useState, useEffect } from "react";
import { Quiz } from "@/types/quiz";
import VideoPreview from "./VideoPreview";

interface QuizCustomizerProps {
  quiz: Quiz;
  onQuizUpdated: (quiz: Quiz) => void;
}

const FONTS = [
  { name: "Inter", value: "Inter, sans-serif" },
  { name: "Roboto", value: "Roboto, sans-serif" },
  { name: "Open Sans", value: "'Open Sans', sans-serif" },
  { name: "Lato", value: "Lato, sans-serif" },
  { name: "Montserrat", value: "Montserrat, sans-serif" },
  { name: "Poppins", value: "Poppins, sans-serif" },
  { name: "Playfair Display", value: "'Playfair Display', serif" },
  { name: "Merriweather", value: "Merriweather, serif" },
];

export default function QuizCustomizer({ quiz, onQuizUpdated }: QuizCustomizerProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [customTheme, setCustomTheme] = useState(() => {
    const theme = quiz.theme || {
      primaryColor: "#3B82F6",
      secondaryColor: "#1E40AF",
      backgroundColor: "#000000",
      textColor: "#FFFFFF",
      fontFamily: "Inter, sans-serif",
    };
    return {
      ...theme,
      primaryColor: theme.primaryColor || "#3B82F6",
      secondaryColor: theme.secondaryColor || "#1E40AF",
      backgroundColor: theme.backgroundColor || "#000000",
      textColor: theme.textColor || "#FFFFFF",
      fontFamily: theme.fontFamily || "Inter, sans-serif",
    };
  });

  useEffect(() => {
    const updatedQuiz = {
      ...quiz,
      theme: customTheme,
    };
    onQuizUpdated(updatedQuiz);
  }, [customTheme]);

  const handleColorChange = (key: string, value: string | number) => {
    setCustomTheme((prev) => ({ ...prev, [key]: value }));
  };

  const handleBackgroundImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setCustomTheme((prev) => ({
          ...prev,
          backgroundImage: base64String,
          backgroundImageBrightness: prev.backgroundImageBrightness || 50,
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const removeBackgroundImage = () => {
    setCustomTheme((prev) => ({ ...prev, backgroundImage: undefined }));
  };

  return (
    <div className="max-w-7xl mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-gray-900">Customize Appearance</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Customization Controls */}
        <div className="space-y-6">
          {/* Font Selection */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">Font Family</h3>
            <div>
              <label className="block text-xs text-gray-600 mb-1">Font</label>
              <select
                value={customTheme.fontFamily}
                onChange={(e) => handleColorChange("fontFamily", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 text-sm"
              >
                {FONTS.map((font) => (
                  <option key={font.value} value={font.value}>
                    {font.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Colors */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">Colors</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-xs text-gray-600 mb-1">Primary Color</label>
                <div className="flex gap-2">
                  <input
                    type="color"
                    value={customTheme.primaryColor}
                    onChange={(e) => handleColorChange("primaryColor", e.target.value)}
                    className="w-16 h-10 rounded border border-gray-300"
                  />
                  <input
                    type="text"
                    value={customTheme.primaryColor}
                    onChange={(e) => handleColorChange("primaryColor", e.target.value)}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 text-sm"
                    placeholder="#3B82F6"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs text-gray-600 mb-1">Secondary Color (Border)</label>
                <div className="flex gap-2">
                  <input
                    type="color"
                    value={customTheme.secondaryColor}
                    onChange={(e) => handleColorChange("secondaryColor", e.target.value)}
                    className="w-16 h-10 rounded border border-gray-300"
                  />
                  <input
                    type="text"
                    value={customTheme.secondaryColor}
                    onChange={(e) => handleColorChange("secondaryColor", e.target.value)}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 text-sm"
                    placeholder="#1E40AF"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs text-gray-600 mb-1">Text Color</label>
                <div className="flex gap-2">
                  <input
                    type="color"
                    value={customTheme.textColor}
                    onChange={(e) => handleColorChange("textColor", e.target.value)}
                    className="w-16 h-10 rounded border border-gray-300"
                  />
                  <input
                    type="text"
                    value={customTheme.textColor}
                    onChange={(e) => handleColorChange("textColor", e.target.value)}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 text-sm"
                    placeholder="#FFFFFF"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs text-gray-600 mb-1">Background Color</label>
                <div className="flex gap-2">
                  <input
                    type="color"
                    value={customTheme.backgroundColor}
                    onChange={(e) => handleColorChange("backgroundColor", e.target.value)}
                    className="w-16 h-10 rounded border border-gray-300"
                  />
                  <input
                    type="text"
                    value={customTheme.backgroundColor}
                    onChange={(e) => handleColorChange("backgroundColor", e.target.value)}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 text-sm"
                    placeholder="#000000"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Background Image */}
          <div className="bg-gray-50 rounded-lg p-4">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Background Image (Optional)
            </label>
            {customTheme.backgroundImage ? (
              <div className="space-y-3">
                <div className="relative w-full h-32 rounded-lg overflow-hidden border border-gray-300">
                  <img
                    src={customTheme.backgroundImage}
                    alt="Background preview"
                    className="w-full h-full object-cover"
                    style={{
                      filter: `brightness(${(customTheme.backgroundImageBrightness || 50) / 50})`,
                    }}
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-600 mb-2">
                    Brightness: {customTheme.backgroundImageBrightness || 50}%
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={customTheme.backgroundImageBrightness || 50}
                    onChange={(e) =>
                      handleColorChange("backgroundImageBrightness", Number(e.target.value))
                    }
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                    style={{
                      background: `linear-gradient(to right, #000 0%, #fff 100%)`,
                    }}
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>Darker</span>
                    <span>Normal</span>
                    <span>Lighter</span>
                  </div>
                </div>
                <button
                  onClick={removeBackgroundImage}
                  className="w-full px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors text-sm"
                >
                  Remove Background Image
                </button>
              </div>
            ) : (
              <label className="block">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleBackgroundImageChange}
                  className="hidden"
                />
                <div className="w-full px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg text-center cursor-pointer hover:border-blue-500 transition-colors">
                  <span className="text-sm text-gray-600">Click to upload background image</span>
                </div>
              </label>
            )}
          </div>
        </div>

        {/* Live Preview */}
        <div className="lg:sticky lg:top-6">
          <div className="bg-gray-50 rounded-lg p-4">
            <div
              className="relative mx-auto bg-black rounded-lg overflow-hidden"
              style={{
                width: "320px",
                height: "568px",
                maxWidth: "100%",
                aspectRatio: "9/16",
              }}
            >
              <div
                style={{
                  width: "1080px",
                  height: "1920px",
                  transform: "scale(0.2963)", // 320/1080 = 0.2963
                  transformOrigin: "top left",
                }}
              >
                <VideoPreview
                  quiz={{
                    ...quiz,
                    theme: customTheme,
                  }}
                  currentQuestionIndex={currentQuestionIndex}
                  onQuestionChange={setCurrentQuestionIndex}
                />
              </div>
            </div>

            <div className="flex justify-center gap-2 mt-4">
              <button
                onClick={() =>
                  setCurrentQuestionIndex(
                    currentQuestionIndex > 0
                      ? currentQuestionIndex - 1
                      : quiz.questions.length - 1
                  )
                }
                className="px-4 py-2 bg-gray-200 text-gray-900 font-semibold rounded-lg hover:bg-gray-300 transition"
              >
                ← Prev
              </button>
              <button
                onClick={() =>
                  setCurrentQuestionIndex(
                    currentQuestionIndex < quiz.questions.length - 1
                      ? currentQuestionIndex + 1
                      : 0
                  )
                }
                className="px-4 py-2 bg-gray-200 text-gray-900 font-semibold rounded-lg hover:bg-gray-300 transition"
              >
                Next →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
