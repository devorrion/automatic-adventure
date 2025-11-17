'use client';

import React from 'react';

export default function UserProfile() {
  return (
    <div className="flex items-center space-x-3">
      <div className="h-8 w-8 rounded-full bg-indigo-500 flex items-center justify-center text-white font-medium">
        U
      </div>
      <div className="hidden md:block">
        <div className="text-sm font-medium text-gray-900">User Name</div>
        <div className="text-xs text-gray-500">Brand</div>
      </div>
    </div>
  );
}