'use client'

import { useState } from 'react'

export default function CreateCampaign() {
  const [step, setStep] = useState(1)
  const [campaignData, setCampaignData] = useState({
    title: '',
    objective: 'awareness',
    deliverables: [] as string[],
    platforms: [] as string[],
    targetAudience: {
      demographics: {
        ageRanges: [] as string[],
        gender: 'all',
        incomeLevel: [] as string[]
      },
      interests: [] as string[],
      location: [] as string[]
    },
    budget: {
      total: '',
      perDeliverable: false
    },
    timeline: {
      start: '',
      end: ''
    },
    visibility: 'open',
    attachments: [] as string[]
  })

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1)
    }
  }

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    const checked = type === 'checkbox' && (e.target as HTMLInputElement).checked
    
    setCampaignData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleObjectiveChange = (objective: string) => {
    setCampaignData(prev => ({
      ...prev,
      objective
    }))
  }

  const handleDeliverableChange = (deliverable: string) => {
    setCampaignData(prev => {
      const deliverables = prev.deliverables.includes(deliverable)
        ? prev.deliverables.filter(d => d !== deliverable)
        : [...prev.deliverables, deliverable]
      
      return {
        ...prev,
        deliverables
      }
    })
  }

  const handlePlatformChange = (platform: string) => {
    setCampaignData(prev => {
      const platforms = prev.platforms.includes(platform)
        ? prev.platforms.filter(p => p !== platform)
        : [...prev.platforms, platform]
      
      return {
        ...prev,
        platforms
      }
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Campaign submitted:', campaignData)
    // Submit campaign logic would go here
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Create New Campaign</h1>
          <p className="mt-2 text-gray-600">Launch a new influencer marketing campaign in minutes</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-10">
          <div className="flex items-center justify-between relative">
            {[1, 2, 3, 4].map((num) => (
              <div key={num} className="flex flex-col items-center z-10">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  step >= num 
                    ? 'bg-indigo-600 text-white' 
                    : 'bg-white border-2 border-gray-300 text-gray-500'
                }`}>
                  {num}
                </div>
                <span className="mt-2 text-sm font-medium text-gray-900">
                  {num === 1 && 'Brief'}
                  {num === 2 && 'Budget'}
                  {num === 3 && 'Settings'}
                  {num === 4 && 'Review'}
                </span>
              </div>
            ))}
            <div className="absolute top-5 left-0 right-0 h-0.5 bg-gray-200 z-0">
              <div 
                className="h-0.5 bg-indigo-600 transition-all duration-300" 
                style={{ width: `${(step - 1) * 33.33}%` }}
              ></div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-soft p-6 md:p-8">
          <form onSubmit={handleSubmit}>
            {/* Step 1: Campaign Brief */}
            {step === 1 && (
              <div className="space-y-8">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Campaign Brief</h2>
                  <p className="mt-1 text-gray-600">Tell us about your campaign goals and requirements</p>
                </div>

                <div className="space-y-6">
                  <div>
                    <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                      Campaign Title
                    </label>
                    <input
                      type="text"
                      id="title"
                      name="title"
                      value={campaignData.title}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      placeholder="e.g., Summer Product Launch"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                      Campaign Objective
                    </label>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {[
                        { id: 'awareness', title: 'Brand Awareness', description: 'Increase visibility and recognition' },
                        { id: 'traffic', title: 'Website Traffic', description: 'Drive visitors to your website' },
                        { id: 'sales', title: 'Sales/Conversions', description: 'Generate purchases or leads' }
                      ].map((objective) => (
                        <div
                          key={objective.id}
                          onClick={() => handleObjectiveChange(objective.id)}
                          className={`p-4 border rounded-xl cursor-pointer transition-all ${
                            campaignData.objective === objective.id
                              ? 'border-indigo-500 bg-indigo-50'
                              : 'border-gray-300 hover:border-gray-400'
                          }`}
                        >
                          <div className="flex items-center">
                            <div className={`w-5 h-5 rounded-full border flex items-center justify-center mr-3 ${
                              campaignData.objective === objective.id
                                ? 'border-indigo-500 bg-indigo-500'
                                : 'border-gray-300'
                            }`}>
                              {campaignData.objective === objective.id && (
                                <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                </svg>
                              )}
                            </div>
                            <div>
                              <h3 className="font-medium text-gray-900">{objective.title}</h3>
                              <p className="text-sm text-gray-500">{objective.description}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                      Deliverables
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {['Story', 'Post', 'Video', 'Reel', 'Live Stream', 'Review', 'Tutorial', 'Giveaway'].map((deliverable) => (
                        <div
                          key={deliverable}
                          onClick={() => handleDeliverableChange(deliverable)}
                          className={`px-4 py-3 border rounded-xl text-center cursor-pointer transition-all ${
                            campaignData.deliverables.includes(deliverable)
                              ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                              : 'border-gray-300 hover:border-gray-400'
                          }`}
                        >
                          {deliverable}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                      Platforms
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {['Instagram', 'TikTok', 'YouTube', 'Twitter', 'Facebook', 'LinkedIn', 'Pinterest', 'Snapchat'].map((platform) => (
                        <div
                          key={platform}
                          onClick={() => handlePlatformChange(platform)}
                          className={`px-4 py-3 border rounded-xl text-center cursor-pointer transition-all ${
                            campaignData.platforms.includes(platform)
                              ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                              : 'border-gray-300 hover:border-gray-400'
                          }`}
                        >
                          {platform}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                      Target Audience
                    </label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Age Range</label>
                        <div className="space-y-2">
                          {['13-17', '18-24', '25-34', '35-44', '45-54', '55+'].map((age) => (
                            <div key={age} className="flex items-center">
                              <input
                                id={`age-${age}`}
                                type="checkbox"
                                className="h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                              />
                              <label htmlFor={`age-${age}`} className="ml-3 text-gray-700">
                                {age}
                              </label>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Gender</label>
                        <div className="space-y-2">
                          {[
                            { id: 'all', label: 'All Genders' },
                            { id: 'male', label: 'Male' },
                            { id: 'female', label: 'Female' },
                            { id: 'non-binary', label: 'Non-binary' }
                          ].map((gender) => (
                            <div key={gender.id} className="flex items-center">
                              <input
                                id={`gender-${gender.id}`}
                                name="targetAudience.demographics.gender"
                                type="radio"
                                value={gender.id}
                                checked={campaignData.targetAudience.demographics.gender === gender.id}
                                onChange={handleInputChange}
                                className="h-4 w-4 text-indigo-600 border-gray-300 focus:ring-indigo-500"
                              />
                              <label htmlFor={`gender-${gender.id}`} className="ml-3 text-gray-700">
                                {gender.label}
                              </label>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Budget & Timeline */}
            {step === 2 && (
              <div className="space-y-8">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Budget & Timeline</h2>
                  <p className="mt-1 text-gray-600">Set your campaign budget and schedule</p>
                </div>

                <div className="space-y-6">
                  <div>
                    <label htmlFor="budget" className="block text-sm font-medium text-gray-700 mb-2">
                      Total Budget
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <span className="text-gray-500 sm:text-sm">$</span>
                      </div>
                      <input
                        type="number"
                        id="budget"
                        name="budget.total"
                        value={campaignData.budget.total}
                        onChange={handleInputChange}
                        className="block w-full pl-7 pr-12 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                        placeholder="0.00"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center">
                      <input
                        id="per-deliverable"
                        name="budget.perDeliverable"
                        type="checkbox"
                        checked={campaignData.budget.perDeliverable}
                        onChange={handleInputChange}
                        className="h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                      />
                      <label htmlFor="per-deliverable" className="ml-2 block text-sm text-gray-900">
                        Set budget per deliverable
                      </label>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="start-date" className="block text-sm font-medium text-gray-700 mb-2">
                        Start Date
                      </label>
                      <input
                        type="date"
                        id="start-date"
                        name="timeline.start"
                        value={campaignData.timeline.start}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="end-date" className="block text-sm font-medium text-gray-700 mb-2">
                        End Date
                      </label>
                      <input
                        type="date"
                        id="end-date"
                        name="timeline.end"
                        value={campaignData.timeline.end}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                        required
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Visibility Settings */}
            {step === 3 && (
              <div className="space-y-8">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Visibility Settings</h2>
                  <p className="mt-1 text-gray-600">Control who can see and apply to your campaign</p>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                      Campaign Visibility
                    </label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div
                        onClick={() => setCampaignData(prev => ({ ...prev, visibility: 'open' }))}
                        className={`p-4 border rounded-xl cursor-pointer transition-all ${
                          campaignData.visibility === 'open'
                            ? 'border-indigo-500 bg-indigo-50'
                            : 'border-gray-300 hover:border-gray-400'
                        }`}
                      >
                        <div className="flex items-center">
                          <div className={`w-5 h-5 rounded-full border flex items-center justify-center mr-3 ${
                            campaignData.visibility === 'open'
                              ? 'border-indigo-500 bg-indigo-500'
                              : 'border-gray-300'
                          }`}>
                            {campaignData.visibility === 'open' && (
                              <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                              </svg>
                            )}
                          </div>
                          <div>
                            <h3 className="font-medium text-gray-900">Open to All</h3>
                            <p className="text-sm text-gray-500">Any eligible influencer can apply</p>
                          </div>
                        </div>
                      </div>
                      <div
                        onClick={() => setCampaignData(prev => ({ ...prev, visibility: 'invite' }))}
                        className={`p-4 border rounded-xl cursor-pointer transition-all ${
                          campaignData.visibility === 'invite'
                            ? 'border-indigo-500 bg-indigo-50'
                            : 'border-gray-300 hover:border-gray-400'
                        }`}
                      >
                        <div className="flex items-center">
                          <div className={`w-5 h-5 rounded-full border flex items-center justify-center mr-3 ${
                            campaignData.visibility === 'invite'
                              ? 'border-indigo-500 bg-indigo-500'
                              : 'border-gray-300'
                          }`}>
                            {campaignData.visibility === 'invite' && (
                              <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                              </svg>
                            )}
                          </div>
                          <div>
                            <h3 className="font-medium text-gray-900">Invite Only</h3>
                            <p className="text-sm text-gray-500">Only invited influencers can apply</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Attachments
                    </label>
                    <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-xl">
                      <div className="space-y-1 text-center">
                        <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                          <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <div className="flex text-sm text-gray-600">
                          <label htmlFor="file-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-indigo-600 hover:text-indigo-500">
                            <span>Upload a file</span>
                            <input id="file-upload" name="file-upload" type="file" className="sr-only" />
                          </label>
                          <p className="pl-1">or drag and drop</p>
                        </div>
                        <p className="text-xs text-gray-500">
                          PNG, JPG, GIF up to 10MB
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Review */}
            {step === 4 && (
              <div className="space-y-8">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Review Campaign</h2>
                  <p className="mt-1 text-gray-600">Double-check your campaign details before submitting</p>
                </div>

                <div className="bg-gray-50 rounded-xl p-6 space-y-6">
                  <div>
                    <h3 className="font-medium text-gray-900">Campaign Details</h3>
                    <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-500">Title</p>
                        <p className="font-medium">{campaignData.title || 'Not specified'}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Objective</p>
                        <p className="font-medium">
                          {campaignData.objective === 'awareness' && 'Brand Awareness'}
                          {campaignData.objective === 'traffic' && 'Website Traffic'}
                          {campaignData.objective === 'sales' && 'Sales/Conversions'}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Deliverables</p>
                        <p className="font-medium">
                          {campaignData.deliverables.length > 0 
                            ? campaignData.deliverables.join(', ') 
                            : 'None selected'}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Platforms</p>
                        <p className="font-medium">
                          {campaignData.platforms.length > 0 
                            ? campaignData.platforms.join(', ') 
                            : 'None selected'}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-medium text-gray-900">Budget & Timeline</h3>
                    <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-500">Total Budget</p>
                        <p className="font-medium">${campaignData.budget.total || '0'}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Budget Type</p>
                        <p className="font-medium">
                          {campaignData.budget.perDeliverable ? 'Per Deliverable' : 'Total Budget'}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Start Date</p>
                        <p className="font-medium">{campaignData.timeline.start || 'Not set'}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">End Date</p>
                        <p className="font-medium">{campaignData.timeline.end || 'Not set'}</p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-medium text-gray-900">Visibility</h3>
                    <div className="mt-3">
                      <p className="font-medium">
                        {campaignData.visibility === 'open' ? 'Open to All' : 'Invite Only'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="mt-10 flex justify-between">
              <button
                type="button"
                onClick={handleBack}
                disabled={step === 1}
                className={`px-6 py-3 rounded-xl font-medium ${
                  step === 1
                    ? 'text-gray-400 cursor-not-allowed'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                Back
              </button>
              
              {step < 4 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition-colors"
                >
                  Continue
                </button>
              ) : (
                <button
                  type="submit"
                  className="px-6 py-3 bg-green-600 text-white rounded-xl font-medium hover:bg-green-700 transition-colors"
                >
                  Create Campaign
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}