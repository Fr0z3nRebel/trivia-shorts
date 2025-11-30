import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import { QuizSchema, QuizGenerationRequest } from "@/types/quiz";

export async function POST(request: NextRequest) {
  try {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "OpenAI API key is not configured" },
        { status: 500 }
      );
    }

    const openai = new OpenAI({
      apiKey,
    });

    const body: QuizGenerationRequest = await request.json();
    const { topic, numberOfQuestions = 5, difficulty = "medium" } = body;

    if (!topic) {
      return NextResponse.json(
        { error: "Topic is required" },
        { status: 400 }
      );
    }

    const prompt = `Generate a trivia quiz about "${topic}" with ${numberOfQuestions} multiple-choice questions. 
Each question should have exactly 4 options, with one correct answer. 
The difficulty level should be ${difficulty}.

Return the response as a JSON object with this exact structure:
{
  "title": "Quiz title about the topic",
  "description": "Brief description of the quiz",
  "questions": [
    {
      "question": "Question text here?",
      "options": ["Option 1", "Option 2", "Option 3", "Option 4"],
      "correctAnswer": 0,
      "explanation": "Brief explanation of why this is correct"
    }
  ]
}

Make sure the correctAnswer is the index (0-3) of the correct option in the options array.`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "You are a trivia quiz generator. Always return valid JSON that matches the requested structure exactly.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      response_format: { type: "json_object" },
      temperature: 0.7,
    });

    const content = completion.choices[0]?.message?.content;
    if (!content) {
      return NextResponse.json(
        { error: "No response from OpenAI" },
        { status: 500 }
      );
    }

    const parsedQuiz = JSON.parse(content);
    const validatedQuiz = QuizSchema.parse(parsedQuiz);

    // Extract token usage from the completion response
    const tokenUsage = completion.usage
      ? {
          promptTokens: completion.usage.prompt_tokens,
          completionTokens: completion.usage.completion_tokens,
          totalTokens: completion.usage.total_tokens,
        }
      : null;

    return NextResponse.json({
      quiz: validatedQuiz,
      tokenUsage,
    });
  } catch (error) {
    console.error("Error generating quiz:", error);
    if (error instanceof Error) {
      return NextResponse.json(
        { error: error.message },
        { status: 500 }
      );
    }
    return NextResponse.json(
      { error: "Failed to generate quiz" },
      { status: 500 }
    );
  }
}

