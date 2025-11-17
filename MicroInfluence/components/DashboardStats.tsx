'use client';

import React from 'react';

interface StatCardProps {
  title: string;
  value: string | number;
  change?: number;
  icon?: React.ReactNode;
  color?: string;
}

export default function StatCard({ title, value, change, icon, color = 'indigo' }: StatCardProps) {
  const colorClasses = {
    indigo: 'bg-indigo-100 text-indigo-600',
    green: 'bg-green-100 text-green-600',
    blue: 'bg-blue-100 text-blue-600',
    yellow: 'bg-yellow-100 text-yellow-600',
    red: 'bg-red-100 text-red-600',
  };

  const changeColor = change && change >= 0 ? 'text-green-600' : 'text-red-600';

  return (
    <div className="bg-white overflow-hidden shadow rounded-lg">
      <div className="px-4 py-5 sm:p-6">
        <div className="flex items-center">
          {icon && (
            <div className={`p-3 rounded-full ${colorClasses[color as keyof typeof colorClasses]}`}>
              {icon}
            </div>
          )}
          <div className={icon ? 'ml-4' : ''}>
            <dt className="text-sm font-medium text-gray-500 truncate">{title}</dt>
            <dd className="mt-1 text-3xl font-semibold text-gray-900">{value}</dd>
          </div>
        </div>
        {change !== undefined && (
          <div className="mt-2 flex items-center text-sm">
            <span className={changeColor}>
              {change >= 0 ? (
                <svg className="h-5 w-5 inline" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                </svg>
              ) : (
                <svg className="h-5 w-5 inline" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              )}
              {Math.abs(change)}%
            </span>
            <span className="text-gray-500 ml-1">from last month</span>
          </div>
        )}
      </div>
    </div>
  );
}