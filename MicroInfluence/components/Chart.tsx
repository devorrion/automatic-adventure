'use client';

import React from 'react';

interface ChartProps {
  data: { label: string; value: number }[];
  title: string;
  color?: string;
}

export default function Chart({ data, title, color = 'indigo' }: ChartProps) {
  const maxValue = Math.max(...data.map(item => item.value), 0);
  const colorClasses = {
    indigo: 'bg-indigo-500',
    blue: 'bg-blue-500',
    green: 'bg-green-500',
    red: 'bg-red-500',
    yellow: 'bg-yellow-500',
  };

  return (
    <div className="bg-white shadow rounded-lg p-6">
      <h3 className="text-lg font-medium text-gray-900 mb-4">{title}</h3>
      <div className="space-y-4">
        {data.map((item, index) => (
          <div key={index} className="flex items-center">
            <div className="w-24 text-sm text-gray-500">{item.label}</div>
            <div className="flex-1 ml-2">
              <div className="h-6 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className={`h-full ${colorClasses[color as keyof typeof colorClasses]} rounded-full`}
                  style={{ width: `${maxValue > 0 ? (item.value / maxValue) * 100 : 0}%` }}
                ></div>
              </div>
            </div>
            <div className="w-12 text-right text-sm font-medium text-gray-900">
              {item.value}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}