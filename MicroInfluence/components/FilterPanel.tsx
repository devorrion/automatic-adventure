'use client'

import { useState } from 'react'

interface FilterOptions {
  platform: string
  niche: string
  minFollowers: string
  maxFollowers: string
  minEngagement: string
  maxEngagement: string
  country: string
  language: string
  minPrice: string
  maxPrice: string
}

interface FilterPanelProps {
  onApply: (filters: FilterOptions) => void
  onClear: () => void
}

export default function FilterPanel({
  onApply,
  onClear
}: FilterPanelProps) {
  const [filters, setFilters] = useState<FilterOptions>({
    platform: '',
    niche: '',
    minFollowers: '',
    maxFollowers: '',
    minEngagement: '',
    maxEngagement: '',
    country: '',
    language: '',
    minPrice: '',
    maxPrice: ''
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFilters(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleApply = () => {
    onApply(filters)
  }

  const handleClear = () => {
    setFilters({
      platform: '',
      niche: '',
      minFollowers: '',
      maxFollowers: '',
      minEngagement: '',
      maxEngagement: '',
      country: '',
      language: '',
      minPrice: '',
      maxPrice: ''
    })
    onClear()
  }

  return (
    <div className="bg-white rounded-2xl shadow-soft p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900">Filters</h2>
        <button 
          onClick={handleClear}
          className="text-sm text-indigo-600 hover:text-indigo-500"
        >
          Clear all
        </button>
      </div>
      
      <div className="space-y-6">
        {/* Platform Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Platform</label>
          <select
            name="platform"
            value={filters.platform}
            onChange={handleChange}
            className="w-full rounded-xl border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          >
            <option value="">All Platforms</option>
            <option value="instagram">Instagram</option>
            <option value="tiktok">TikTok</option>
            <option value="youtube">YouTube</option>
            <option value="twitter">Twitter</option>
          </select>
        </div>

        {/* Niche Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Niche</label>
          <select
            name="niche"
            value={filters.niche}
            onChange={handleChange}
            className="w-full rounded-xl border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          >
            <option value="">All Niches</option>
            <option value="fashion">Fashion</option>
            <option value="beauty">Beauty</option>
            <option value="tech">Tech</option>
            <option value="food">Food</option>
            <option value="travel">Travel</option>
            <option value="fitness">Fitness</option>
            <option value="gaming">Gaming</option>
            <option value="music">Music</option>
          </select>
        </div>

        {/* Follower Range */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Follower Range</label>
          <div className="flex gap-2">
            <input
              type="text"
              name="minFollowers"
              placeholder="Min"
              value={filters.minFollowers}
              onChange={handleChange}
              className="w-full rounded-xl border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
            <input
              type="text"
              name="maxFollowers"
              placeholder="Max"
              value={filters.maxFollowers}
              onChange={handleChange}
              className="w-full rounded-xl border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
        </div>

        {/* Engagement Rate */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Engagement Rate (%)</label>
          <div className="flex gap-2">
            <input
              type="text"
              name="minEngagement"
              placeholder="Min"
              value={filters.minEngagement}
              onChange={handleChange}
              className="w-full rounded-xl border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
            <input
              type="text"
              name="maxEngagement"
              placeholder="Max"
              value={filters.maxEngagement}
              onChange={handleChange}
              className="w-full rounded-xl border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
        </div>

        {/* Price Range */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Price Range ($)</label>
          <div className="flex gap-2">
            <input
              type="text"
              name="minPrice"
              placeholder="Min"
              value={filters.minPrice}
              onChange={handleChange}
              className="w-full rounded-xl border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
            <input
              type="text"
              name="maxPrice"
              placeholder="Max"
              value={filters.maxPrice}
              onChange={handleChange}
              className="w-full rounded-xl border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
        </div>

        <button
          onClick={handleApply}
          className="w-full rounded-xl bg-indigo-600 text-white py-2 font-semibold hover:bg-indigo-500 transition-colors"
        >
          Apply Filters
        </button>
      </div>
    </div>
  )
}'use client'

import { useState } from 'react'

interface FilterOptions {
  platform: string
  niche: string
  minFollowers: string
  maxFollowers: string
  minEngagement: string
  maxEngagement: string
  country: string
  language: string
  minPrice: string
  maxPrice: string
}

interface FilterPanelProps {
  onApply: (filters: FilterOptions) => void
  onClear: () => void
}

export default function FilterPanel({
  onApply,
  onClear
}: FilterPanelProps) {
  const [filters, setFilters] = useState<FilterOptions>({
    platform: '',
    niche: '',
    minFollowers: '',
    maxFollowers: '',
    minEngagement: '',
    maxEngagement: '',
    country: '',
    language: '',
    minPrice: '',
    maxPrice: ''
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFilters(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleApply = () => {
    onApply(filters)
  }

  const handleClear = () => {
    setFilters({
      platform: '',
      niche: '',
      minFollowers: '',
      maxFollowers: '',
      minEngagement: '',
      maxEngagement: '',
      country: '',
      language: '',
      minPrice: '',
      maxPrice: ''
    })
    onClear()
  }

  return (
    <div className="bg-white rounded-2xl shadow-soft p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900">Filters</h2>
        <button 
          onClick={handleClear}
          className="text-sm text-indigo-600 hover:text-indigo-500"
        >
          Clear all
        </button>
      </div>
      
      <div className="space-y-6">
        {/* Platform Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Platform</label>
          <select
            name="platform"
            value={filters.platform}
            onChange={handleChange}
            className="w-full rounded-xl border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          >
            <option value="">All Platforms</option>
            <option value="instagram">Instagram</option>
            <option value="tiktok">TikTok</option>
            <option value="youtube">YouTube</option>
            <option value="twitter">Twitter</option>
          </select>
        </div>

        {/* Niche Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Niche</label>
          <select
            name="niche"
            value={filters.niche}
            onChange={handleChange}
            className="w-full rounded-xl border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          >
            <option value="">All Niches</option>
            <option value="fashion">Fashion</option>
            <option value="beauty">Beauty</option>
            <option value="tech">Tech</option>
            <option value="food">Food</option>
            <option value="travel">Travel</option>
            <option value="fitness">Fitness</option>
            <option value="gaming">Gaming</option>
            <option value="music">Music</option>
          </select>
        </div>

        {/* Follower Range */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Follower Range</label>
          <div className="flex gap-2">
            <input
              type="text"
              name="minFollowers"
              placeholder="Min"
              value={filters.minFollowers}
              onChange={handleChange}
              className="w-full rounded-xl border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
            <input
              type="text"
              name="maxFollowers"
              placeholder="Max"
              value={filters.maxFollowers}
              onChange={handleChange}
              className="w-full rounded-xl border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
        </div>

        {/* Engagement Rate */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Engagement Rate (%)</label>
          <div className="flex gap-2">
            <input
              type="text"
              name="minEngagement"
              placeholder="Min"
              value={filters.minEngagement}
              onChange={handleChange}
              className="w-full rounded-xl border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
            <input
              type="text"
              name="maxEngagement"
              placeholder="Max"
              value={filters.maxEngagement}
              onChange={handleChange}
              className="w-full rounded-xl border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
        </div>

        {/* Price Range */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Price Range ($)</label>
          <div className="flex gap-2">
            <input
              type="text"
              name="minPrice"
              placeholder="Min"
              value={filters.minPrice}
              onChange={handleChange}
              className="w-full rounded-xl border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
            <input
              type="text"
              name="maxPrice"
              placeholder="Max"
              value={filters.maxPrice}
              onChange={handleChange}
              className="w-full rounded-xl border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
        </div>

        <button
          onClick={handleApply}
          className="w-full rounded-xl bg-indigo-600 text-white py-2 font-semibold hover:bg-indigo-500 transition-colors"
        >
          Apply Filters
        </button>
      </div>
    </div>
  )
}