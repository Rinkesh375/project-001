export interface ApiSuccess<T> {
  success: true;
  data: T;
}

export interface ApiError {
  success: false;
  error: string;
  details?: string;
}

export type ApiResponse<T> = ApiSuccess<T> | ApiError;

export interface EnhancePromptRequest {
  prompt: string;
}
export interface EnhancePromptData {
  enhancedPrompt: string;
}

export interface GenerateImagesRequest {
  prompt: string;
  count?: number;
}
export interface GenerateImagesData {
  images: string[];
}

export interface AnalyzeImageRequest {
  imageBase64?: string;
  mimeType?: string;
}
export interface AnalyzeImageData {
  analysis: string;
}

export interface GenerateVariationsRequest {
  analysisText: string;
  count?: number;
}
export interface GenerateVariationsData {
  images: string[];
}
