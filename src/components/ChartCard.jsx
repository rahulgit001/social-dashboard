import React, { useEffect, useRef } from 'react'

const ChartCard = ({ chartData = {}, platformColor = 'bg-blue-500' }) => {
  const canvasRef = useRef(null)

  // Safe defaults
  const followers = chartData.followers ?? []
  const labels = chartData.labels ?? []

  // Fallback color
  const lineColor = platformColor.includes('bg-') ? platformColor.replace('bg-', '#').replace('-500', '') : '#3b82f6'

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || followers.length === 0 || labels.length === 0) return

    const ctx = canvas.getContext('2d')
    const width = canvas.width
    const height = canvas.height

    // Clear canvas
    ctx.clearRect(0, 0, width, height)

    // Draw grid
    ctx.strokeStyle = '#e5e7eb'
    ctx.lineWidth = 1
    for (let i = 0; i <= 5; i++) {
      const y = height * 0.1 + i * height * 0.18
      ctx.beginPath()
      ctx.moveTo(40, y)
      ctx.lineTo(width - 20, y)
      ctx.stroke()
    }

    // Draw followers line
    const maxFollowers = Math.max(...followers)
    ctx.beginPath()
    ctx.strokeStyle = lineColor
    ctx.lineWidth = 3

    followers.forEach((value, index) => {
      const x = 40 + (index * (width - 60) / (followers.length - 1))
      const y = height * 0.9 - ((value / maxFollowers) * height * 0.7)

      if (index === 0) {
        ctx.moveTo(x, y)
      } else {
        ctx.lineTo(x, y)
      }

      // Draw data point
      ctx.fillStyle = lineColor
      ctx.beginPath()
      ctx.arc(x, y, 5, 0, Math.PI * 2)
      ctx.fill()
    })
    ctx.stroke()

    // Draw labels
    ctx.fillStyle = '#6b7280'
    ctx.font = '12px Inter'
    labels.forEach((label, index) => {
      const x = 40 + (index * (width - 60) / (followers.length - 1))
      ctx.fillText(label, x - 10, height - 10)
    })
  }, [followers, labels, lineColor])

  // Safe stats summary
  const peakFollowers = followers.length > 0 ? Math.max(...followers) : 0
  const totalGrowth =
    followers.length > 1 ? ((followers[followers.length - 1] - followers[0]) / followers[0]) * 100 : 0
  const bestMonthIndex = followers.indexOf(peakFollowers)
  const bestMonth = labels[bestMonthIndex] ?? '-'

  return (
    <div className="bg-white shadow rounded-xl p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-xl font-bold text-gray-800">Growth Analytics</h3>
          <p className="text-gray-500">Last 6 months performance</p>
        </div>
        <div className="flex space-x-4">
          <button className="px-4 py-2 bg-blue-50 text-blue-600 rounded-lg font-medium">Followers</button>
          <button className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg font-medium">Engagement</button>
          <button className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg font-medium">Reach</button>
        </div>
      </div>

      <div className="relative">
        <canvas ref={canvasRef} width={800} height={300} className="w-full h-64" />

        {/* Legend */}
        <div className="mt-6 flex items-center space-x-6">
          <div className="flex items-center">
            <div className={`w-3 h-3 ${platformColor} rounded-full mr-2`}></div>
            <span className="text-gray-600">Followers Growth</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
            <span className="text-gray-600">Engagement Rate</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-purple-500 rounded-full mr-2"></div>
            <span className="text-gray-600">Total Reach</span>
          </div>
        </div>
      </div>

      {/* Stats summary */}
      <div className="mt-8 grid grid-cols-3 gap-6">
        <div className="text-center">
          <p className="text-2xl font-bold text-gray-800">{peakFollowers.toLocaleString()}</p>
          <p className="text-gray-500">Peak Followers</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-gray-800">{totalGrowth.toFixed(1)}%</p>
          <p className="text-gray-500">Total Growth</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-gray-800">{bestMonth}</p>
          <p className="text-gray-500">Best Month</p>
        </div>
      </div>
    </div>
  )
}

export default ChartCard
