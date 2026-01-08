import React from 'react'
import ProgressBar from './ProgressBar'

const ProfileCard = ({ profile = {}, platformColor = 'bg-gray-500' }) => {
  return (
    <div className="bg-white shadow rounded-xl p-6">
      <div className="flex items-center">
        <div className={`w-16 h-16 ${platformColor} rounded-xl flex items-center justify-center`}>
          <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z" />
          </svg>
        </div>
        <div className="ml-4">
          <h3 className="text-xl font-bold text-gray-800">{profile.name || 'N/A'}</h3>
          <p className="text-gray-500">{profile.username || 'N/A'}</p>
        </div>
      </div>
      <div className="mt-6">
        <p className="text-gray-600">{profile.description || 'No description available'}</p>
        <div className="mt-6 grid grid-cols-2 gap-4">
          <div className="space-y-3">
            <div>
              <p className="text-sm text-gray-500">Joined</p>
              <p className="font-medium">{profile.joined || 'N/A'}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Website</p>
              <a href={`https://${profile.website}`} className="font-medium text-blue-500 hover:underline">
                {profile.website || 'N/A'}
              </a>
            </div>
          </div>
          <div className="space-y-3">
            <div>
              <p className="text-sm text-gray-500">Avg. Posts/Day</p>
              <p className="font-medium">{profile.postsPerDay || 0}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Avg. Engagement</p>
              <div className="flex items-center">
                <span className="font-medium">{((profile.avgLikes || 0) + (profile.avgComments || 0)) / 100}</span>
                <span className="ml-2 text-sm text-gray-500">per post</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-8">
        <h4 className="font-medium text-gray-700 mb-3">Activity Distribution</h4>
        <div className="space-y-3">
          <ProgressBar label="Likes" value={profile.avgLikes || 0} max={5000} color="bg-green-500" />
          <ProgressBar label="Comments" value={profile.avgComments || 0} max={500} color="bg-blue-500" />
          <ProgressBar label="Shares" value={(profile.avgLikes || 0) * 0.3} max={1500} color="bg-purple-500" />
        </div>
      </div>
    </div>
  )
}

export default ProfileCard
