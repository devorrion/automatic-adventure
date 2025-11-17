'use client'

import { useState } from 'react'

export default function PaymentsPage() {
  const [activeTab, setActiveTab] = useState('overview')
  const [selectedPayment, setSelectedPayment] = useState<number | null>(null)

  // Mock data for payments
  const payments = [
    {
      id: 1,
      orderId: 'ORD-001',
      campaign: 'Summer Product Launch',
      influencer: 'Alex Morgan',
      amount: 350,
      fee: 52.50,
      status: 'completed',
      date: '2023-10-15',
      payoutDate: '2023-10-22'
    },
    {
      id: 2,
      orderId: 'ORD-002',
      campaign: 'Holiday Marketing',
      influencer: 'Taylor Swift',
      amount: 500,
      fee: 75.00,
      status: 'pending',
      date: '2023-10-20',
      payoutDate: '2023-10-27'
    },
    {
      id: 3,
      orderId: 'ORD-003',
      campaign: 'New Brand Awareness',
      influencer: 'Chris Evans',
      amount: 250,
      fee: 37.50,
      status: 'processing',
      date: '2023-10-25',
      payoutDate: '2023-11-01'
    }
  ]

  // Mock data for earnings (for influencers)
  const earnings = [
    {
      id: 1,
      orderId: 'ORD-001',
      campaign: 'Summer Product Launch',
      brand: 'TechCorp',
      amount: 350,
      fee: 52.50,
      status: 'paid',
      date: '2023-10-15',
      payoutDate: '2023-10-22'
    },
    {
      id: 2,
      orderId: 'ORD-002',
      campaign: 'Holiday Marketing',
      brand: 'FashionHub',
      amount: 500,
      fee: 75.00,
      status: 'pending',
      date: '2023-10-20',
      payoutDate: '2023-10-27'
    }
  ]

  // Mock data for payout methods
  const payoutMethods = [
    {
      id: 1,
      type: 'Bank Transfer',
      details: '****4567',
      isDefault: true
    },
    {
      id: 2,
      type: 'PayPal',
      details: 'user@example.com',
      isDefault: false
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Payments</h1>
          <p className="mt-2 text-gray-600">Manage your payments, earnings, and payout methods</p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-soft p-6">
            <p className="text-gray-600">Total Revenue</p>
            <p className="text-3xl font-bold text-gray-900 mt-2">$1,100</p>
          </div>
          <div className="bg-white rounded-2xl shadow-soft p-6">
            <p className="text-gray-600">Platform Fees</p>
            <p className="text-3xl font-bold text-gray-900 mt-2">$165</p>
          </div>
          <div className="bg-white rounded-2xl shadow-soft p-6">
            <p className="text-gray-600">Pending Payouts</p>
            <p className="text-3xl font-bold text-gray-900 mt-2">$500</p>
          </div>
          <div className="bg-white rounded-2xl shadow-soft p-6">
            <p className="text-gray-600">Next Payout</p>
            <p className="text-3xl font-bold text-gray-900 mt-2">Oct 27</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200 mb-6">
          <nav className="-mb-px flex space-x-8">
            {['overview', 'payments', 'earnings', 'payout-methods'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab
                    ? 'border-indigo-500 text-indigo-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1).replace('-', ' ')}
              </button>
            ))}
          </nav>
        </div>

        {/* Tab Content */}
        <div>
          {activeTab === 'overview' && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-6">Payment Overview</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white rounded-2xl shadow-soft p-6">
                  <h3 className="font-semibold text-gray-900 mb-4">Recent Payments</h3>
                  <div className="space-y-4">
                    {payments.slice(0, 3).map((payment) => (
                      <div key={payment.id} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
                        <div>
                          <p className="font-medium text-gray-900">{payment.campaign}</p>
                          <p className="text-sm text-gray-500">To {payment.influencer}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium text-gray-900">${payment.amount}</p>
                          <p className="text-sm text-gray-500">{payment.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="bg-white rounded-2xl shadow-soft p-6">
                  <h3 className="font-semibold text-gray-900 mb-4">Recent Earnings</h3>
                  <div className="space-y-4">
                    {earnings.slice(0, 3).map((earning) => (
                      <div key={earning.id} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
                        <div>
                          <p className="font-medium text-gray-900">{earning.campaign}</p>
                          <p className="text-sm text-gray-500">From {earning.brand}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium text-gray-900">${earning.amount - earning.fee}</p>
                          <p className="text-sm text-gray-500">{earning.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'payments' && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900">Payments</h2>
                <button className="px-4 py-2 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-500 transition-colors">
                  + New Payment
                </button>
              </div>
              
              <div className="bg-white rounded-2xl shadow-soft overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Order</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Campaign</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Influencer</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {payments.map((payment) => (
                      <tr 
                        key={payment.id} 
                        className={`hover:bg-gray-50 cursor-pointer ${selectedPayment === payment.id ? 'bg-indigo-50' : ''}`}
                        onClick={() => setSelectedPayment(selectedPayment === payment.id ? null : payment.id)}
                      >
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">{payment.orderId}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">{payment.campaign}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {payment.influencer}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          ${payment.amount}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                            payment.status === 'completed' 
                              ? 'bg-green-100 text-green-800' 
                              : payment.status === 'pending'
                              ? 'bg-yellow-100 text-yellow-800'
                              : 'bg-blue-100 text-blue-800'
                          }`}>
                            {payment.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {payment.date}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <button className="text-indigo-600 hover:text-indigo-900">View</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'earnings' && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-6">Earnings</h2>
              <div className="bg-white rounded-2xl shadow-soft overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Order</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Campaign</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Brand</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Gross Amount</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fee</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Net Amount</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {earnings.map((earning) => (
                      <tr key={earning.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">{earning.orderId}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">{earning.campaign}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {earning.brand}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          ${earning.amount}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          ${earning.fee}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          ${earning.amount - earning.fee}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                            earning.status === 'paid' 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-yellow-100 text-yellow-800'
                          }`}>
                            {earning.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {earning.date}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'payout-methods' && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900">Payout Methods</h2>
                <button className="px-4 py-2 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-500 transition-colors">
                  + Add Method
                </button>
              </div>
              
              <div className="bg-white rounded-2xl shadow-soft overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Method</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Details</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {payoutMethods.map((method) => (
                      <tr key={method.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">{method.type}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {method.details}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {method.isDefault ? (
                            <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                              Default
                            </span>
                          ) : (
                            <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-gray-100 text-gray-800">
                              Active
                            </span>
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          {!method.isDefault && (
                            <button className="text-indigo-600 hover:text-indigo-900 mr-3">Make Default</button>
                          )}
                          <button className="text-gray-600 hover:text-gray-900">Edit</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}