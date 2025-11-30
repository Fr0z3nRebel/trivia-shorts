import "server-only";
import { bundle } from "@remotion/bundler";
import { renderMedia, getCompositions } from "@remotion/renderer";
import path from "path";
import { Quiz } from "@/types/quiz";

let cachedBundleLocation: string | null = null;

async function getBundleLocation(): Promise<string> {
  if (cachedBundleLocation) {
    console.log("Using cached bundle location:", cachedBundleLocation);
    return cachedBundleLocation;
  }

  console.log("Starting Remotion bundle...");
  const bundleLocation = await bundle({
    entryPoint: path.resolve(process.cwd(), "remotion/index.ts"),
    webpackOverride: (config) => {
      // Ensure proper resolution for Next.js
      config.resolve = config.resolve || {};
      config.resolve.alias = {
        ...config.resolve.alias,
        "@": path.resolve(process.cwd()),
      };
      return config;
    },
    publicDir: path.resolve(process.cwd(), "public"),
  });

  console.log("Bundle created at:", bundleLocation);
  cachedBundleLocation = bundleLocation;
  return bundleLocation;
}

export async function renderQuizVideo(quiz: Quiz): Promise<string> {
  console.log("Starting video render for quiz:", quiz.title);
  
  const bundleLocation = await getBundleLocation();
  console.log("Got bundle location, creating output path...");
  
  const outputPath = path.resolve(process.cwd(), "out", `${quiz.title.replace(/\s+/g, "-")}-${Date.now()}.mp4`);

  // Ensure output directory exists
  const fs = await import("fs/promises");
  const outDir = path.dirname(outputPath);
  await fs.mkdir(outDir, { recursive: true });
  console.log("Output directory ready:", outDir);

  // Get the composition from the bundle
  console.log("Getting compositions from bundle...");
  const compositions = await getCompositions(bundleLocation, {
    inputProps: { quiz },
  });
  console.log("Found compositions:", compositions.map(c => c.id));

  const composition = compositions.find((comp) => comp.id === "QuizVideo");
  if (!composition) {
    throw new Error("QuizVideo composition not found");
  }

  // Calculate duration based on number of questions
  const secondsPerQuestion = 10;
  const fps = 30;
  const durationInFrames = quiz.questions.length * secondsPerQuestion * fps;
  console.log(`Rendering ${durationInFrames} frames (${quiz.questions.length} questions)`);

  console.log("Starting renderMedia...");
  await renderMedia({
    composition: {
      ...composition,
      durationInFrames,
    },
    serveUrl: bundleLocation,
    codec: "h264",
    outputLocation: outputPath,
    inputProps: { quiz },
    concurrency: 1,
    chromiumOptions: {
      // Required for server environments
      headless: true,
    },
    onProgress: ({ renderedFrames, encodedFrames }) => {
      if (renderedFrames % 30 === 0 || encodedFrames % 30 === 0) {
        console.log(`Progress: ${renderedFrames}/${durationInFrames} frames rendered, ${encodedFrames} encoded`);
      }
    },
  });

  console.log("Video render complete:", outputPath);
  return outputPath;
}

