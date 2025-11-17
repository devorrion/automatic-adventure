'use client';

import React from 'react';

interface AvatarProps {
  src?: string;
  alt?: string;
  initials?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export default function Avatar({ src, alt = '', initials, size = 'md', className = '' }: AvatarProps) {
  const sizeClasses = {
    sm: 'h-8 w-8',
    md: 'h-10 w-10',
    lg: 'h-12 w-12',
    xl: 'h-16 w-16',
  };

  if (src) {
    return (
      <img
        className={`${sizeClasses[size]} rounded-full object-cover ${className}`}
        src={src}
        alt={alt}
      />
    );
  }

  return (
    <div className={`${sizeClasses[size]} rounded-full bg-indigo-100 text-indigo-800 flex items-center justify-center font-medium ${className}`}>
      {initials ? initials.charAt(0).toUpperCase() : 'U'}
    </div>
  );
}