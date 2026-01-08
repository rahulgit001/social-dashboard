import React from 'react'
import Sidebar from '../components/Sidebar'
import Header from '../components/Header'
import ProfileCard from '../components/ProfileCard'
import SocialCard from '../components/SocialCard'
import StatCard from '../components/StatCard'
import ChartCard from '../components/ChartCard'
import { usePlatformData } from '../hooks/usePlatformData'

const Dashboard = () => {
  const {
    selectedPlatform = {},
    platformStats = {},
    isLoading,
    handlePlatformChange,
    socialPlatforms = []
  } = usePlatformData()

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50/30  md:p-3 lg:p-1">
      <div className="max-w-8xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:gap-4">
          
          {/* Sidebar - Sticky on desktop */}
          <div className="lg:w-1/4 lg:sticky lg:top-0 lg:self-start lg:h-[calc(100vh-2rem)] lg:overflow-y-auto lg:pr-2">
            <Sidebar
              platforms={socialPlatforms}
              selectedPlatform={selectedPlatform}
              onPlatformChange={handlePlatformChange}
              isLoading={isLoading}
            />
          </div>

          {/* Main Content */}
          <div className="lg:w-3/4">
            {/* Header */}
            <div className="mb-8">
              <Header platform={selectedPlatform} isLoading={isLoading} />
            </div>

            {/* Animated loading overlay - Improved */}
            {isLoading && (
              <div className="fixed inset-0 bg-white/90 backdrop-blur-sm flex items-center justify-center z-50">
                <div className="text-center">
                  <div className="relative">
                    <div 
                      className={`w-20 h-20 ${selectedPlatform?.color ?? 'bg-gray-400'} rounded-full animate-pulse mx-auto mb-4`}
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-8 h-8 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
                    </div>
                  </div>
                  <p className="text-xl font-semibold text-gray-800 mb-1">
                    Loading {selectedPlatform?.name ?? 'platform'} data...
                  </p>
                  <p className="text-gray-600">Fetching the latest insights and metrics</p>
                </div>
              </div>
            )}

            {/* Stats Grid - Enhanced with better spacing and shadows */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              
              {/* Left Column - Main content */}
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow duration-300">
                  <SocialCard
                    stats={selectedPlatform?.stats ?? {}}
                    platformColor={selectedPlatform?.color ?? 'bg-gray-400'}
                  />
                </div>
                
                <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow duration-300">
                  <ChartCard
                    chartData={selectedPlatform?.chartData ?? []}
                    platformColor={selectedPlatform?.color ?? 'bg-gray-400'}
                  />
                </div>
              </div>

              {/* Right Column - Side metrics */}
              <div className="space-y-6">
                <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow duration-300">
                  <ProfileCard
                    profile={selectedPlatform?.profile ?? {}}
                    platformColor={selectedPlatform?.color ?? 'bg-gray-400'}
                  />
                </div>
                
                <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow duration-300">
                  <StatCard
                    stats={platformStats ?? {}}
                    platformColor={selectedPlatform?.color ?? 'bg-gray-400'}
                  />
                </div>
              </div>
            </div>

            {/* Platform Insights - Enhanced with 4 insights */}
            <div className="mb-8 bg-white shadow-lg rounded-2xl border border-gray-100 p-6 lg:p-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-1">Platform Insights</h3>
                  <p className="text-gray-600">Key metrics and recommendations for {selectedPlatform?.name ?? 'your platform'}</p>
                </div>
                <button className="hidden md:block px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">
                  View all insights
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Optimal Posting Time */}
                <div className="p-4 bg-blue-50 rounded-xl border border-transparent hover:border-blue-100 transition-all duration-300">
                  <div className="flex items-center mb-3">
                    <div className={`p-2 ${selectedPlatform?.color ?? 'bg-gray-400'} rounded-lg mr-3`}>
                      <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm1 14v-4h-2v4H8l4 4 4-4h-3z" />
                      </svg>
                    </div>
                    <span className="font-semibold text-gray-800">Optimal Posting Time</span>
                  </div>
                  <p className="text-gray-600 text-sm">Best engagement: 2:00 PM - 4:00 PM (Local Time)</p>
                </div>

                {/* Engagement Trend */}
                <div className="p-4 bg-green-50 rounded-xl border border-transparent hover:border-green-100 transition-all duration-300">
                  <div className="flex items-center mb-3">
                    <div className={`p-2 ${selectedPlatform?.color ?? 'bg-gray-400'} rounded-lg mr-3`}>
                      <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                    <span className="font-semibold text-gray-800">Engagement Trend</span>
                  </div>
                  <p className="text-gray-600 text-sm">
                    +{selectedPlatform?.stats?.growth ?? 0}% growth in last 30 days
                  </p>
                </div>

                {/* Content Performance */}
                <div className="p-4 bg-purple-50 rounded-xl border border-transparent hover:border-purple-100 transition-all duration-300">
                  <div className="flex items-center mb-3">
                    <div className={`p-2 ${selectedPlatform?.color ?? 'bg-gray-400'} rounded-lg mr-3`}>
                      <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4zm2 2H5V5h14v14zm0-16H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z" />
                      </svg>
                    </div>
                    <span className="font-semibold text-gray-800">Content Performance</span>
                  </div>
                  <p className="text-gray-600 text-sm">Videos outperform images by 42% this week</p>
                </div>

                {/* Audience Activity */}
                <div className="p-4 bg-amber-50 rounded-xl border border-transparent hover:border-amber-100 transition-all duration-300">
                  <div className="flex items-center mb-3">
                    <div className={`p-2 ${selectedPlatform?.color ?? 'bg-gray-400'} rounded-lg mr-3`}>
                      <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M13.5.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5.67zM11.71 19c-1.78 0-3.22-1.4-3.22-3.14 0-1.62 1.05-2.76 2.81-3.12 1.77-.36 3.6-1.21 4.62-2.58.39 1.29.59 2.65.59 4.04 0 2.65-2.15 4.8-4.8 4.8z" />
                      </svg>
                    </div>
                    <span className="font-semibold text-gray-800">Peak Audience Activity</span>
                  </div>
                  <p className="text-gray-600 text-sm">82% of your audience is active on weekdays</p>
                </div>
              </div>
            </div>

            {/* Quick Actions Footer */}
            <div className="bg-white shadow-lg rounded-2xl border border-gray-100 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="flex flex-wrap gap-3">
                <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors">
                  Schedule Post
                </button>
                <button className="px-4 py-2 bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 rounded-lg font-medium transition-colors">
                  Generate Report
                </button>
                <button className="px-4 py-2 bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 rounded-lg font-medium transition-colors">
                  Compare Platforms
                </button>
                <button className="px-4 py-2 bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 rounded-lg font-medium transition-colors">
                  Export Data
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard