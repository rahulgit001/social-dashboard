// src/data/socialData.js

export const socialPlatforms = [
    {
      id: 'github',
      name: 'GitHub',
      color: 'bg-gray-800',
      icon: 'M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387...',
      stats: {
        followers: 8500,
        growth: 8.2,
        engagement: 1.5,
        reach: 45000
      },
      profile: {
        username: '@rahulkumar',
        name: 'Rahul Kumar',
        description: 'Frontend Developer | React Specialist | Open Source Contributor',
        joined: 'January 2018',
        website: 'github.com/rahulkumar',
        repos: 42,
        stars: 1280,
        contributions: 1560
      },
      chartData: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        followers: [6500, 7000, 7200, 7500, 8000, 8500],
        engagement: [1.2, 1.3, 1.4, 1.4, 1.5, 1.5],
        reach: [38000, 40000, 42000, 43000, 44000, 45000]
      }
    },
  
    {
      id: 'youtube',
      name: 'YouTube',
      color: 'bg-red-600',
      icon: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136...',
      stats: {
        followers: 12500,
        growth: 15.8,
        engagement: 3.2,
        reach: 95000
      },
      profile: {
        username: '@RahulKumarTech',
        name: 'Rahul Kumar Tech',
        description: 'Web Development Tutorials & Tech Reviews',
        joined: 'March 2019',
        website: 'youtube.com/c/RahulKumarTech',
        subscribers: 12500,
        videos: 86,
        totalViews: 450000
      },
      chartData: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        followers: [9000, 9500, 10000, 10500, 11500, 12500],
        engagement: [2.8, 3.0, 3.1, 3.1, 3.2, 3.2],
        reach: [70000, 75000, 80000, 85000, 90000, 95000]
      }
    },
  
    {
      id: 'tiktok',
      name: 'TikTok',
      color: 'bg-black',
      icon: 'M12.525.02c1.31-.02 2.61-.01 3.91-.02...',
      stats: {
        followers: 32500,
        growth: 25.4,
        engagement: 8.7,
        reach: 185000
      },
      profile: {
        username: '@rahultech',
        name: 'Rahul Tech Tips',
        description: 'Tech in 60 seconds | Coding tips & tricks',
        joined: 'January 2021',
        website: 'tiktok.com/@rahultech',
        followers: 32500,
        videos: 145,
        totalLikes: 1250000
      },
      chartData: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        followers: [18000, 21000, 24000, 27000, 30000, 32500],
        engagement: [6.5, 7.2, 7.8, 8.2, 8.5, 8.7],
        reach: [120000, 135000, 150000, 165000, 175000, 185000]
      }
    },
  
    {
      id: 'whatsapp',
      name: 'WhatsApp',
      color: 'bg-green-500',
      icon: 'M17.472 14.382c-.297-.149-1.758-.867...',
      stats: {
        followers: 450,
        growth: 5.2,
        engagement: 85.4,
        reach: 1200
      },
      profile: {
        username: '+91 9876543210',
        name: 'Rahul Kumar',
        description: 'Available for freelance projects & consultations',
        joined: 'February 2015',
        phone: '+91 9876543210',
        status: 'Available',
        lastSeen: '2 minutes ago'
      },
      chartData: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
        messages: [45, 52, 48, 56, 62, 38],
        engagement: [82.5, 84.2, 83.7, 85.1, 86.3, 85.4],
        reach: [1100, 1150, 1120, 1180, 1200, 1200]
      }
    },
  
    {
      id: 'snapchat',
      name: 'Snapchat',
      color: 'bg-yellow-400',
      icon: 'M18 8.5c0 2.5-2 4.5-4.5 4.5...',
      stats: {
        followers: 2800,
        growth: 12.8,
        engagement: 45.2,
        reach: 12500
      },
      profile: {
        username: '@rahul.snap',
        name: 'Rahul',
        description: 'Daily tech stories & behind the scenes',
        joined: 'June 2020',
        snapScore: 12540,
        streak: 156,
        bestFriends: ['@techguru', '@coderlife']
      },
      chartData: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        followers: [1800, 2000, 2200, 2400, 2600, 2800],
        engagement: [38.5, 40.2, 42.7, 43.8, 44.5, 45.2],
        reach: [9500, 10200, 10800, 11500, 12000, 12500]
      }
    }
  ];
  
  // ✅ REQUIRED helper (fixes your error)
  export const getPlatformById = (id) => {
    return socialPlatforms.find((platform) => platform.id === id);
  };
  