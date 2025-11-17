'use client'

import { useState } from 'react'

export default function BrandDashboard() {
  const [activeTab, setActiveTab] = useState('campaigns')

  // Mock data
  const stats = {
    activeCampaigns: 2,
    totalSpent: 4200,
    hiredInfluencers: 5,
    avgROI: 4.2
  }

  const campaigns = [
    {
      id: 1,
      title: 'Summer Product Launch',
      status: 'active',
      applications: 12,
      hired: 3,
      budget: 5000,
      spent: 1200,
      platform: 'Instagram',
      startDate: '2023-10-01',
      endDate: '2023-10-31'
    },
    {
      id: 2,
      title: 'Holiday Marketing Campaign',
      status: 'completed',
      applications: 8,
      hired: 2,
      budget: 3000,
      spent: 3000,
      platform: 'TikTok',
      startDate: '2023-11-01',
      endDate: '2023-12-15'
    },
    {
      id: 3,
      title: 'New Brand Awareness',
      status: 'draft',
      applications: 0,
      hired: 0,
      budget: 2500,
      spent: 0,
      platform: 'YouTube',
      startDate: '2023-12-01',
      endDate: '2023-12-31'
    }
  ]

  const influencers = [
    {
      id: 1,
      name: 'Alex Morgan',
      handle: '@alexmorgan',
      platform: 'Instagram',
      followers: '12.5K',
      engagement: '3.2%',
      lastCampaign: 'Summer Product Launch'
    },
    {
      id: 2,
      name: 'Taylor Swift',
      handle: '@taylorswift',
      platform: 'TikTok',
      followers: '8.7K',
      engagement: '4.1%',
      lastCampaign: 'Holiday Marketing'
    },
    {
      id: 3,
      name: 'Chris Evans',
      handle: '@chrisevans',
      platform: 'YouTube',
      followers: '15.2K',
      engagement: '2.8%',
      lastCampaign: 'Summer Product Launch'
    }
  ]

  const recentActivity = [
    {
      id: 1,
      type: 'application',
      title: 'New application received',
      description: 'Alex Morgan applied to your Summer Product Launch campaign',
      time: '2 hours ago',
      avatar: '#'
    },
    {
      id: 2,
      type: 'message',
      title: 'New message',
      description: 'Taylor Swift sent you a message about Holiday Marketing',
      time: '5 hours ago',
      avatar: '#'
    },
    {
      id: 3,
      type: 'delivery',
      title: 'Content delivered',
      description: 'Chris Evans delivered content for Summer Product Launch',
      time: '1 day ago',
      avatar: '#'
    },
    {
      id: 4,
      type: 'payment',
      title: 'Payment processed',
      description: 'Payment of $350 released to Alex Morgan',
      time: '2 days ago',
      avatar: '#'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Brand Dashboard</h1>
          <p className="mt-2 text-gray-600">Manage your campaigns and influencers</p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-soft p-6">
            <div className="flex items-center">
              <div className="p-3 bg-indigo-100 rounded-lg">
                <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-gray-600">Active Campaigns</p>
                <p className="text-2xl font-bold text-gray-900">{stats.activeCampaigns}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl shadow-soft p-6">
            <div className="flex items-center">
              <div className="p-3 bg-green-100 rounded-lg">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-gray-600">Total Spent</p>
                <p className="text-2xl font-bold text-gray-900">${stats.totalSpent}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl shadow-soft p-6">
            <div className="flex items-center">
              <div className="p-3 bg-blue-100 rounded-lg">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-gray-600">Hired Influencers</p>
                <p className="text-2xl font-bold text-gray-900">{stats.hiredInfluencers}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl shadow-soft p-6">
            <div className="flex items-center">
              <div className="p-3 bg-purple-100 rounded-lg">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-gray-600">Avg. ROI</p>
                <p className="text-2xl font-bold text-gray-900">{stats.avgROI}x</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Tabs */}
            <div className="border-b border-gray-200 mb-6">
              <nav className="-mb-px flex space-x-8">
                {['campaigns', 'saved', 'analytics'].map((tab) => (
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
            <div>
              {activeTab === 'campaigns' && (
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold text-gray-900">Your Campaigns</h2>
                    <button className="px-4 py-2 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-500 transition-colors">
                      + New Campaign
                    </button>
                  </div>
                  
                  <div className="bg-white rounded-2xl shadow-soft overflow-hidden">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Campaign</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Platform</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Progress</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {campaigns.map((campaign) => (
                          <tr key={campaign.id} className="hover:bg-gray-50">
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm font-medium text-gray-900">{campaign.title}</div>
                              <div className="text-sm text-gray-500">${campaign.spent} / ${campaign.budget}</div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                campaign.status === 'active' 
                                  ? 'bg-green-100 text-green-800' 
                                  : campaign.status === 'completed'
                                  ? 'bg-gray-100 text-gray-800'
                                  : 'bg-yellow-100 text-yellow-800'
                              }`}>
                                {campaign.status}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {campaign.platform}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="w-full bg-gray-200 rounded-full h-2">
                                <div 
                                  className="bg-indigo-600 h-2 rounded-full" 
                                  style={{ width: `${(campaign.spent / campaign.budget) * 100}%` }}
                                ></div>
                              </div>
                              <div className="text-sm text-gray-500 mt-1">
                                {campaign.hired}/{campaign.applications} hired
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                              <a href="#" className="text-indigo-600 hover:text-indigo-900">View</a>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activeTab === 'saved' && (
                <div>
                  <h2 className="text-xl font-bold text-gray-900 mb-6">Saved Influencers</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {influencers.map((influencer) => (
                      <div key={influencer.id} className="bg-white rounded-2xl shadow-soft p-6">
                        <div className="flex items-center">
                          <div className="w-12 h-12 rounded-full bg-gray-300"></div>
                          <div className="ml-4">
                            <h3 className="font-bold text-gray-900">{influencer.name}</h3>
                            <p className="text-sm text-gray-500">{influencer.handle}</p>
                          </div>
                        </div>
                        <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
                          <div>
                            <p className="text-gray-500">Platform</p>
                            <p className="font-semibold">{influencer.platform}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Followers</p>
                            <p className="font-semibold">{influencer.followers}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Engagement</p>
                            <p className="font-semibold">{influencer.engagement}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Last Campaign</p>
                            <p className="font-semibold text-sm">{influencer.lastCampaign}</p>
                          </div>
                        </div>
                        <div className="mt-4 flex space-x-2">
                          <button className="flex-1 rounded-xl bg-indigo-50 text-indigo-600 py-2 text-sm font-semibold hover:bg-indigo-100 transition-colors">
                            Message
                          </button>
                          <button className="flex-1 rounded-xl bg-gray-100 text-gray-600 py-2 text-sm font-semibold hover:bg-gray-200 transition-colors">
                            Remove
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'analytics' && (
                <div>
                  <h2 className="text-xl font-bold text-gray-900 mb-6">Campaign Analytics</h2>
                  <div className="bg-white rounded-2xl shadow-soft p-6">
                    <div className="h-64 flex items-center justify-center text-gray-500">
                      <div className="text-center">
                        <svg className="w-16 h-16 mx-auto text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        </svg>
                        <p className="mt-4">Analytics dashboard will be available after your first campaign</p>
                        <button className="mt-4 px-4 py-2 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-500 transition-colors">
                          Create Campaign
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div>
            {/* Recent Activity */}
            <div className="bg-white rounded-2xl shadow-soft p-6 mb-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Recent Activity</h3>
              <div className="space-y-4">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex">
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 rounded-full bg-gray-300"></div>
                    </div>
                    <div className="ml-3">
                      <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                      <p className="text-sm text-gray-500">{activity.description}</p>
                      <p className="text-xs text-gray-400 mt-1">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-2xl shadow-soft p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button className="w-full text-left px-4 py-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors">
                  <div className="flex items-center">
                    <div className="p-2 bg-indigo-100 rounded-lg">
                      <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                      </svg>
                    </div>
                    <span className="ml-3 font-medium text-gray-900">Create New Campaign</span>
                  </div>
                </button>
                <button className="w-full text-left px-4 py-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors">
                  <div className="flex items-center">
                    <div className="p-2 bg-green-100 rounded-lg">
                      <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                    </div>
                    <span className="ml-3 font-medium text-gray-900">Browse Influencers</span>
                  </div>
                </button>
                <button className="w-full text-left px-4 py-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors">
                  <div className="flex items-center">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                      </svg>
                    </div>
                    <span className="ml-3 font-medium text-gray-900">View Payments</span>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}