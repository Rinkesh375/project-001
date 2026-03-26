"use client";

import { useRef, useState } from "react";
import { useImageWorkflow } from "@/app/hooks/useImageWorkflow";
import LoadingSpinner from "./LoadingSpinner";
import ImageGrid from "./ImageGrid";
import ErrorBanner from "./ErrorBanner";

export default function ImageWorkflow() {
  const { state, loadFile, loadFromUrl, analyze, generateVariations, reset } =
    useImageWorkflow();

  if (state.shouldCrash) {
    throw new Error(
      "Cannot read properties of null (reading 'imageBase64')"
    );
  }

  const [urlInput, setUrlInput] = useState("");
  const [dragging, setDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const isLoadingUrl = state.stage === "loading-url";
  const isAnalyzing = state.stage === "analyzing";
  const isGenerating = state.stage === "generating";
  const isBusy = isLoadingUrl || isAnalyzing || isGenerating;

  const hasImage =
    state.stage === "image-ready" ||
    state.stage === "analyzing" ||
    state.stage === "analyzed" ||
    state.stage === "generating" ||
    state.stage === "done";

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) loadFile(file);
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith("image/")) loadFile(file);
  }

  function handleUrlLoad() {
    if (urlInput.trim()) loadFromUrl(urlInput.trim());
  }

  return (
    <section className="rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden">
      {/* Header */}
      <div className="bg-rose-600 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-white">Image Workflow</h2>
            <p className="text-rose-200 text-sm mt-0.5">
              Upload an image → AI analyzes it → generates variations
            </p>
          </div>
          <span className="rounded-full bg-rose-500 px-3 py-1 text-xs font-medium text-white">
            Step 2
          </span>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Upload area */}
        <div className="space-y-3">
          {/* Drop zone */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-8 text-center transition-colors ${
              dragging
                ? "border-rose-400 bg-rose-50"
                : "border-gray-300 bg-gray-50 hover:border-rose-400 hover:bg-rose-50"
            }`}
          >
            <svg
              className="mb-2 h-8 w-8 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            <p className="text-sm font-medium text-gray-600">
              Drop an image here or{" "}
              <span className="text-rose-600">click to browse</span>
            </p>
            <p className="text-xs text-gray-400 mt-1">PNG, JPG, WEBP up to 10 MB</p>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFileChange}
            />
          </div>

          {/* URL input */}
          <div className="flex gap-2">
            <input
              type="url"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleUrlLoad()}
              placeholder="Or paste an image URL…"
              disabled={isBusy}
              className="flex-1 rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent disabled:bg-gray-50 disabled:text-gray-400 transition"
            />
            <button
              onClick={handleUrlLoad}
              disabled={isBusy || !urlInput.trim()}
              className="rounded-lg bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isLoadingUrl ? <LoadingSpinner size="sm" /> : "Load"}
            </button>
          </div>
        </div>

        {/* Error */}
        {state.stage === "error" && state.error && (
          <ErrorBanner message={state.error} onDismiss={reset} />
        )}

        {/* Preview + controls */}
        {hasImage && state.previewUrl && (
          <div className="flex gap-4 items-start flex-wrap sm:flex-nowrap">
            {/* Preview */}
            <div className="shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={state.previewUrl}
                alt="Uploaded preview"
                className="h-36 w-36 rounded-xl object-cover border border-gray-200 shadow-sm"
              />
            </div>

            {/* Actions */}
            <div className="flex-1 space-y-3 min-w-0">
              <p className="text-sm font-medium text-gray-700">
                {state.imageFile
                  ? state.imageFile.name
                  : "Image loaded from URL"}
              </p>

              <div className="flex gap-2 flex-wrap">
                <button
                  onClick={analyze}
                  disabled={isBusy}
                  className="inline-flex items-center gap-2 rounded-lg bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {isAnalyzing ? (
                    <>
                      <LoadingSpinner size="sm" />
                      Analyzing…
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
                          d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                        />
                      </svg>
                      Analyze Image
                    </>
                  )}
                </button>

                <button
                  onClick={reset}
                  disabled={isBusy}
                  className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 disabled:opacity-40 transition-colors"
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Analysis result */}
        {(state.stage === "analyzed" ||
          state.stage === "generating" ||
          state.stage === "done") && (
          <div className="rounded-lg border border-rose-100 bg-rose-50 p-4 space-y-3">
            <h3 className="text-sm font-semibold text-rose-800">
              Image Analysis
            </h3>
            <p className="text-sm text-rose-900 leading-relaxed whitespace-pre-wrap">
              {state.analysis}
            </p>

            {state.stage === "analyzed" && (
              <button
                onClick={generateVariations}
                className="inline-flex items-center gap-2 rounded-lg bg-purple-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-purple-700 transition-colors"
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
                    d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                  />
                </svg>
                Generate Variations
              </button>
            )}
          </div>
        )}

        {/* Generating state */}
        {isGenerating && (
          <div className="flex items-center gap-3 rounded-lg border border-purple-200 bg-purple-50 px-4 py-3 text-purple-700">
            <LoadingSpinner size="md" />
            <div>
              <p className="text-sm font-medium">Generating variations…</p>
              <p className="text-xs text-purple-600 mt-0.5">
                This may take 15–30 seconds
              </p>
            </div>
          </div>
        )}

        {/* Variations output */}
        {state.stage === "done" && state.variations.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-gray-700">
                Generated Variations
              </h3>
              <button
                onClick={generateVariations}
                className="text-xs text-purple-600 hover:text-purple-800 font-medium transition-colors"
              >
                Regenerate
              </button>
            </div>
            <ImageGrid images={state.variations} label="Variation" />
          </div>
        )}
      </div>
    </section>
  );
}
