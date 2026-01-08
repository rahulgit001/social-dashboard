import React from 'react'

const ProgressBar = ({
  label = '',
  value = 0,
  max = 100,
  color = 'bg-blue-500'
}) => {
  // ✅ Ensure numbers
  const safeValue = Number(value) || 0
  const safeMax = Number(max) || 1

  const percentage = Math.min(
    100,
    Math.max((safeValue / safeMax) * 100, 0)
  )

  return (
    <div className="space-y-2">
      <div className="flex justify-between text-sm">
        <span className="text-gray-600">{label}</span>
        <span className="font-medium">
          {safeValue.toLocaleString()}
        </span>
      </div>

      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
        <div
          className={`h-full ${color} rounded-full transition-all duration-1000 ease-out`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}

export default ProgressBar
