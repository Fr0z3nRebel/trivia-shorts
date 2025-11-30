"use client";

import { Quiz } from "@/types/quiz";

interface ThemeSelectorProps {
  quiz: Quiz;
  onThemeSelected: (theme: Quiz["theme"]) => void;
}

const themes: Array<{ name: string; theme: NonNullable<Quiz["theme"]> }> = [
  {
    name: "Classic",
    theme: {
      primaryColor: "#3B82F6",
      secondaryColor: "#1E40AF",
      backgroundColor: "#000000",
      textColor: "#FFFFFF",
      fontFamily: "Inter, sans-serif",
    },
  },
];

export default function ThemeSelector({ quiz, onThemeSelected }: ThemeSelectorProps) {
  const currentTheme = quiz.theme || themes[0].theme;

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-gray-900">Choose Theme</h2>
      
      <div className="grid grid-cols-1 gap-6 mb-6">
        {themes.map((themeOption, index) => {
          const isSelected =
            currentTheme.primaryColor === themeOption.theme.primaryColor &&
            currentTheme.secondaryColor === themeOption.theme.secondaryColor;

          return (
            <button
              key={index}
              onClick={() => onThemeSelected(themeOption.theme)}
              className={`p-6 rounded-lg border-2 transition-all ${
                isSelected
                  ? "border-blue-600 bg-blue-50"
                  : "border-gray-200 hover:border-gray-300 bg-white"
              }`}
            >
              <div
                className="w-full rounded-lg mb-4 flex flex-col items-center justify-center p-3 overflow-hidden"
                style={{
                  backgroundColor: themeOption.theme.backgroundColor,
                  color: themeOption.theme.textColor,
                  aspectRatio: "9/16",
                  minHeight: "300px",
                  maxHeight: "400px",
                }}
              >
                <h3
                  className="text-sm font-bold mb-2 text-center"
                  style={{ color: themeOption.theme.primaryColor }}
                >
                  {quiz.title}
                </h3>
                <div className="text-xs mb-3 text-center px-2">Sample Question?</div>
                <div className="w-full max-w-[90%] space-y-1.5">
                  <div
                    className="p-2 rounded text-xs font-semibold"
                    style={{
                      backgroundColor: themeOption.theme.primaryColor,
                    }}
                  >
                    A. Correct Answer ✓
                  </div>
                  <div
                    className="p-2 rounded text-xs"
                    style={{
                      backgroundColor: "rgba(255, 255, 255, 0.1)",
                    }}
                  >
                    B. Option 2
                  </div>
                  <div
                    className="p-2 rounded text-xs"
                    style={{
                      backgroundColor: "rgba(255, 255, 255, 0.1)",
                    }}
                  >
                    C. Option 3
                  </div>
                  <div
                    className="p-2 rounded text-xs"
                    style={{
                      backgroundColor: "rgba(255, 255, 255, 0.1)",
                    }}
                  >
                    D. Option 4
                  </div>
                </div>
              </div>
              <div className="text-center">
                <div className="font-semibold text-gray-900">{themeOption.name}</div>
                {isSelected && (
                  <div className="text-sm text-blue-600 mt-1">✓ Selected</div>
                )}
              </div>
            </button>
          );
        })}
      </div>

      <div className="bg-gray-100 rounded-lg p-4">
        <h3 className="font-semibold mb-2">Theme Preview</h3>
        <p className="text-sm text-gray-600">
          Select a theme to customize the colors and appearance of your video.
          The preview above shows how your quiz will look with each theme.
        </p>
      </div>
    </div>
  );
}

