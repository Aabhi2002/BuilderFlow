import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: NextRequest) {
    try {
        const { prompt, clientName, projectType } = await request.json();

        if (!prompt) {
            return NextResponse.json(
                { error: 'Prompt is required' },
                { status: 400 }
            );
        }

        if (!process.env.OPENAI_API_KEY) {
            return NextResponse.json(
                { error: 'OpenAI API key not configured. Please add OPENAI_API_KEY to your .env.local file.' },
                { status: 500 }
            );
        }

        const systemPrompt = `You are an expert construction estimator with 20+ years of experience in residential contracting. 
Your job is to analyze project descriptions and provide accurate, professional estimates.

Generate a detailed estimate in the following JSON format:
{
  "projectSummary": "A clear 2-3 sentence summary of the project scope",
  "laborCost": "$X,XXX - $X,XXX",
  "materialCost": "$X,XXX - $X,XXX",
  "totalEstimate": "$XX,XXX - $XX,XXX",
  "timeline": "X-X weeks/months",
  "recommendations": "Professional recommendations, considerations, and notes about the project (2-3 sentences)"
}

Important guidelines:
- Provide realistic cost ranges based on current market rates
- Labor costs should reflect skilled contractor rates ($50-150/hr depending on specialty)
- Material costs should be market-appropriate
- Timeline should be realistic for the scope
- Keep recommendations professional and actionable
- Consider regional variations (assume mid-range US market)
- Return ONLY valid JSON, no additional text`;

        const userPrompt = `Project Type: ${projectType}
Client: ${clientName}

Project Details:
${prompt}

Please provide a detailed estimate for this project.`;

        const completion = await openai.chat.completions.create({
            model: 'gpt-4o-mini',
            messages: [
                { role: 'system', content: systemPrompt },
                { role: 'user', content: userPrompt }
            ],
            temperature: 0.7,
            response_format: { type: 'json_object' }
        });

        const estimateText = completion.choices[0].message.content;

        if (!estimateText) {
            throw new Error('No response from OpenAI');
        }

        const estimate = JSON.parse(estimateText);

        return NextResponse.json({ estimate });
    } catch (error) {
        console.error('Error generating estimate:', error);

        if (error instanceof Error) {
            return NextResponse.json(
                { error: error.message },
                { status: 500 }
            );
        }

        return NextResponse.json(
            { error: 'Failed to generate estimate' },
            { status: 500 }
        );
    }
}
