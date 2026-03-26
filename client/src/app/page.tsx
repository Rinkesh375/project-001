import TextWorkflow from "@/app/components/TextWorkflow";
import ImageWorkflow from "@/app/components/ImageWorkflow";

export default function Home() {
  return (
    <div className="flex flex-col flex-1">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white px-6 py-4 shadow-sm">
        <div className="mx-auto max-w-6xl flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600">
              <svg
                className="h-4 w-4 text-white"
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
            </div>
            <div>
              <h1 className="text-base font-semibold text-gray-900">
                Gemini AI Prototype
              </h1>
              <p className="text-xs text-gray-500">
                Powered by Gemini 2.0 Flash &amp; Imagen 3
              </p>
            </div>
          </div>
          <span className="hidden sm:block rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
            Ready
          </span>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 px-4 py-8 sm:px-6">
        <div className="mx-auto max-w-6xl space-y-6">



          {/* Two-column layout on wider screens */}
          <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
            <TextWorkflow />
            <ImageWorkflow />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white px-6 py-3 text-center text-xs text-gray-400">
        Gemini AI Prototype — Text &amp; Image Workflows
      </footer>
    </div>
  );
}
