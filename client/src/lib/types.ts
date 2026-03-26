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

export interface EnhancePromptData {
  enhancedPrompt: string;
}

export interface GenerateImagesData {
  images: string[];
}

export interface AnalyzeImageData {
  analysis: string;
}

export interface GenerateVariationsData {
  images: string[]
}







