import type {
  ApiResponse,
  EnhancePromptData,
  GenerateImagesData,
  AnalyzeImageData,
  GenerateVariationsData,
} from "./types";

async function post<T>(path: string, body: Record<string, unknown>): Promise<T> {
  const res = await fetch(path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  const json: ApiResponse<T> = await res.json();

  if (!json.success) {
    throw new Error(json.error || "Unknown server error");
  }

  return json.data;
}

async function postForm<T>(path: string, formData: FormData): Promise<T> {
  const res = await fetch(path, {
    method: "POST",
    body: formData,
  });

  const json: ApiResponse<T> = await res.json();

  if (!json.success) {
    throw new Error(json.error || "Unknown server error");
  }

  return json.data;
}

export async function enhancePrompt(prompt: string): Promise<EnhancePromptData> {
  return post<EnhancePromptData>("/api/enhance-prompt", { prompt });
}

export async function generateImages(
  prompt: string,
  count = 2
): Promise<GenerateImagesData> {
  return post<GenerateImagesData>("/api/generate-images", { prompt, count });
}

export async function analyzeImageFile(file: File): Promise<AnalyzeImageData> {
  const formData = new FormData();
  formData.append("file", file);
  return postForm<AnalyzeImageData>("/api/analyze-image", formData);
}

export async function analyzeImageBase64(
  imageBase64: string,
  mimeType: string
): Promise<AnalyzeImageData> {
  return post<AnalyzeImageData>("/api/analyze-image", { imageBase64, mimeType });
}

export async function generateVariations(
  analysisText: string,
  count = 2
): Promise<GenerateVariationsData> {
  return post<GenerateVariationsData>("/api/generate-variations", {
    analysisText,
    count,
  });
}
