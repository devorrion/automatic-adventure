'use client'

import { useState } from 'react'

export default function InfluencerProfile() {
  const [activeTab, setActiveTab] = useState('overview')
  const [message, setMessage] = useState('')

  // Mock influencer data
  const influencer = {
    name: 'Alex Morgan',
    handle: '@alexmorgan',
    verified: true,
    bio: 'Fashion & lifestyle creator | Travel enthusiast | Coffee lover ☕️ Creating content that inspires and connects people around the world.',
    followers: '12.5K',
    engagement: '3.2%',
    avgViews: '45.2K',
    responseRate: '98%',
    avgDelivery: '24h',
    platforms: [
      { name: 'Instagram', followers: '8.2K', engagement: '3.5%' },
      { name: 'TikTok', followers: '4.3K', engagement: '2.8%' }
    ],
    audience: {
      age: [
        { range: '18-24', percentage: 45 },
        { range: '25-34', percentage: 35 },
        { range: '35-44', percentage: 15 },
        { range: '45+', percentage: 5 }
      ],
      gender: { male: 30, female: 70 },
      countries: [
        { name: 'United States', percentage: 40 },
        { name: 'Canada', percentage: 25 },
        { name: 'United Kingdom', percentage: 15 },
        { name: 'Australia', percentage: 10 },
        { name: 'Other', percentage: 10 }
      ]
    },
    packages: [
      {
        id: 1,
        name: 'Basic',
        description: 'Single post on main feed',
        price: 250,
        deliveryTime: '3 days',
        revisions: 1,
        includes: ['1 Instagram post', 'Caption + hashtags', 'Stories mention']
      },
      {
        id: 2,
        name: 'Standard',
        description: 'Single post + story mention',
        price: 350,
        deliveryTime: '5 days',
        revisions: 2,
        includes: ['1 Instagram post', 'Caption + hashtags', '3 Stories', 'Highlight reel']
      },
      {
        id: 3,
        name: 'Premium',
        description: 'Main post + 3 stories + highlight reel',
        price: 500,
        deliveryTime: '7 days',
        revisions: 3,
        includes: ['1 Instagram post', 'Caption + hashtags', '5 Stories', 'Highlight reel', 'Bio link']
      }
    ],
    portfolio: [
      { id: 1, type: 'image', url: '#', likes: '1.2K', comments: '87' },
      { id: 2, type: 'video', url: '#', likes: '3.4K', comments: '210' },
      { id: 3, type: 'image', url: '#', likes: '890', comments: '42' },
      { id: 4, type: 'image', url: '#', likes: '2.1K', comments: '156' },
      { id: 5, type: 'video', url: '#', likes: '5.6K', comments: '342' },
      { id: 6, type: 'image', url: '#', likes: '1.8K', comments: '98' }
    ],
    reviews: [
      {
        id: 1,
        name: 'Sarah Johnson',
        rating: 5,
        comment: 'Excellent collaboration! Alex delivered high-quality content on time and was very responsive throughout the process.',
        date: '2023-10-15',
        avatar: '#'
      },
      {
        id: 2,
        name: 'Mike Chen',
        rating: 4,
        comment: 'Great communication and creative ideas. The content exceeded our expectations. Will work again!',
        date: '2023-09-22',
        avatar: '#'
      },
      {
        id: 3,
        name: 'Jennifer Lopez',
        rating: 5,
        comment: 'Professional, creative, and reliable. Alex understood our brand perfectly and delivered exactly what we wanted.',
        date: '2023-08-30',
        avatar: '#'
      }
    ]
  }

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault()
    // Message sending functionality would go here
    console.log('Sending message:', message)
    setMessage('')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Profile Header */}
      <div className="relative">
        <div className="h-64 bg-gradient-to-r from-blue-500 to-indigo-600"></div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center md:items-end -mt-16">
            <div className="w-32 h-32 rounded-full bg-white border-4 border-white">
              <div className="w-full h-full rounded-full bg-gray-300"></div>
            </div>
            <div className="md:ml-6 mt-4 md:mt-0 text-center md:text-left">
              <div className="flex flex-col md:flex-row md:items-center">
                <div className="flex items-center justify-center md:justify-start">
                  <h1 className="text-3xl font-bold text-gray-900">{influencer.name}</h1>
                  {influencer.verified && (
                    <span className="ml-2 bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">
                      Verified
                    </span>
                  )}
                </div>
                <div className="mt-2 md:mt-0 md:ml-4 flex items-center">
                  <svg className="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                  </svg>
                  <span className="ml-1 text-gray-600">{influencer.handle}</span>
                </div>
              </div>
              <p className="mt-2 text-gray-700 max-w-2xl">{influencer.bio}</p>
            </div>
            <div className="mt-6 md:mt-0 md:ml-auto flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4 w-full md:w-auto">
              <button className="px-6 py-3 rounded-xl bg-white text-indigo-600 font-semibold shadow-sm hover:bg-gray-50 w-full sm:w-auto">
                Shortlist
              </button>
              <button className="px-6 py-3 rounded-xl bg-indigo-600 text-white font-semibold shadow-sm hover:bg-indigo-500 w-full sm:w-auto">
                Hire Now
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="bg-white border-b border-gray-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 py-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-900">{influencer.followers}</p>
              <p className="text-gray-600">Followers</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-900">{influencer.engagement}</p>
              <p className="text-gray-600">Engagement</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-900">{influencer.avgViews}</p>
              <p className="text-gray-600">Avg. Views</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-900">{influencer.responseRate}</p>
              <p className="text-gray-600">Response Rate</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-900">{influencer.avgDelivery}</p>
              <p className="text-gray-600">Avg. Delivery</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main Content */}
          <div className="w-full lg:w-2/3">
            {/* Tabs */}
            <div className="border-b border-gray-200">
              <nav className="-mb-px flex space-x-8 overflow-x-auto">
                {['overview', 'portfolio', 'reviews', 'packages'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
                      activeTab === tab
                        ? 'border-indigo-500 text-indigo-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </button>
                ))}
              </nav>
            </div>

            {/* Tab Content */}
            <div className="mt-6">
              {activeTab === 'overview' && (
                <div>
                  <h2 className="text-xl font-bold text-gray-900 mb-6">Audience Demographics</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Age Distribution */}
                    <div className="bg-white rounded-2xl shadow-soft p-6">
                      <h3 className="font-semibold text-gray-900 mb-4">Age Distribution</h3>
                      <div className="space-y-4">
                        {influencer.audience.age.map((item) => (
                          <div key={item.range}>
                            <div className="flex justify-between text-sm mb-1">
                              <span>{item.range}</span>
                              <span>{item.percentage}%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div 
                                className="bg-indigo-600 h-2 rounded-full" 
                                style={{ width: `${item.percentage}%` }}
                              ></div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Gender Distribution */}
                    <div className="bg-white rounded-2xl shadow-soft p-6">
                      <h3 className="font-semibold text-gray-900 mb-4">Gender Distribution</h3>
                      <div className="flex items-center justify-center h-48">
                        <div className="relative w-40 h-40">
                          <div className="absolute inset-0 rounded-full border-8 border-pink-500"></div>
                          <div 
                            className="absolute inset-0 rounded-full border-8 border-blue-500 clip-path-half"
                            style={{ transform: 'rotate(108deg)' }}
                          ></div>
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="text-center">
                              <p className="text-2xl font-bold">70%</p>
                              <p className="text-gray-600">Female</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Platform Stats */}
                  <div className="mt-6 bg-white rounded-2xl shadow-soft p-6">
                    <h3 className="font-semibold text-gray-900 mb-4">Platform Statistics</h3>
                    <div className="overflow-x-auto">
                      <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Platform</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Followers</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Engagement</th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                          {influencer.platforms.map((platform, index) => (
                            <tr key={index}>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="flex items-center">
                                  <div className="flex-shrink-0 h-10 w-10 bg-gray-200 rounded-full"></div>
                                  <div className="ml-4">
                                    <div className="text-sm font-medium text-gray-900">{platform.name}</div>
                                  </div>
                                </div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                {platform.followers}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                {platform.engagement}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'packages' && (
                <div>
                  <h2 className="text-xl font-bold text-gray-900 mb-6">Packages & Pricing</h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {influencer.packages.map((pkg) => (
                      <div key={pkg.id} className="bg-white rounded-2xl shadow-soft p-6 border border-gray-200 hover:border-indigo-300 transition-colors">
                        <div className="mb-4">
                          <h3 className="text-lg font-bold text-gray-900">{pkg.name}</h3>
                          <p className="mt-1 text-gray-600">{pkg.description}</p>
                        </div>
                        <div className="mb-6">
                          <p className="text-3xl font-bold text-indigo-600">${pkg.price}</p>
                          <p className="text-gray-600 mt-1">Delivery in {pkg.deliveryTime}</p>
                          <p className="text-gray-600">{pkg.revisions} revision{pkg.revisions > 1 ? 's' : ''}</p>
                        </div>
                        <ul className="space-y-2 mb-6">
                          {pkg.includes.map((item, index) => (
                            <li key={index} className="flex items-start">
                              <svg className="h-5 w-5 text-green-500 mt-0.5 mr-2 flex-shrink-0" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                              </svg>
                              <span className="text-gray-600">{item}</span>
                            </li>
                          ))}
                        </ul>
                        <button className="w-full rounded-xl bg-indigo-600 text-white py-3 font-semibold hover:bg-indigo-500 transition-colors">
                          Select Package
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'portfolio' && (
                <div>
                  <h2 className="text-xl font-bold text-gray-900 mb-6">Portfolio</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {influencer.portfolio.map((item) => (
                      <div key={item.id} className="aspect-square bg-gray-200 rounded-2xl overflow-hidden relative group cursor-pointer">
                        {item.type === 'video' ? (
                          <div className="w-full h-full flex items-center justify-center bg-black text-white">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          </div>
                        ) : (
                          <div className="w-full h-full bg-gray-300"></div>
                        )}
                        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
                          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex space-x-4">
                            <div className="flex items-center text-white">
                              <svg className="w-5 h-5 mr-1" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                              </svg>
                              <span>{item.likes}</span>
                            </div>
                            <div className="flex items-center text-white">
                              <svg className="w-5 h-5 mr-1" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd" />
                              </svg>
                              <span>{item.comments}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'reviews' && (
                <div>
                  <h2 className="text-xl font-bold text-gray-900 mb-6">Reviews ({influencer.reviews.length})</h2>
                  <div className="space-y-6">
                    {influencer.reviews.map((review) => (
                      <div key={review.id} className="bg-white rounded-2xl shadow-soft p-6">
                        <div className="flex items-center">
                          <div className="flex-shrink-0">
                            <div className="w-12 h-12 rounded-full bg-gray-300"></div>
                          </div>
                          <div className="ml-4">
                            <div className="flex items-center">
                              <h4 className="text-lg font-bold text-gray-900">{review.name}</h4>
                              <div className="flex ml-3">
                                {[...Array(5)].map((_, i) => (
                                  <svg 
                                    key={i} 
                                    className={`w-5 h-5 ${i < review.rating ? 'text-yellow-400' : 'text-gray-300'}`} 
                                    fill="currentColor" 
                                    viewBox="0 0 20 20"
                                  >
                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                  </svg>
                                ))}
                              </div>
                            </div>
                            <p className="text-gray-500 text-sm mt-1">{review.date}</p>
                          </div>
                        </div>
                        <p className="mt-4 text-gray-700">{review.comment}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="w-full lg:w-1/3">
            {/* Message Box */}
            <div className="bg-white rounded-2xl shadow-soft p-6 mb-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Send a Message</h3>
              <form onSubmit={handleSendMessage}>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Hello! I'm interested in working with you..."
                  className="w-full h-32 rounded-xl border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                ></textarea>
                <button
                  type="submit"
                  className="mt-4 w-full rounded-xl bg-indigo-600 text-white py-3 font-semibold hover:bg-indigo-500 transition-colors"
                >
                  Send Message
                </button>
              </form>
            </div>

            {/* FAQ */}
            <div className="bg-white rounded-2xl shadow-soft p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Important Information</h3>
              <div className="space-y-4">
                <div>
                  <p className="font-semibold text-gray-900">Response Time</p>
                  <p className="text-gray-600">Usually replies within 12 hours</p>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Cancellation Policy</p>
                  <p className="text-gray-600">Full refund if canceled within 24 hours of booking</p>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Average Engagement</p>
                  <p className="text-gray-600">3.2% - higher than category average</p>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Content Rights</p>
                  <p className="text-gray-600">Commercial usage rights included in all packages</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}