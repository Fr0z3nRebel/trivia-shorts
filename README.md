# Trivia Shorts

A Next.js application for creating, customizing, and exporting trivia quizzes as YouTube Shorts videos.

## Features

- **Quiz Generation**: Use OpenAI's GPT-4o-mini to generate trivia quizzes on any topic
- **Quiz Customization**: Edit questions, answers, and quiz metadata
- **Video Preview**: Preview how your quiz will look as a YouTube Short
- **Video Export**: Export quizzes as videos (requires Remotion setup for full functionality)

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- OpenAI API key

### Installation

1. Clone the repository and install dependencies:

```bash
npm install
```

2. Create a `.env.local` file in the root directory:

```bash
OPENAI_API_KEY=your_openai_api_key_here
```

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

### 1. Generate a Quiz

- Enter a topic (e.g., "World History", "Science", "Pop Culture")
- Select the number of questions (1-10)
- Choose difficulty level (Easy, Medium, Hard)
- Click "Generate Quiz"

### 2. Customize Your Quiz

- Edit the quiz title and description
- Modify questions and answer options
- Set the correct answer for each question
- Add explanations (optional)
- Add or delete questions as needed

### 3. Export as Video

- Preview your quiz in YouTube Shorts format (1080x1920)
- Navigate between questions using the preview controls
- Click "Export Video" to generate the video file

## Video Export Setup

The current implementation includes a preview and export API route. To enable full video export functionality, you'll need to:

1. Set up Remotion's `renderMedia` function in the `/app/api/export-video/route.ts` file
2. Install additional Remotion dependencies if needed
3. Configure server-side rendering for video generation

See the [Remotion documentation](https://www.remotion.dev/docs/) for more details on video rendering.

## Project Structure

```
trivia-shorts/
├── app/
│   ├── api/
│   │   ├── generate-quiz/    # OpenAI quiz generation endpoint
│   │   └── export-video/     # Video export endpoint
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Main application page
├── components/
│   ├── QuizGenerator.tsx     # Quiz generation UI
│   ├── QuizEditor.tsx        # Quiz editing UI
│   ├── VideoExporter.tsx     # Video export UI
│   └── VideoPreview.tsx      # Video preview component
├── types/
│   └── quiz.ts               # TypeScript types and Zod schemas
└── .env.local                # Environment variables (create this)
```

## Technologies Used

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **OpenAI API** - Quiz generation (GPT-4o-mini)
- **Zod** - Schema validation
- **Remotion** - Video generation (setup required for full export)

## Development

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## Notes

- The application is designed to run locally without authentication
- OpenAI API costs are minimal using GPT-4o-mini
- Video export requires additional Remotion server setup for full functionality
- The preview component provides a visual representation of the final video

## License

MIT
