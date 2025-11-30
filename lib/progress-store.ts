// Simple in-memory store for export progress
// In production, you might want to use Redis or a database

interface ProgressData {
  renderedFrames: number;
  encodedFrames: number;
  totalFrames: number;
  stage: "bundling" | "rendering" | "encoding" | "complete" | "error";
  error?: string;
}

const progressStore = new Map<string, ProgressData>();

export function setProgress(exportId: string, progress: ProgressData) {
  progressStore.set(exportId, progress);
}

export function getProgress(exportId: string): ProgressData | null {
  return progressStore.get(exportId) || null;
}

export function deleteProgress(exportId: string) {
  progressStore.delete(exportId);
}

// Clean up old progress entries (older than 1 hour)
setInterval(() => {
  // In a real implementation, you'd track timestamps and clean up
  // For now, we'll keep entries until explicitly deleted
}, 3600000);

