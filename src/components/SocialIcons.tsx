import React from 'react';

interface IconProps {
  className?: string;
}

export const InstagramIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
    <circle cx="12" cy="12" r="4.2" />
    <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
  </svg>
);

export const TikTokIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M14.5 3v11.2a4.3 4.3 0 1 1-3.4-4.2" />
    <path d="M14.5 3c.7 2.8 2.6 4.7 5.5 5" />
  </svg>
);

export const TelegramIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M21.2 4.4 2.8 11.5c-.9.3-.9 1.6.1 1.9l4.7 1.5 1.8 5.2c.2.7 1.1.8 1.6.3l2.6-2.7 4.7 3.4c.7.5 1.7.1 1.9-.7l2.5-14.6c.2-.9-.7-1.7-1.5-1.4Z" />
    <path d="M7.6 14.9 18.8 6.8" />
  </svg>
);
