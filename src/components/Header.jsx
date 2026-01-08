import React from 'react'
import { FaRegQuestionCircle } from 'react-icons/fa' // fallback icon

const Header = ({ platform = {}, isLoading = false }) => {
  const { name = 'Platform', color = 'bg-gray-500', icon } = platform

  // Function to safely render SVG icon if valid
  const renderIcon = () => {
    if (icon && typeof icon === 'string' && icon.trim() !== '') {
      try {
        return (
          <svg
            className="w-8 h-8 text-white"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d={icon} />
          </svg>
        )
      } catch (err) {
        // Fallback if invalid path
        return <FaRegQuestionCircle className="w-8 h-8 text-white" />
      }
    } else {
      // Fallback icon
      return <FaRegQuestionCircle className="w-8 h-8 text-white" />
    }
  }

  return (
    <div className="bg-white shadow rounded-xl p-6 mb-6">
      <div className="flex justify-between items-center">
        <div className="flex items-center">
          <div className={`p-3 rounded-xl ${color} flex items-center justify-center`}>
            {renderIcon()}
          </div>

          <div className="ml-4">
            <h1 className="text-3xl font-bold text-gray-800">{name} Analytics</h1>
            <p className="text-gray-500">Real-time insights and performance metrics</p>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          {/* Search Input */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg
                className="w-5 h-5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
            <input
              type="search"
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Search metrics..."
            />
          </div>

          {/* Notification Button */}
          <button className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200">
            <svg
              className="w-6 h-6 text-gray-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
              />
            </svg>
          </button>

          {/* User Avatar */}
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-teal-400 rounded-full"></div>
        </div>
      </div>

      {/* Loading Bar */}
      {isLoading && (
        <div className="mt-4">
          <div className="h-1 w-full bg-gray-200 rounded-full overflow-hidden">
            <div className="h-full bg-blue-500 rounded-full animate-loading"></div>
          </div>
          <p className="text-sm text-gray-500 mt-2">Loading {name} data...</p>
        </div>
      )}
    </div>
  )
}

export default Header
