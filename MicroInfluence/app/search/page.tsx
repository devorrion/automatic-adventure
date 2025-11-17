'use client'

import { useState } from 'react'
import InfluencerCard from '@/components/InfluencerCard'

export default function SearchPage() {
  const [filters, setFilters] = useState({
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

  const [sortBy, setSortBy] = useState('relevance')
  const [isFilterOpen, setIsFilterOpen] = useState(false)

  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFilters(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSortBy(e.target.value)
  }

  // Mock data for influencers
  const influencers = [
    {
      id: 1,
      name: 'Alex Morgan',
      handle: '@alexmorgan',
      followers: '12.5K',
      engagement: '3.2%',
      price: '$250',
      platforms: ['Instagram', 'TikTok'],
      niches: ['Fashion', 'Beauty'],
      country: 'United States',
      verified: true
    },
    {
      id: 2,
      name: 'Taylor Swift',
      handle: '@taylorswift',
      followers: '8.7K',
      engagement: '4.1%',
      price: '$180',
      platforms: ['Instagram'],
      niches: ['Music', 'Lifestyle'],
      country: 'Canada',
      verified: true
    },
    {
      id: 3,
      name: 'Chris Evans',
      handle: '@chrisevans',
      followers: '15.2K',
      engagement: '2.8%',
      price: '$320',
      platforms: ['YouTube', 'TikTok'],
      niches: ['Fitness', 'Tech'],
      country: 'United Kingdom',
      verified: false
    },
    {
      id: 4,
      name: 'Emma Watson',
      handle: '@emmawatson',
      followers: '22.1K',
      engagement: '3.7%',
      price: '$450',
      platforms: ['Instagram', 'YouTube'],
      niches: ['Beauty', 'Lifestyle'],
      country: 'Australia',
      verified: true
    },
    {
      id: 5,
      name: 'John Doe',
      handle: '@johndoe',
      followers: '5.3K',
      engagement: '5.2%',
      price: '$120',
      platforms: ['TikTok'],
      niches: ['Gaming', 'Tech'],
      country: 'Germany',
      verified: false
    },
    {
      id: 6,
      name: 'Jane Smith',
      handle: '@janesmith',
      followers: '31.7K',
      engagement: '2.1%',
      price: '$580',
      platforms: ['Instagram', 'YouTube'],
      niches: ['Fashion', 'Travel'],
      country: 'France',
      verified: true
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Find Influencers</h1>
              <p className="mt-1 text-sm text-gray-500">Discover the perfect creators for your brand</p>
            </div>
            <div className="mt-4 flex md:mt-0">
              <button
                type="button"
                className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 md:hidden"
                onClick={() => setIsFilterOpen(!isFilterOpen)}
              >
                <svg className="-ml-1 mr-2 h-5 w-5 text-gray-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M3 3a1 1 0 011-1h12a1 1 0 011 1v3a1 1 0 01-.293.707L12 11.414V15a1 1 0 01-.293.707l-2 2A1 1 0 018 17v-5.586L3.293 6.707A1 1 0 013 6V3z" clipRule="evenodd" />
                </svg>
                Filters
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar - Desktop */}
          <div className="hidden lg:block w-full lg:w-1/4">
            <div className="bg-white rounded-2xl shadow-soft p-6 sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">Filters</h2>
                <button className="text-sm text-indigo-600 hover:text-indigo-500">Clear all</button>
              </div>
              
              <div className="space-y-6">
                {/* Platform Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Platform</label>
                  <select
                    name="platform"
                    value={filters.platform}
                    onChange={handleFilterChange}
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
                    onChange={handleFilterChange}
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
                      onChange={handleFilterChange}
                      className="w-full rounded-xl border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    />
                    <input
                      type="text"
                      name="maxFollowers"
                      placeholder="Max"
                      value={filters.maxFollowers}
                      onChange={handleFilterChange}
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
                      onChange={handleFilterChange}
                      className="w-full rounded-xl border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    />
                    <input
                      type="text"
                      name="maxEngagement"
                      placeholder="Max"
                      value={filters.maxEngagement}
                      onChange={handleFilterChange}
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
                      onChange={handleFilterChange}
                      className="w-full rounded-xl border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    />
                    <input
                      type="text"
                      name="maxPrice"
                      placeholder="Max"
                      value={filters.maxPrice}
                      onChange={handleFilterChange}
                      className="w-full rounded-xl border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    />
                  </div>
                </div>

                <button
                  className="w-full rounded-xl bg-indigo-600 text-white py-2 font-semibold hover:bg-indigo-500"
                >
                  Apply Filters
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Filter Panel */}
          {isFilterOpen && (
            <div className="lg:hidden fixed inset-0 z-50 overflow-y-auto">
              <div className="fixed inset-0 bg-black bg-opacity-25" onClick={() => setIsFilterOpen(false)}></div>
              <div className="relative bg-white rounded-t-2xl mx-4 mt-24 mb-4 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-gray-900">Filters</h2>
                  <button 
                    className="text-gray-400 hover:text-gray-500"
                    onClick={() => setIsFilterOpen(false)}
                  >
                    <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                
                <div className="space-y-6 max-h-[60vh] overflow-y-auto">
                  {/* Platform Filter */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Platform</label>
                    <select
                      name="platform"
                      value={filters.platform}
                      onChange={handleFilterChange}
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
                      onChange={handleFilterChange}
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
                        onChange={handleFilterChange}
                        className="w-full rounded-xl border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      />
                      <input
                        type="text"
                        name="maxFollowers"
                        placeholder="Max"
                        value={filters.maxFollowers}
                        onChange={handleFilterChange}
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
                        onChange={handleFilterChange}
                        className="w-full rounded-xl border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      />
                      <input
                        type="text"
                        name="maxEngagement"
                        placeholder="Max"
                        value={filters.maxEngagement}
                        onChange={handleFilterChange}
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
                        onChange={handleFilterChange}
                        className="w-full rounded-xl border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      />
                      <input
                        type="text"
                        name="maxPrice"
                        placeholder="Max"
                        value={filters.maxPrice}
                        onChange={handleFilterChange}
                        className="w-full rounded-xl border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      />
                    </div>
                  </div>
                </div>
                
                <div className="mt-8 flex space-x-3">
                  <button
                    className="flex-1 rounded-xl bg-white border border-gray-300 text-gray-700 py-3 font-semibold hover:bg-gray-50"
                    onClick={() => setIsFilterOpen(false)}
                  >
                    Cancel
                  </button>
                  <button
                    className="flex-1 rounded-xl bg-indigo-600 text-white py-3 font-semibold hover:bg-indigo-500"
                    onClick={() => setIsFilterOpen(false)}
                  >
                    Apply
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Results Section */}
          <div className="w-full lg:w-3/4">
            {/* Sort Options and Results Count */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
              <p className="text-gray-600 mb-4 md:mb-0">Showing {influencers.length} influencers</p>
              <div className="flex items-center">
                <label className="mr-2 text-gray-700 hidden sm:block">Sort by:</label>
                <select
                  value={sortBy}
                  onChange={handleSortChange}
                  className="rounded-xl border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                >
                  <option value="relevance">Relevance</option>
                  <option value="engagement">Engagement</option>
                  <option value="price">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="newest">Newest</option>
                </select>
              </div>
            </div>

            {/* Influencer Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {influencers.map((influencer) => (
                <InfluencerCard
                  key={influencer.id}
                  name={influencer.name}
                  handle={influencer.handle}
                  followers={influencer.followers}
                  engagement={influencer.engagement}
                  price={influencer.price}
                  onProfileView={() => console.log(`Viewing profile for ${influencer.name}`)}
                />
              ))}
            </div>

            {/* Pagination */}
            <div className="mt-8 flex justify-center">
              <nav className="flex space-x-2">
                <button className="px-4 py-2 rounded-xl bg-indigo-600 text-white">1</button>
                <button className="px-4 py-2 rounded-xl bg-white text-gray-700 hover:bg-gray-50">2</button>
                <button className="px-4 py-2 rounded-xl bg-white text-gray-700 hover:bg-gray-50">3</button>
                <button className="px-4 py-2 rounded-xl bg-white text-gray-700 hover:bg-gray-50">Next →</button>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}