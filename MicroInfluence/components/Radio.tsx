'use client';

import React from 'react';

interface RadioProps {
  label?: string;
  value: string;
  checked?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
}

export default function Radio({
  label,
  value,
  checked,
  onChange,
  className = ''
}: RadioProps) {
  return (
    <div className={`flex items-center ${className}`}>
      <input
        type="radio"
        value={value}
        checked={checked}
        onChange={onChange}
        className="h-4 w-4 text-indigo-600 border-gray-300 focus:ring-indigo-500"
      />
      {label && (
        <label className="ml-2 block text-sm text-gray-900">
          {label}
        </label>
      )}
    </div>
  );
}