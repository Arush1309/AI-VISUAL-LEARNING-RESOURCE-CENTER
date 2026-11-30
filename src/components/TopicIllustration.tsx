import React, { useState } from 'react';
import { TopicCategory } from '../types/learning';

interface TopicIllustrationProps {
  imageUrl?: string;
  title: string;
  category: TopicCategory;
  className?: string;
}

export const TopicIllustration: React.FC<TopicIllustrationProps> = ({
  imageUrl,
  title,
  category,
  className = '',
}) => {
  const [imgError, setImgError] = useState(false);

  if (imageUrl && !imgError) {
    return (
      <div
        className={`relative overflow-hidden bg-[#DCE8E4]/40 border border-[#182D3B]/10 ${className}`}
      >
        <img
          src={imageUrl}
          alt={`Educational visual for ${title}`}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  // Bespoke editorial geometric fallback SVG matched to VISUAL LEARN palette
  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br from-[#DCE8E4]/70 via-[#F7F6F0] to-[#D8A66A]/20 border border-[#182D3B]/10 flex items-center justify-center p-4 ${className}`}
      aria-label={`Conceptual geometric illustration for ${title}`}
    >
      <svg
        viewBox="0 0 320 200"
        className="w-full h-full max-h-48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect x="16" y="16" width="288" height="168" rx="12" stroke="#182D3B" strokeOpacity="0.14" strokeDasharray="4 4" />
        {/* Category-resonant geometric motif */}
        <circle cx="96" cy="100" r="42" stroke="#73968A" strokeWidth="2" fill="#DCE8E4" fillOpacity="0.5" />
        <circle cx="160" cy="100" r="56" stroke="#182D3B" strokeWidth="1.75" strokeDasharray="5 3" />
        <circle cx="224" cy="100" r="42" stroke="#D8A66A" strokeWidth="2" fill="#D8A66A" fillOpacity="0.18" />
        <path d="M96 100 L160 62 L224 100 L160 138 Z" stroke="#182D3B" strokeWidth="1.75" fill="#F7F6F0" fillOpacity="0.7" />
        <circle cx="96" cy="100" r="6" fill="#182D3B" />
        <circle cx="160" cy="62" r="5" fill="#73968A" />
        <circle cx="224" cy="100" r="6" fill="#D8A66A" />
        <circle cx="160" cy="138" r="5" fill="#182D3B" />
      </svg>
      <span className="sr-only">{category}: {title}</span>
    </div>
  );
};
