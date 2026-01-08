import React from 'react'

const Sidebar = ({ platforms, selectedPlatform, onPlatformChange, isLoading }) => {
  // Social media icons with perfect SVG paths
  const socialIcons = {
    dashboard: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6",
    facebook: "M18.77 7.46H14.5v-1.9c0-.9.6-1.1 1-1.1h3V.5h-4.33C10.24.5 9.5 3.44 9.5 5.32v2.15h-3v4h3v12h5v-12h3.85l.42-4z",
    twitter: "M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.213c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z",
    instagram: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z",
    linkedin: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
    github: "M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z",
    youtube: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
    portfolio: "M19 21V5a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5m-4 0h4",
    tiktok: "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.22-2.24 1.34-4.29 3.12-5.48 1.14-.78 2.55-1.23 3.97-1.28.15-.02.3-.02.45-.02 0 1.01-.01 2.02 0 3.03-.98-.01-1.97.27-2.81.81-.67.43-1.21 1.04-1.55 1.77-.26.58-.36 1.22-.32 1.86.07 1.24.78 2.38 1.83 3.04.69.44 1.51.69 2.34.71.46.01.91-.06 1.35-.17.65-.17 1.24-.52 1.71-1 .01-.98.02-1.96.01-2.94V7.39h2.67c.03 1.35.46 2.67 1.21 3.81.34.51.76.97 1.24 1.36.72.58 1.57 1 2.47 1.23.31.08.63.13.95.16v-4.03c-1.44.03-2.89-.32-4.2-.95-.6-.28-1.15-.64-1.65-1.07-.01-.98-.02-1.96-.01-2.94V.02z",
    whatsapp: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.149-.67.149-.198.297-.767.967-.94 1.165-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.149-.173.198-.297.298-.495.099-.198.05-.371-.025-.521-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.76.982.998-3.675-.236-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.826 9.826 0 012.9 6.994c-.004 5.45-4.438 9.88-9.885 9.88m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.333.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.333 11.893-11.893 0-3.18-1.262-6.177-3.553-8.44",
    snapchat: "M18 8.5c0 2.5-2 4.5-4.5 4.5S9 11 9 8.5 11 4 13.5 4 18 6 18 8.5m-4.5-2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 9c-3.6 0-6.6-2-8-5 .7 1 1.8 1.8 3 2.3-.4.8-.6 1.6-.6 2.5 0 2.2 1.8 4 4 4s4-1.8 4-4c0-.9-.2-1.7-.6-2.5 1.2-.5 2.3-1.3 3-2.3-1.4 3-4.4 5-8 5z"
  }

  const navigationItems = [
    { id: 'dashboard', name: 'Dashboard', icon: socialIcons.dashboard },
    { id: 'facebook', name: 'Facebook', icon: socialIcons.facebook, color: 'bg-blue-600' },
    { id: 'twitter', name: 'Twitter', icon: socialIcons.twitter, color: 'bg-blue-400' },
    { id: 'instagram', name: 'Instagram', icon: socialIcons.instagram, color: 'bg-pink-500' },
    { id: 'linkedin', name: 'LinkedIn', icon: socialIcons.linkedin, color: 'bg-blue-700' },
    { id: 'github', name: 'GitHub', icon: socialIcons.github, color: 'bg-gray-800' },
    { id: 'youtube', name: 'YouTube', icon: socialIcons.youtube, color: 'bg-red-600' },
    { id: 'tiktok', name: 'TikTok', icon: socialIcons.tiktok, color: 'bg-black' },
    { id: 'whatsapp', name: 'WhatsApp', icon: socialIcons.whatsapp, color: 'bg-green-500' },
    { id: 'snapchat', name: 'Snapchat', icon: socialIcons.snapchat, color: 'bg-yellow-400' },
    { id: 'portfolio', name: 'Portfolio', icon: socialIcons.portfolio },
  ]

  const handleItemClick = (itemId) => {
    if (itemId === 'dashboard') {
      // Handle dashboard click - could show combined view
      console.log('Dashboard clicked')
      onPlatformChange('facebook') // Default to Facebook for now
    } else {
      onPlatformChange(itemId)
    }
  }

  return (
    <div className="w-90 min-h-screen bg-gray-900 text-white p-6 flex flex-col">
      {/* User Profile Section */}
      <div className="text-center mb-4">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 mx-auto flex items-center justify-center shadow-lg">
          <span className="text-2xl font-bold">RK</span>
        </div>
        <h2 className="mt-4 text-xl font-bold">Rahul Kumar</h2>
        <p className="text-sm text-gray-400">Frontend Developer</p>
        
        {/* Status Indicator */}
        <div className="mt-2 flex items-center justify-center">
          <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
          <span className="text-xs text-green-400">Online</span>
        </div>
      </div>

      {/* User Stats */}
      <div className="bg-gray-800 rounded-xl p-2 mb-4">
        <div className="flex justify-between mb-2">
          <span className="text-sm text-gray-400">Profile Score</span>
          <span className="text-sm font-medium">85%</span>
        </div>
        <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full w-4/5"></div>
        </div>
        
        <div className="grid grid-cols-3 gap-2 mt-4">
          <div className="text-center">
            <div className="text-lg font-bold">24</div>
            <div className="text-xs text-gray-400">Projects</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold">1.2k</div>
            <div className="text-xs text-gray-400">Followers</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold">48</div>
            <div className="text-xs text-gray-400">Following</div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="space-y-0 flex-1">
        <div className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
          Main
        </div>
        
        {navigationItems.slice(0, 1).map((item) => (
          <button
            key={item.id}
            onClick={() => handleItemClick(item.id)}
            className={`w-full flex items-center px-4 py-3 rounded-xl transition-all duration-200 ${
              selectedPlatform.id === item.id || item.id === 'dashboard'
                ? 'bg-blue-600 text-white shadow-lg'
                : 'hover:bg-gray-800 text-gray-300'
            }`}
          >
            <div className={`p-2 rounded-lg ${
              selectedPlatform.id === item.id || item.id === 'dashboard' 
                ? 'bg-white/20' 
                : item.color || 'bg-gray-700'
            }`}>
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
              </svg>
            </div>
            <span className="ml-3 font-medium">{item.name}</span>
            
            {selectedPlatform.id === item.id && (
              <div className="ml-auto">
                <div className="w-2 h-2 bg-blue-300 rounded-full animate-pulse"></div>
              </div>
            )}
          </button>
        ))}

        <div className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider mt-4">
          Social Media
        </div>

        {navigationItems.slice(1, -1).map((item) => (
          <button
            key={item.id}
            onClick={() => handleItemClick(item.id)}
            disabled={isLoading}
            className={`w-full flex items-center px-4 py-3 rounded-xl transition-all duration-200 ${
              selectedPlatform.id === item.id
                ? `${item.color} text-white shadow-lg transform scale-[1.02]`
                : 'hover:bg-gray-800 text-gray-300'
            } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <div className={`p-2 rounded-lg ${selectedPlatform.id === item.id ? 'bg-white/20' : item.color}`}>
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d={item.icon} />
              </svg>
            </div>
            <span className="ml-3 font-medium">{item.name}</span>
            
            {/* Notification badge for some items */}
            {['facebook', 'instagram', 'whatsapp'].includes(item.id) && (
              <div className="ml-auto">
                <div className={`text-xs font-bold px-2 py-1 rounded-full ${
                  selectedPlatform.id === item.id 
                    ? 'bg-white text-blue-600' 
                    : 'bg-red-500 text-white'
                }`}>
                  {item.id === 'facebook' ? '3' : item.id === 'instagram' ? '5' : '12'}
                </div>
              </div>
            )}
            
            {selectedPlatform.id === item.id && !['facebook', 'instagram', 'whatsapp'].includes(item.id) && (
              <div className="ml-auto">
                <div className="animate-pulse flex space-x-1">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
              </div>
            )}
          </button>
        ))}

        <div className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider mt-4">
          Other
        </div>

        {navigationItems.slice(-1).map((item) => (
          <button
            key={item.id}
            onClick={() => handleItemClick(item.id)}
            className="w-full flex items-center px-4 py-3 rounded-xl hover:bg-gray-800 text-gray-300 transition-all duration-200"
          >
            <div className="p-2 rounded-lg bg-gradient-to-br from-orange-500 to-red-500">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
              </svg>
            </div>
            <span className="ml-3 font-medium">{item.name}</span>
          </button>
        ))}
      </nav>

      {/* Quick Stats */}
      <div className="mt-8 pt-6 border-t border-gray-800">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm text-gray-400">Daily Engagement</span>
          <span className="text-sm font-medium text-green-400">+12%</span>
        </div>
        <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-green-500 to-teal-400 rounded-full w-3/4 animate-pulse"></div>
        </div>
        
        <div className="flex justify-between mt-4">
          <div className="text-center">
            <div className="text-xs text-gray-400">Posts</div>
            <div className="text-sm font-bold">128</div>
          </div>
          <div className="text-center">
            <div className="text-xs text-gray-400">Likes</div>
            <div className="text-sm font-bold">2.4k</div>
          </div>
          <div className="text-center">
            <div className="text-xs text-gray-400">Shares</div>
            <div className="text-sm font-bold">348</div>
          </div>
        </div>
      </div>

      {/* Theme Toggle */}
      <div className="mt-6 pt-6 border-t border-gray-800">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-400">Dark Mode</span>
          <div className="relative">
            <div className="w-12 h-6 bg-gray-700 rounded-full">
              <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transform translate-x-6 transition-transform"></div>
            </div>
          </div>
        </div>
        
        {/* User Quick Action */}
        <button className="w-full mt-4 flex items-center justify-center px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl hover:opacity-90 transition-opacity">
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          <span>New Post</span>
        </button>
      </div>
    </div>
  )
}

export default Sidebar