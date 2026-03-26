const IMAGEN_API_BASE =
  'https://generativelanguage.googleapis.com/v1beta/models/imagen-3.0-generate-001:predict';

function apiUrl(): string {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new Error('GEMINI_API_KEY is not set in environment');
  return `${IMAGEN_API_BASE}?key=${key}`;
}

export async function generateImages(
  prompt: string,
  count: number = 2
): Promise<string[]> {
  const sampleCount = Math.min(Math.max(count, 1), 4);

  const body = {
    instances: [{ prompt }],
    parameters: { sampleCount },
  };

  const res = await fetch(apiUrl(), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const json: any = await res.json();

  if (!res.ok) {
    throw new Error(json?.error?.message ?? `Imagen API error: ${res.status}`);
  }

  const predictions: Array<{ bytesBase64Encoded?: string }> =
    json?.predictions ?? [];

  if (predictions.length === 0) {
    throw new Error(
      'Imagen returned no images. The prompt may have been blocked by content policy.'
    );
  }

  return predictions
    .map((p) => p.bytesBase64Encoded)
    .filter((b): b is string => typeof b === 'string');
}
