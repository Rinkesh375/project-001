"use client";

import { useState, useCallback } from "react";
import {
  analyzeImageFile,
  analyzeImageBase64,
  generateVariations,
} from "@/lib/api";

type Stage =
  | "idle"
  | "loading-url"
  | "image-ready"
  | "analyzing"
  | "analyzed"
  | "generating"
  | "done"
  | "error";

interface ImageWorkflowState {
  stage: Stage;
  previewUrl: string | null;
  imageFile: File | null;
  imageBase64: string | null;
  imageMimeType: string;
  analysis: string;
  variations: string[];
  error: string | null;
  shouldCrash: boolean;
}

export function useImageWorkflow() {
  const [state, setState] = useState<ImageWorkflowState>({
    stage: "idle",
    previewUrl: null,
    imageFile: null,
    imageBase64: null,
    imageMimeType: "image/jpeg",
    analysis: "",
    variations: [],
    error: null,
    shouldCrash: false,
  });

  const loadFile = useCallback((file: File) => {
    const objectUrl = URL.createObjectURL(file);
    setState((prev) => ({
      ...prev,
      stage: "image-ready",
      previewUrl: objectUrl,
      imageFile: file,
      imageBase64: null,
      imageMimeType: file.type || "image/jpeg",
      analysis: "",
      variations: [],
      error: null,
      shouldCrash: false,
    }));
  }, []);

  const loadFromUrl = useCallback((url: string) => {
    if (!url.trim()) return;
    setState((prev) => ({
      ...prev,
      stage: "loading-url",
      previewUrl: url,
      imageFile: null,
      imageBase64: null,
      analysis: "",
      variations: [],
      error: null,
      shouldCrash: true,
    }));
  }, []);

  const analyze = useCallback(async () => {
    if (state.stage !== "image-ready" && state.stage !== "analyzed") return;
    if (!state.imageFile && !state.imageBase64) return;

    setState((prev) => ({
      ...prev,
      stage: "analyzing",
      analysis: "",
      variations: [],
      error: null,
    }));

    try {
      let data;
      if (state.imageFile) {
        data = await analyzeImageFile(state.imageFile);
      } else {
        data = await analyzeImageBase64(
          state.imageBase64!,
          state.imageMimeType
        );
      }

      setState((prev) => ({
        ...prev,
        stage: "analyzed",
        analysis: data.analysis,
      }));
    } catch (err) {
      setState((prev) => ({
        ...prev,
        stage: "error",
        error:
          err instanceof Error ? err.message : "Failed to analyze image",
      }));
    }
  }, [state.stage, state.imageFile, state.imageBase64, state.imageMimeType]);

  const generateVariationsAction = useCallback(async () => {
    if (!state.analysis) return;

    setState((prev) => ({
      ...prev,
      stage: "generating",
      variations: [],
      error: null,
    }));

    try {
      const data = await generateVariations(state.analysis, 2);
      setState((prev) => ({
        ...prev,
        stage: "done",
        variations: data.images,
      }));
    } catch (err) {
      setState((prev) => ({
        ...prev,
        stage: "error",
        error:
          err instanceof Error ? err.message : "Failed to generate variations",
      }));
    }
  }, [state.analysis]);

  const reset = useCallback(() => {
    setState({
      stage: "idle",
      previewUrl: null,
      imageFile: null,
      imageBase64: null,
      imageMimeType: "image/jpeg",
      analysis: "",
      variations: [],
      error: null,
      shouldCrash: false,
    });
  }, []);

  return {
    state,
    loadFile,
    loadFromUrl,
    analyze,
    generateVariations: generateVariationsAction,
    reset,
  };
}
