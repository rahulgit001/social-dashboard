import React from 'react'

const SocialCard = ({ stats = {}, platformColor = 'bg-gray-400' }) => {
  // Safe values with fallback defaults
  const followers = stats.followers ?? 0
  const engagement = stats.engagement ?? 0
  const reach = stats.reach ?? 0
  const growth = stats.growth ?? 0

  const statItems = [
    {
      label: 'Followers',
      value: followers.toLocaleString(),
      icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z',
      change: `${growth}%`
    },
    {
      label: 'Engagement Rate',
      value: `${engagement}%`,
      icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z',
      change: '+0.2%'
    },
    {
      label: 'Total Reach',
      value: `${(reach / 1000).toFixed(1)}k`,
      icon: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6',
      change: `${(growth * 0.8).toFixed(1)}%`
    },
    {
      label: 'Growth Rate',
      value: `${growth}%`,
      icon: 'M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z',
      change: '+1.2%'
    }
  ]

  // Function to safely render SVG icons
  const renderIcon = (iconPath) => {
    if (iconPath && typeof iconPath === 'string' && iconPath.trim() !== '') {
      try {
        return (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={iconPath} />
          </svg>
        )
      } catch {
        // Fallback if path is invalid
        return <div className="w-6 h-6 bg-gray-300 rounded-full" />
      }
    }
    return <div className="w-6 h-6 bg-gray-300 rounded-full" />
  }

  return (
    <div className="bg-white shadow rounded-xl p-6">
      <h3 className="text-xl font-bold text-gray-800 mb-6">Social Metrics</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statItems.map((item, index) => (
          <div key={index} className="p-4 bg-gray-50 rounded-xl hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-2 ${platformColor} bg-opacity-10 rounded-lg`}>
                {renderIcon(item.icon)}
              </div>
              <span
                className={`text-sm font-medium ${
                  parseFloat(item.change) >= 0 ? 'text-green-500' : 'text-red-500'
                }`}
              >
                {item.change}
              </span>
            </div>
            <p className="text-3xl font-bold text-gray-800">{item.value}</p>
            <p className="text-sm text-gray-500 mt-1">{item.label}</p>

            {/* Animated progress indicator */}
            <div className="mt-4">
              <div className="h-1 w-full bg-gray-200 rounded-full overflow-hidden">
                <div
                  className={`h-full ${platformColor} rounded-full transition-all duration-1000 ease-out`}
                  style={{
                    width: `${Math.min(100, parseFloat(item.change) * 5 + 30)}%`
                  }}
                ></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default SocialCard
