const GEMINI_API_BASE =
  'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';

function apiUrl(): string {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new Error('GEMINI_API_KEY is not set in environment');
  return `${GEMINI_API_BASE}?key=${key}`;
}

export async function enhancePrompt(userPrompt: string): Promise<string> {
  const body = {
    contents: [
      {
        parts: [
          {
            text:
              'You are an expert AI image prompt engineer. Transform the following rough idea into a highly detailed, vivid image generation prompt.\n\n' +
              'Include specific details about: visual style, lighting, color palette, mood, composition, camera angle, and artistic influences.\n\n' +
              'Return ONLY the enhanced prompt — no labels, no explanations.\n\n' +
              'User input: ' + userPrompt,
          },
        ],
      },
    ],
    generationConfig: {
      temperature: 0.85,
      topP: 0.95,
      maxOutputTokens: 600,
    },
  };

  const res = await fetch(apiUrl(), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const json: any = await res.json();

  if (!res.ok) {
    throw new Error(json?.error?.message ?? `Gemini API error: ${res.status}`);
  }

  const text: string | undefined = json?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error('Gemini returned no text in response');
  return text.trim();
}

export async function analyzeImage(
  imageBase64: string,
  mimeType: string
): Promise<string> {
  const body = {
    contents: [
      {
        parts: [
          {
            text:
              'Analyze this image in detail. Describe:\n' +
              '1. Main subjects and objects\n' +
              '2. Colors and lighting conditions\n' +
              '3. Mood and atmosphere\n' +
              '4. Composition and framing\n' +
              '5. Art style (photographic, illustrative, painterly, etc.)\n' +
              '6. Any visible text\n' +
              '7. Overall scene description\n\n' +
              'Be thorough and specific.',
          },
          {
            inline_data: {
              mime_type: mimeType,
              data: imageBase64,
            },
          },
        ],
      },
    ],
    generationConfig: {
      temperature: 0.3,
      maxOutputTokens: 1000,
    },
  };

  const res = await fetch(apiUrl(), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const json: any = await res.json();

  if (!res.ok) {
    throw new Error(json?.error?.message ?? `Gemini API error: ${res.status}`);
  }

  const text: string | undefined = json?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error('Gemini returned no analysis text');
  return text.trim();
}
