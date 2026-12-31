'use client';

import React from 'react';

interface WordmarkProps {
  className?: string;
}

/**
 * Official Lowkey brand logo supplied by the user.
 * Background matches #480612 identically for seamless placement on dark surfaces.
 */
export const LowkeyWordmark: React.FC<WordmarkProps> = ({ className = 'h-9 w-auto' }) => (
  <img
    src="/assets/aistudio/image_1caad772.png"
    alt="Lowkey"
    className={`block object-contain select-none ${className}`}
  />
);

export const DiamondStar: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M12 0L14.8 9.2L24 12L14.8 14.8L12 24L9.2 14.8L0 12L9.2 9.2L12 0Z" />
  </svg>
);

/**
 * Geometric diamond cluster motif from the "Our Philosophy" oxblood card.
 */
export const DiamondCluster: React.FC<{ className?: string }> = ({ className = 'w-12 h-24' }) => (
  <svg viewBox="0 0 48 96" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
    <path d="M36 2L38.4 9.6L46 12L38.4 14.4L36 22L33.6 14.4L26 12L33.6 9.6L36 2Z" />
    <path d="M12 26L14.4 33.6L22 36L14.4 38.4L12 46L9.6 38.4L2 36L9.6 33.6L12 26Z" />
    <path d="M36 26L38.4 33.6L46 36L38.4 38.4L36 46L33.6 38.4L26 36L33.6 33.6L36 26Z" />
    <path d="M12 50L14.4 57.6L22 60L14.4 62.4L12 70L9.6 62.4L2 60L9.6 57.6L12 50Z" />
    <path d="M36 50L38.4 57.6L46 60L38.4 62.4L36 70L33.6 62.4L26 60L33.6 57.6L36 50Z" />
    <path d="M36 74L38.4 81.6L46 84L38.4 86.4L36 94L33.6 86.4L26 84L33.6 81.6L36 74Z" />
  </svg>
);

export const JournalStars: React.FC<{ className?: string }> = ({ className = 'h-4' }) => (
  <div className={`flex items-center gap-2 ${className}`} aria-hidden="true">
    <DiamondStar className="w-2.5 h-2.5" />
    <DiamondStar className="w-4 h-4" />
    <DiamondStar className="w-2.5 h-2.5" />
  </div>
);
