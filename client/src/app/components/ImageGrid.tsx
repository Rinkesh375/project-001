"use client";

interface ImageGridProps {
  images: string[];
  label?: string;
  mimeType?: string;
}

function downloadImage(base64: string, index: number, mimeType: string) {
  const ext = mimeType.split("/")[1] ?? "png";
  const a = document.createElement("a");
  a.href = `data:${mimeType};base64,${base64}`;
  a.download = `gemini-image-${index + 1}-${Date.now()}.${ext}`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

export default function ImageGrid({
  images,
  label = "Generated Image",
  mimeType = "image/png",
}: ImageGridProps) {
  if (images.length === 0) return null;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {images.map((b64, i) => (
        <div
          key={i}
          className="rounded-xl border border-gray-200 bg-white overflow-hidden shadow-sm"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`data:${mimeType};base64,${b64}`}
            alt={`${label} ${i + 1}`}
            className="w-full object-cover"
          />
          <div className="flex items-center justify-between px-3 py-2 bg-gray-50 border-t border-gray-100">
            <span className="text-xs text-gray-500">
              {label} {i + 1}
            </span>
            <button
              onClick={() => downloadImage(b64, i, mimeType)}
              className="text-xs font-medium text-indigo-600 hover:text-indigo-800 transition-colors"
            >
              Download
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
