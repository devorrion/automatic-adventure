'use client';

import Link from 'next/link';
import { useState } from 'react';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  return (
    <div className={`fixed inset-0 z-40 lg:hidden ${isOpen ? '' : 'hidden'}`}>
      <div 
        className="fixed inset-0 bg-black bg-opacity-25"
        onClick={onClose}
      />
      
      <div className="relative flex-1 flex flex-col max-w-xs w-full bg-white">
        <div className="flex-1 h-0 pt-5 pb-4 overflow-y-auto">
          <div className="flex-shrink-0 flex items-center px-4">
            <span className="text-2xl font-bold text-indigo-600">InfluenceHub</span>
          </div>
          <nav className="mt-5 px-2 space-y-1">
            <Link
              href="/"
              className="bg-gray-100 text-gray-900 group flex items-center px-2 py-2 text-base font-medium rounded-md"
              onClick={onClose}
            >
              Home
            </Link>
            <Link
              href="/search"
              className="text-gray-600 hover:bg-gray-50 hover:text-gray-900 group flex items-center px-2 py-2 text-base font-medium rounded-md"
              onClick={onClose}
            >
              Browse Influencers
            </Link>
            <Link
              href="/campaigns/create"
              className="text-gray-600 hover:bg-gray-50 hover:text-gray-900 group flex items-center px-2 py-2 text-base font-medium rounded-md"
              onClick={onClose}
            >
              Create Campaign
            </Link>
            <Link
              href="/dashboard"
              className="text-gray-600 hover:bg-gray-50 hover:text-gray-900 group flex items-center px-2 py-2 text-base font-medium rounded-md"
              onClick={onClose}
            >
              Dashboard
            </Link>
          </nav>
        </div>
        <div className="flex-shrink-0 flex border-t border-gray-200 p-4">
          <div className="flex items-center">
            <div>
              <div className="text-base font-medium text-gray-800">User Name</div>
              <div className="text-sm font-medium text-gray-500">user@example.com</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}