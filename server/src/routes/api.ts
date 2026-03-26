import { Router, Request, Response } from 'express';
import upload from '../middleware/upload';
import { enhancePrompt, analyzeImage } from '../services/gemini';
import { generateImages } from '../services/imagen';
import {
  ApiResponse,
  EnhancePromptData,
  GenerateImagesData,
  AnalyzeImageData,
  GenerateVariationsData,
} from '../types';

const router = Router();

router.post('/enhance-prompt', async (req: Request, res: Response) => {
  const { prompt } = req.body as { prompt?: string };

  if (!prompt || typeof prompt !== 'string' || prompt.trim() === '') {
    const body: ApiResponse<never> = {
      success: false,
      error: 'prompt is required and must be a non-empty string',
    };
    res.status(400).json(body);
    return;
  }

  try {
    const enhancedPrompt = await enhancePrompt(prompt.trim());
    const body: ApiResponse<EnhancePromptData> = {
      success: true,
      data: { enhancedPrompt },
    };
    res.json(body);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    const body: ApiResponse<never> = { success: false, error: message };
    res.status(502).json(body);
  }
});

router.post('/generate-images', async (req: Request, res: Response) => {
  const { prompt, count } = req.body as { prompt?: string; count?: number };

  if (!prompt || typeof prompt !== 'string' || prompt.trim() === '') {
    const body: ApiResponse<never> = {
      success: false,
      error: 'prompt is required and must be a non-empty string',
    };
    res.status(400).json(body);
    return;
  }

  const imageCount = typeof count === 'number' ? count : 2;

  try {
    const images = await generateImages(prompt.trim(), imageCount);
    const body: ApiResponse<GenerateImagesData> = {
      success: true,
      data: { images },
    };
    res.json(body);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    const body: ApiResponse<never> = { success: false, error: message };
    res.status(502).json(body);
  }
});

router.post(
  '/analyze-image',
  upload.single('file'),
  async (req: Request, res: Response) => {
    let imageBase64: string;
    let mimeType: string;

    if (req.file) {
      imageBase64 = req.file.buffer.toString('base64');
      mimeType = req.file.mimetype;
    } else {
      const body = req.body as { imageBase64?: string; mimeType?: string };
      if (!body.imageBase64 || typeof body.imageBase64 !== 'string') {
        const r: ApiResponse<never> = {
          success: false,
          error: 'Provide either a file upload or imageBase64 in the request body',
        };
        res.status(400).json(r);
        return;
      }
      imageBase64 = body.imageBase64;
      mimeType = body.mimeType ?? 'image/jpeg';
    }

    try {
      const analysis = await analyzeImage(imageBase64, mimeType);
      const body: ApiResponse<AnalyzeImageData> = {
        success: true,
        data: { analysis },
      };
      res.json(body);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unknown error';
      const body: ApiResponse<never> = { success: false, error: message };
      res.status(502).json(body);
    }
  }
);

router.post('/generate-variations', async (req: Request, res: Response) => {
  const { analysisText, count } = req.body as {
    analysisText?: string;
    count?: number;
  };

  if (!analysisText || typeof analysisText !== 'string' || analysisText.trim() === '') {
    const body: ApiResponse<never> = {
      success: false,
      error: 'analysisText is required and must be a non-empty string',
    };
    res.status(400).json(body);
    return;
  }

  const variationPrompt =
    'Create a creative artistic variation of the following scene. ' +
    'Change the visual style, lighting, and mood while keeping the core subject matter. ' +
    'Scene description: ' +
    analysisText.trim().substring(0, 900);

  const imageCount = typeof count === 'number' ? count : 2;

  try {
    const images = await generateImages(variationPrompt, imageCount);
    const body: ApiResponse<GenerateVariationsData> = {
      success: true,
      data: { images },
    };
    res.json(body);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    const body: ApiResponse<never> = { success: false, error: message };
    res.status(502).json(body);
  }
});

export default router;
