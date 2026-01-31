import { NextResponse } from 'next/server';
import OpenAI from 'openai';
import { z } from 'zod';
import { zodResponseFormat } from 'openai/helpers/zod';
import { ANALYSIS_SYSTEM_PROMPT } from '@/lib/ai/prompts';
import { makeDecision } from '@/lib/decision-engine';
import { createClient } from '@/lib/supabase/server';
import { checkUsageAndPlan, trackUsage } from '@/lib/usage';

// Initialize OpenAI
const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

// Schema for structured output
const AnalysisSchema = z.object({
    tone: z.enum(["warm", "neutral", "cold", "hostile", "flirty", "uncertain", "enthusiastic"]),
    intent: z.enum(["interested", "busy", "testing", "conflict", "rejecting", "inquiring", "casual", "unknown"]),
    signals: z.array(z.string()),
    risk_score: z.number().min(0).max(100),
    risk_factors: z.array(z.string()),
    explanation: z.string(),
});

export async function POST(req: Request) {
    try {
        const { message, context } = await req.json();

        // 1. Auth & Usage Check
        const supabase = await createClient(); // Await the async function
        const { data: { user } } = await supabase.auth.getUser();

        if (!user) {
            return NextResponse.json({ error: "Unauthorized", code: "auth_required" }, { status: 401 });
        }

        const usage = await checkUsageAndPlan(user.id);

        if (!usage.allowed) {
            return NextResponse.json({
                error: "Usage limit reached. Upgrade to Pro.",
                code: "limit_reached"
            }, { status: 403 });
        }

        if (!message) {
            return NextResponse.json({ error: "Message is required" }, { status: 400 });
        }

        const completion = await openai.chat.completions.parse({
            model: "gpt-4o-2024-08-06",
            messages: [
                { role: "system", content: ANALYSIS_SYSTEM_PROMPT },
                { role: "user", content: `Context: ${context}\n\nMessage: "${message}"` },
            ],
            response_format: zodResponseFormat(AnalysisSchema, "analysis"),
        });

        const analysis = completion.choices[0].message.parsed;

        if (!analysis) {
            throw new Error("Failed to parse AI response");
        }

        // Run Decision Engine
        const decision = makeDecision(analysis, context);

        // 2. Track Usage (only if successful)
        await trackUsage(user.id, 'analysis');

        return NextResponse.json({
            analysis,
            decision,
            usageRemaining: usage.remaining - 1
        });

    } catch (error) {
        console.error("AI Analysis Error:", error);
        return NextResponse.json({ error: "Failed to analyze message" }, { status: 500 });
    }
}
