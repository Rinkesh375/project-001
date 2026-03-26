"use client";

interface LoadingSpinnerProps {
  message?: string;
  size?: "sm" | "md" | "lg";
}

export default function LoadingSpinner({
  message,
  size = "md",
}: LoadingSpinnerProps) {
  const ring: Record<string, string> = {
    sm: "h-4 w-4 border-2",
    md: "h-7 w-7 border-[3px]",
    lg: "h-10 w-10 border-4",
  };

  return (
    <div className="flex items-center gap-3">
      <div
        className={`animate-spin rounded-full border-current border-t-transparent ${ring[size]}`}
      />
      {message && (
        <span className="text-sm font-medium text-current">{message}</span>
      )}
    </div>
  );
}
