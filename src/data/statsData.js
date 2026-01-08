export const generateStats = (platformId) => {
    const baseStats = {
      facebook: {
        monthlyVisitors: 245000,
        bounceRate: 42,
        avgSession: '4:30',
        conversionRate: 3.2
      },
      twitter: {
        monthlyVisitors: 189000,
        bounceRate: 38,
        avgSession: '3:45',
        conversionRate: 2.8
      },
      instagram: {
        monthlyVisitors: 325000,
        bounceRate: 35,
        avgSession: '5:15',
        conversionRate: 4.1
      },
      linkedin: {
        monthlyVisitors: 125000,
        bounceRate: 45,
        avgSession: '6:20',
        conversionRate: 2.1
      }
    }
    
    return baseStats[platformId] || baseStats.facebook
  }