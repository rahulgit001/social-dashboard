import React from 'react'

const StatCard = ({ stats }) => {
  const statItems = [
    { label: 'Monthly Visitors', value: stats.monthlyVisitors.toLocaleString(), trend: 'up', change: '12%' },
    { label: 'Bounce Rate', value: `${stats.bounceRate}%`, trend: 'down', change: '5%' },
    { label: 'Avg. Session', value: stats.avgSession, trend: 'up', change: '8%' },
    { label: 'Conversion Rate', value: `${stats.conversionRate}%`, trend: 'up', change: '15%' }
  ]

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-2xl font-semibold text-gray-900">Performance Stats</h3>
        <select className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400">
          <option>Last 30 days</option>
          <option>Last 90 days</option>
          <option>Last year</option>
        </select>
      </div>

      {/* Stats Container */}
      <div className="flex justify-between gap-4">
        {statItems.map((item, index) => (
          <div
            key={index}
            className="flex-1 bg-white rounded-2xl shadow-sm p-5 flex flex-col items-center relative"
          >
            {/* Trend Icon */}
            <div
              className={`absolute -top-3 flex items-center justify-center w-10 h-10 rounded-full ${
                item.trend === 'up' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
              }`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d={
                    item.trend === 'up'
                      ? 'M5 10l7-7m0 0l7 7m-7-7v18'
                      : 'M19 14l-7 7m0 0l-7-7m7 7V3'
                  }
                />
              </svg>
            </div>

            {/* Stat Value */}
            <p className="text-2xl font-bold text-gray-900 mt-4">{item.value}</p>
            <p className="text-sm text-gray-500 text-center mt-1">{item.label}</p>

            {/* Change Percentage */}
            <p
              className={`mt-2 text-sm font-medium ${
                item.trend === 'up' ? 'text-green-600' : 'text-red-600'
              }`}
            >
              {item.change} {item.trend === 'up' ? 'increase' : 'decrease'}
            </p>
            <p className="text-gray-400 text-xs">from last month</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default StatCard
