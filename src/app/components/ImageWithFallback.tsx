import { useState } from "react";

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
}

export function ImageWithFallback({ src, alt, className = "" }: ImageWithFallbackProps) {
  const [error, setError] = useState(false);

  if (error) {
    return (
      <div className={`bg-gradient-to-br from-[#00FF9C]/10 to-[#00D4FF]/10 flex items-center justify-center ${className}`}>
        <div className="text-[#B0B0B0] text-center p-4">
          <div className="text-4xl mb-2">⚡</div>
          <div className="text-sm">{alt}</div>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setError(true)}
      loading="lazy"
    />
  );
}
