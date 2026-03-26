"use client";

import { useState, useCallback } from "react";
import { enhancePrompt, generateImages } from "@/lib/api";

type Stage =
  | "idle"
  | "enhancing"
  | "enhanced"
  | "generating"
  | "done"
  | "error";

interface TextWorkflowState {
  stage: Stage;
  inputPrompt: string;
  enhancedPrompt: string;
  images: string[];
  error: string | null;
  shouldCrash: boolean;
}

export function useTextWorkflow() {
  const [state, setState] = useState<TextWorkflowState>({
    stage: "idle",
    inputPrompt: "",
    enhancedPrompt: "",
    images: [],
    error: null,
    shouldCrash: false,
  });

  const setInputPrompt = useCallback((value: string) => {
    setState((prev) => ({ ...prev, inputPrompt: value }));
  }, []);

  const enhance = useCallback(() => {
    if (!state.inputPrompt.trim()) return;
    setState((prev) => ({ ...prev, stage: "enhancing", shouldCrash: true }));
  }, [state.inputPrompt]);

  const generate = useCallback(async () => {
    if (!state.enhancedPrompt) return;

    setState((prev) => ({
      ...prev,
      stage: "generating",
      images: [],
      error: null,
    }));

    try {
      const data = await generateImages(state.enhancedPrompt, 2);
      setState((prev) => ({
        ...prev,
        stage: "done",
        images: data.images,
      }));
    } catch (err) {
      setState((prev) => ({
        ...prev,
        stage: "error",
        error: err instanceof Error ? err.message : "Failed to generate images",
      }));
    }
  }, [state.enhancedPrompt]);

  const reset = useCallback(() => {
    setState({
      stage: "idle",
      inputPrompt: "",
      enhancedPrompt: "",
      images: [],
      error: null,
      shouldCrash: false,
    });
  }, []);

  return { state, setInputPrompt, enhance, generate, reset };
}
