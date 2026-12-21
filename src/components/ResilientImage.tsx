import React, { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackLabel,
}) => {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EFE6FA] via-[#F3E6F8] to-[#E2D0F5] text-[#7C52B0] p-6 text-center select-none ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          width="34"
          height="34"
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="mb-3 opacity-65"
          aria-hidden="true"
        >
          <path
            d="M18 4C18 4 10 10.5 10 19.5C10 24.1944 13.5817 28 18 28C22.4183 28 26 24.1944 26 19.5C26 10.5 18 4 18 4Z"
            stroke="currentColor"
            strokeWidth="1.25"
          />
          <path d="M18 11V32" stroke="currentColor" strokeWidth="1.25" />
        </svg>
        <span className="font-serif text-base italic text-[#472B66]/80 line-clamp-2 max-w-[200px]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
