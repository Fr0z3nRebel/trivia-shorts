# Remotion Setup Guide

This project is now configured with Remotion's `renderMedia` for server-side video rendering.

## How It Works

1. **Remotion Root** (`remotion/Root.tsx`): Defines the video composition
2. **Quiz Composition** (`remotion/QuizComposition.tsx`): The actual video component
3. **Remotion Server** (`lib/remotion-server.ts`): Handles bundling and rendering
4. **Export API** (`app/api/export-video/route.ts`): API endpoint that triggers video rendering

## Configuration

### Next.js Config
The `next.config.ts` includes `serverExternalPackages` to prevent Remotion packages from being bundled during build:

```typescript
serverExternalPackages: [
  "@remotion/bundler",
  "@remotion/renderer",
  "remotion",
]
```

### Video Rendering Process

1. When a user clicks "Export Video", the API route is called
2. The Remotion bundle is created (cached for subsequent requests)
3. The composition is retrieved from the bundle
4. `renderMedia` renders the video using headless Chromium
5. The video file is saved to the `out/` directory
6. The video is streamed back to the client as a download

## Video Specifications

- **Resolution**: 1080x1920 (YouTube Shorts format)
- **Frame Rate**: 30 FPS
- **Duration**: ~10 seconds per question
- **Codec**: H.264

## Requirements

- **Chromium**: Remotion uses headless Chromium for rendering. Make sure Chromium/Chrome is available on your system.
- **Memory**: Video rendering can be memory-intensive. Ensure adequate RAM.
- **Storage**: Videos are saved to the `out/` directory. Make sure you have sufficient disk space.

## Troubleshooting

### Build Errors
If you encounter build errors related to Remotion packages:
- Ensure `serverExternalPackages` is configured in `next.config.ts`
- The Remotion server code uses dynamic imports to avoid bundling issues

### Runtime Errors
- **Chromium not found**: Install Chromium or Chrome on your system
- **Memory issues**: Reduce video quality or render videos one at a time
- **Bundle errors**: Clear the `.remotion` cache directory and rebuild

### Performance
- The first render will be slower as it needs to bundle Remotion
- Subsequent renders use the cached bundle
- Consider implementing a queue system for multiple concurrent exports

## Customization

### Changing Video Duration
Edit `lib/remotion-server.ts`:
```typescript
const secondsPerQuestion = 10; // Change this value
```

### Changing Video Resolution
Edit `remotion/Root.tsx`:
```typescript
width={1080}
height={1920}
```

### Changing Frame Rate
Edit both `remotion/Root.tsx` and `lib/remotion-server.ts`:
```typescript
fps={30} // Change this value
```

## Production Considerations

1. **File Cleanup**: Implement a cleanup job to remove old video files
2. **Storage**: Consider using cloud storage (S3, etc.) instead of local filesystem
3. **Queue System**: For production, implement a job queue (Bull, BullMQ, etc.)
4. **Caching**: The bundle is cached in memory. For production, consider persistent caching
5. **Error Handling**: Add retry logic and better error messages
6. **Progress Updates**: Consider WebSocket or Server-Sent Events for progress updates

## Testing

To test video export:
1. Generate a quiz
2. Customize it if needed
3. Navigate to the Export tab
4. Click "Export Video"
5. Wait for the video to render (this may take a minute or two)
6. The video should download automatically

