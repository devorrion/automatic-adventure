'use client';

import React from 'react';

interface GridLayoutProps {
  children: React.ReactNode;
  cols?: number;
  gap?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export default function GridLayout({ 
  children, 
  cols = 3, 
  gap = 'md',
  className = ''
}: GridLayoutProps) {
  const gapClasses = {
    sm: 'gap-4',
    md: 'gap-6',
    lg: 'gap-8',
    xl: 'gap-12',
  };

  const colClasses = `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-${cols}`;

  return (
    <div className={`${colClasses} ${gapClasses[gap]} ${className}`}>
      {children}
    </div>
  );
}