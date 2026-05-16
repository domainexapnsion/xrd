import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

export async function POST(req: NextRequest) {
  try {
    const { provider, apiKey, baseUrl, model, action, payload } = await req.json();

    if (!apiKey && provider !== 'ollama') {
      return NextResponse.json({ error: 'API Key is required' }, { status: 400 });
    }

    // Special handling for Anthropic (non-OpenAI compatible)
    if (provider === 'anthropic' && action === 'chat') {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'x-api-key': apiKey,
          'anthropic-version': '2023-06-01',
          'content-type': 'application/json',
        },
        body: JSON.stringify({
          model,
          messages: payload.messages,
          max_tokens: 4096,
          system: payload.response_format?.type === 'json_object' ? "Respond only with valid JSON." : undefined,
        }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error?.message || 'Anthropic API error');

      // Map Anthropic response to OpenAI-like format for frontend consistency
      return NextResponse.json({
        choices: [{
          message: {
            content: data.content[0].text,
          }
        }]
      });
    }

    // OpenAI compatible providers
    const client = new OpenAI({
      apiKey: apiKey || 'ollama',
      baseURL: baseUrl || (provider === 'groq' ? 'https://api.groq.com/openai/v1' : undefined),
      defaultHeaders: provider === 'openrouter' ? {
        'HTTP-Referer': 'https://github.com/butwhyguy/xrd', // Replace with your site URL
        'X-Title': 'XRD Flashcards',
      } : undefined,
    });

    if (action === 'chat') {
      const response = await client.chat.completions.create({
        model,
        messages: payload.messages,
        response_format: payload.response_format,
      });
      return NextResponse.json(response);
    }

    if (action === 'image') {
      const response = await client.images.generate({
        model: 'dall-e-3',
        prompt: payload.prompt,
        n: 1,
        size: '1024x1024',
      });
      return NextResponse.json(response);
    }

    return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
  } catch (error: any) {
    console.error('AI API Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
