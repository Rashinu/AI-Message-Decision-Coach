import { NextResponse } from 'next/server';
import OpenAI from 'openai';
import { z } from 'zod';
import { zodResponseFormat } from 'openai/helpers/zod';
import { REPLIES_SYSTEM_PROMPT } from '@/lib/ai/prompts';

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

const RepliesSchema = z.object({
    cool: z.string(),
    direct: z.string(),
    flirty: z.string(),
});

export async function POST(req: Request) {
    try {
        const { message, context, analysis } = await req.json();

        if (!message || !analysis) {
            return NextResponse.json({ error: "Message and analysis are required" }, { status: 400 });
        }

        const completion = await openai.chat.completions.parse({
            model: "gpt-4o-2024-08-06",
            messages: [
                { role: "system", content: REPLIES_SYSTEM_PROMPT },
                {
                    role: "user", content: `
                  Context: ${context}
                  Original Message: "${message}"
                  Analysis: ${JSON.stringify(analysis)}
                  
                  Generate 3 reply options.
                ` },
            ],
            response_format: zodResponseFormat(RepliesSchema, "replies"),
        });

        const replies = completion.choices[0].message.parsed;

        return NextResponse.json(replies);

    } catch (error) {
        console.error("AI Reply Generation Error:", error);
        return NextResponse.json({ error: "Failed to generate replies" }, { status: 500 });
    }
}
