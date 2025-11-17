import React from 'react';

interface InfluencerCardProps {
  name: string;
  handle: string;
  followers: string;
  engagement: string;
  price: string;
  onProfileView: () => void;
}

export default function InfluencerCard({
  name,
  handle,
  followers,
  engagement,
  price,
  onProfileView
}: InfluencerCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-soft overflow-hidden hover:shadow-md transition-shadow">
      <div className="h-32 bg-gradient-to-r from-blue-400 to-indigo-500"></div>
      <div className="p-6">
        <div className="flex items-center">
          <div className="w-16 h-16 rounded-full bg-gray-300 border-4 border-white -mt-8"></div>
          <div className="ml-4">
            <h3 className="font-bold text-gray-900">{name}</h3>
            <p className="text-sm text-gray-500">{handle}</p>
          </div>
        </div>
        <div className="mt-4 flex justify-between text-sm">
          <div>
            <p className="text-gray-500">Followers</p>
            <p className="font-semibold">{followers}</p>
          </div>
          <div>
            <p className="text-gray-500">Engagement</p>
            <p className="font-semibold">{engagement}</p>
          </div>
          <div>
            <p className="text-gray-500">Price</p>
            <p className="font-semibold">{price}</p>
          </div>
        </div>
        <button 
          onClick={onProfileView}
          className="mt-4 w-full rounded-xl bg-indigo-50 text-indigo-600 py-2 text-sm font-semibold hover:bg-indigo-100"
        >
          View Profile
        </button>
      </div>
    </div>
  );
}