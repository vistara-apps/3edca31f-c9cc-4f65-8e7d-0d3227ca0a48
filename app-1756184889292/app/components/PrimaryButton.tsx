
"use client";

interface PrimaryButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "default" | "loading";
  disabled?: boolean;
  className?: string;
}

export function PrimaryButton({ 
  children, 
  onClick, 
  variant = "default", 
  disabled = false,
  className = ""
}: PrimaryButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled || variant === "loading"}
      className={`btn-primary w-full ${className} ${
        disabled ? "opacity-50 cursor-not-allowed" : ""
      }`}
    >
      {variant === "loading" ? (
        <div className="flex items-center justify-center space-x-2">
          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          <span>Loading...</span>
        </div>
      ) : (
        children
      )}
    </button>
  );
}
