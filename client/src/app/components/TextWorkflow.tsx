"use client";

import { useTextWorkflow } from "@/app/hooks/useTextWorkflow";
import LoadingSpinner from "./LoadingSpinner";
import ImageGrid from "./ImageGrid";
import ErrorBanner from "./ErrorBanner";

export default function TextWorkflow() {
  const { state, setInputPrompt, enhance, generate, reset } = useTextWorkflow();

  if (state.shouldCrash) {
    throw new Error(
      "Cannot read properties of undefined (reading 'enhancedPrompt')"
    );
  }

  const isEnhancing = state.stage === "enhancing";
  const isGenerating = state.stage === "generating";
  const isBusy = isEnhancing || isGenerating;

  return (
    <section className="rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden">
      {/* Header */}
      <div className="bg-indigo-600 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-white">Text Workflow</h2>
            <p className="text-indigo-200 text-sm mt-0.5">
              Describe an image idea → AI enhances it → generates images
            </p>
          </div>
          <span className="rounded-full bg-indigo-500 px-3 py-1 text-xs font-medium text-white">
            Step 1
          </span>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Input */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Your image idea
          </label>
          <textarea
            value={state.inputPrompt}
            onChange={(e) => setInputPrompt(e.target.value)}
            disabled={isBusy}
            rows={4}
            placeholder="e.g. a futuristic city at sunset with flying cars…"
            className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm text-gray-800 placeholder-gray-400 resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent disabled:bg-gray-50 disabled:text-gray-400 transition"
          />
        </div>

        {/* Enhance button */}
        <div className="flex gap-3 items-center">
          <button
            onClick={enhance}
            disabled={isBusy || !state.inputPrompt.trim()}
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isEnhancing ? (
              <>
                <LoadingSpinner size="sm" />
                Enhancing…
              </>
            ) : (
              <>
                <svg
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
                Enhance Prompt
              </>
            )}
          </button>

          {state.stage !== "idle" && (
            <button
              onClick={reset}
              disabled={isBusy}
              className="text-sm text-gray-500 hover:text-gray-700 transition-colors disabled:opacity-40"
            >
              Start over
            </button>
          )}
        </div>

        {/* Error */}
        {state.stage === "error" && state.error && (
          <ErrorBanner message={state.error} onDismiss={reset} />
        )}

        {/* Enhanced prompt card */}
        {(state.stage === "enhanced" ||
          state.stage === "generating" ||
          state.stage === "done") && (
          <div className="rounded-lg border border-indigo-100 bg-indigo-50 p-4 space-y-3">
            <h3 className="text-sm font-semibold text-indigo-800">
              Enhanced Prompt
            </h3>
            <p className="text-sm text-indigo-900 leading-relaxed whitespace-pre-wrap">
              {state.enhancedPrompt}
            </p>

            {state.stage === "enhanced" && (
              <button
                onClick={generate}
                disabled={isGenerating}
                className="inline-flex items-center gap-2 rounded-lg bg-green-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <svg
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
                Generate Images
              </button>
            )}
          </div>
        )}

        {/* Generating state */}
        {isGenerating && (
          <div className="flex items-center gap-3 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-green-700">
            <LoadingSpinner size="md" />
            <div>
              <p className="text-sm font-medium">Generating images…</p>
              <p className="text-xs text-green-600 mt-0.5">
                This may take 15–30 seconds
              </p>
            </div>
          </div>
        )}

        {/* Generated images */}
        {state.stage === "done" && state.images.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-gray-700">
                Generated Images
              </h3>
              <button
                onClick={generate}
                className="text-xs text-indigo-600 hover:text-indigo-800 font-medium transition-colors"
              >
                Regenerate
              </button>
            </div>
            <ImageGrid images={state.images} label="Generated" />
          </div>
        )}
      </div>
    </section>
  );
}
