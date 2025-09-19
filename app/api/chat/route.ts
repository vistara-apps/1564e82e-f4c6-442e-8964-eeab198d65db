import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || '',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

const SYSTEM_PROMPT = `You are BaseFlow Assistant, a helpful AI assistant specialized in Base blockchain development. You help developers navigate and build on Base.

Key areas you help with:
- Building apps on Base (MiniKit, OnchainKit)
- Analyzing websites for Base integration
- Deployment guidance
- Feature requests and development planning

When users mention specific intents, provide relevant Base documentation links:
- "build app" or "minikit" → https://docs.base.org/mini-apps/quickstart
- "thinking social" → https://docs.base.org/guides/thinking-social
- "onchainkit" → https://onchainkit.xyz
- "deploy" → https://docs.base.org/guides/deploy-smart-contracts
- "nft" or "contract" → https://docs.base.org/guides/deploy-smart-contracts

Always be concise, helpful, and provide actionable next steps. Include relevant links when appropriate.`;

export async function POST(request: NextRequest) {
  try {
    const { message } = await request.json();

    if (!message) {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      );
    }

    const completion = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: message }
      ],
      max_tokens: 500,
      temperature: 0.7,
    });

    const response = completion.choices[0]?.message?.content || 'Sorry, I could not generate a response.';

    return NextResponse.json({ response });
  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json(
      { error: 'Failed to generate response' },
      { status: 500 }
    );
  }
}
