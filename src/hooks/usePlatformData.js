import { useState, useEffect } from 'react'
import { socialPlatforms, getPlatformById } from '../data/socialData'
import { generateStats } from '../data/statsData'

export const usePlatformData = () => {
  const [selectedPlatform, setSelectedPlatform] = useState(socialPlatforms[0])
  const [platformStats, setPlatformStats] = useState(generateStats('facebook'))
  const [isLoading, setIsLoading] = useState(false)

  const handlePlatformChange = (platformId) => {
    setIsLoading(true)
    
    // Simulate API call delay
    setTimeout(() => {
      const platform = getPlatformById(platformId)
      setSelectedPlatform(platform)
      setPlatformStats(generateStats(platformId))
      setIsLoading(false)
    }, 300)
  }

  useEffect(() => {
    // Initialize with Facebook data
    setSelectedPlatform(getPlatformById('facebook'))
    setPlatformStats(generateStats('facebook'))
  }, [])

  return {
    selectedPlatform,
    platformStats,
    isLoading,
    handlePlatformChange,
    socialPlatforms
  }
}