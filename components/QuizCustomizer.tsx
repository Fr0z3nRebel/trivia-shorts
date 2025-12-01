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

  // Convert RGB to hex
  const rgbToHex = (r: number, g: number, b: number): string => {
    return "#" + [r, g, b].map(x => {
      const hex = x.toString(16);
      return hex.length === 1 ? "0" + hex : hex;
    }).join("");
  };

  // Calculate readable text color based on brightness (0-100)
  // Lower brightness = darker image = lighter text
  // Higher brightness = lighter image = darker text
  const getReadableTextColor = (brightness: number): string => {
    // Brightness 0-50: darker image, use light colors
    // Brightness 50-100: lighter image, use dark colors
    let gray: number;
    if (brightness <= 50) {
      // Interpolate from white to light gray as brightness increases
      const factor = brightness / 50; // 0 to 1
      gray = Math.floor(255 - (factor * 100)); // 255 to 155
    } else {
      // Interpolate from dark gray to black as brightness increases
      const factor = (brightness - 50) / 50; // 0 to 1
      gray = Math.floor(155 - (factor * 155)); // 155 to 0
    }
    return rgbToHex(gray, gray, gray);
  };

  const handleColorChange = (key: string, value: string | number) => {
    setCustomTheme((prev) => {
      const updated = { ...prev, [key]: value };
      
      // Auto-adjust text color when brightness changes
      if (key === "backgroundImageBrightness" && prev.backgroundImage) {
        const brightness = typeof value === "number" ? value : (prev.backgroundImageBrightness || 50);
        const readableColor = getReadableTextColor(brightness);
        updated.textColor = readableColor;
      }
      
      return updated;
    });
  };

  const handleBackgroundImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setCustomTheme((prev) => {
          const brightness = prev.backgroundImageBrightness || 50;
          const readableColor = getReadableTextColor(brightness);
          return {
            ...prev,
            backgroundImage: base64String,
            backgroundImageBrightness: brightness,
            textColor: readableColor,
          };
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const removeBackgroundImage = () => {
    setCustomTheme((prev) => ({ ...prev, backgroundImage: undefined }));
  };

  const handleAutoColor = async () => {
    if (!customTheme.backgroundImage) return;

    const img = new Image();
    img.crossOrigin = "anonymous";
    
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = reject;
      img.src = customTheme.backgroundImage!;
    });

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Use a smaller canvas for performance (sample at lower resolution)
    const sampleSize = 200;
    canvas.width = sampleSize;
    canvas.height = sampleSize;
    
    // Draw image to canvas
    ctx.drawImage(img, 0, 0, sampleSize, sampleSize);
    
    // Sample pixels from different regions
    const samples: { r: number; g: number; b: number }[] = [];
    const samplePoints = [
      { x: 0.25, y: 0.25 }, // Top-left
      { x: 0.75, y: 0.25 }, // Top-right
      { x: 0.5, y: 0.5 },   // Center
      { x: 0.25, y: 0.75 }, // Bottom-left
      { x: 0.75, y: 0.75 }, // Bottom-right
    ];

    for (const point of samplePoints) {
      const x = Math.floor(point.x * sampleSize);
      const y = Math.floor(point.y * sampleSize);
      const imageData = ctx.getImageData(x, y, 1, 1);
      const [r, g, b] = imageData.data;
      samples.push({ r, g, b });
    }

    // Calculate average color
    const avgColor = {
      r: Math.floor(samples.reduce((sum, s) => sum + s.r, 0) / samples.length),
      g: Math.floor(samples.reduce((sum, s) => sum + s.g, 0) / samples.length),
      b: Math.floor(samples.reduce((sum, s) => sum + s.b, 0) / samples.length),
    };

    // Calculate brightness (using relative luminance formula)
    const brightness = (0.299 * avgColor.r + 0.587 * avgColor.g + 0.114 * avgColor.b) / 255;
    
    // Determine if background is light or dark
    const isLight = brightness > 0.5;
    
    // Calculate text color based on brightness slider
    const sliderBrightness = customTheme.backgroundImageBrightness || 50;
    const textColor = getReadableTextColor(sliderBrightness);
    
    // Find the most vibrant color from samples for primary color
    let maxSaturation = 0;
    let vibrantColor = avgColor;
    
    for (const sample of samples) {
      const max = Math.max(sample.r, sample.g, sample.b);
      const min = Math.min(sample.r, sample.g, sample.b);
      const saturation = max === 0 ? 0 : (max - min) / max;
      
      if (saturation > maxSaturation) {
        maxSaturation = saturation;
        vibrantColor = sample;
      }
    }

    const primaryColor = rgbToHex(vibrantColor.r, vibrantColor.g, vibrantColor.b);
    
    // Create a darker/lighter version for secondary color
    const adjustBrightness = (r: number, g: number, b: number, factor: number) => {
      return {
        r: Math.max(0, Math.min(255, Math.floor(r * factor))),
        g: Math.max(0, Math.min(255, Math.floor(g * factor))),
        b: Math.max(0, Math.min(255, Math.floor(b * factor))),
      };
    };

    const secondaryAdjusted = isLight
      ? adjustBrightness(vibrantColor.r, vibrantColor.g, vibrantColor.b, 0.7)
      : adjustBrightness(vibrantColor.r, vibrantColor.g, vibrantColor.b, 1.3);
    const secondaryColor = rgbToHex(secondaryAdjusted.r, secondaryAdjusted.g, secondaryAdjusted.b);

    // Update theme with auto-generated colors
    setCustomTheme((prev) => ({
      ...prev,
      primaryColor,
      secondaryColor,
      textColor,
      backgroundColor: prev.backgroundColor || (isLight ? "#FFFFFF" : "#000000"),
    }));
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
                  onClick={handleAutoColor}
                  className="w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm font-semibold"
                >
                  🎨 Suggest Colors
                </button>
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
