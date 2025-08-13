// Sample property data for Mumbai - this represents the ideal data structure
// you would need from Square Yards' database

export const mumbaiProperties = [
  {
    id: "prop_001",
    name: "Lodha Park",
    developer: "Lodha Group",
    coordinates: [72.8777, 19.0760], // Worli
    locality: "Worli",
    subLocality: "Lower Parel",
    address: "Lodha Park, Worli, Mumbai",
    
    // Property Details
    projectStatus: "Ready to Move",
    possessionDate: "2023-12-31",
    reraId: "P51700016515",
    totalUnits: 1200,
    soldUnits: 950,
    availableUnits: 250,
    
    // Pricing Data (what you'd get from SY transaction DB)
    avgPricePerSqFt: 45000,
    priceRange: {
      min: 35000,
      max: 65000
    },
    configurations: [
      { type: "2BHK", avgPrice: 2.8, pricePerSqFt: 42000, carpet: 650 },
      { type: "3BHK", avgPrice: 4.2, pricePerSqFt: 46000, carpet: 900 },
      { type: "4BHK", avgPrice: 6.5, pricePerSqFt: 48000, carpet: 1350 }
    ],
    
    // Market Intelligence (your proprietary indices)
    marketHeat: 8.5,
    projectVelocity: 7.8,
    demandScore: 9.2,
    priceAppreciation: {
      "1year": 12.5,
      "3year": 28.3,
      "5year": 45.8
    },
    
    // Recent Transactions (last 6 months)
    recentTransactions: 67,
    avgSellingTime: 45, // days
    
    // Developer Data
    developerRating: 4.5,
    completionHistory: "96%", // on-time completion rate
    
    // Amenities & Features
    amenities: ["Swimming Pool", "Gym", "Club House", "Security", "Parking"],
    nearbyMetro: "Lower Parel Station - 0.8km",
    
    // For heatmap visualization
    searchVolume: 1250, // monthly searches
    inquiryRate: 8.2, // inquiries per listing
    siteVisitRatio: 0.35 // site visits per inquiry
  },
  
  {
    id: "prop_002",
    name: "Oberoi Esquire",
    developer: "Oberoi Realty",
    coordinates: [72.8333, 19.0330], // Goregaon East
    locality: "Goregaon East",
    subLocality: "Malad Link Road",
    address: "Oberoi Esquire, Goregaon East, Mumbai",
    
    projectStatus: "Under Construction",
    possessionDate: "2025-06-30",
    reraId: "P51700017823",
    totalUnits: 800,
    soldUnits: 520,
    availableUnits: 280,
    
    avgPricePerSqFt: 18500,
    priceRange: {
      min: 15000,
      max: 22000
    },
    configurations: [
      { type: "1BHK", avgPrice: 0.95, pricePerSqFt: 17500, carpet: 450 },
      { type: "2BHK", avgPrice: 1.4, pricePerSqFt: 18200, carpet: 650 },
      { type: "3BHK", avgPrice: 2.1, pricePerSqFt: 19000, carpet: 950 }
    ],
    
    marketHeat: 6.8,
    projectVelocity: 6.2,
    demandScore: 7.5,
    priceAppreciation: {
      "1year": 8.2,
      "3year": 18.7,
      "5year": 32.1
    },
    
    recentTransactions: 34,
    avgSellingTime: 68,
    
    developerRating: 4.8,
    completionHistory: "98%",
    
    amenities: ["Swimming Pool", "Gym", "Garden", "Security", "Parking"],
    nearbyMetro: "Goregaon Station - 1.2km",
    
    searchVolume: 890,
    inquiryRate: 6.8,
    siteVisitRatio: 0.28
  },
  
  {
    id: "prop_003",
    name: "Hiranandani Fortune City",
    developer: "Hiranandani Group",
    coordinates: [72.8697, 19.2183], // Panvel
    locality: "Panvel",
    subLocality: "Khanda Colony",
    address: "Hiranandani Fortune City, Panvel, Navi Mumbai",
    
    projectStatus: "Ready to Move",
    possessionDate: "2023-03-31",
    reraId: "P52000008945",
    totalUnits: 2500,
    soldUnits: 2100,
    availableUnits: 400,
    
    avgPricePerSqFt: 8500,
    priceRange: {
      min: 7500,
      max: 12000
    },
    configurations: [
      { type: "1BHK", avgPrice: 0.45, pricePerSqFt: 8200, carpet: 400 },
      { type: "2BHK", avgPrice: 0.72, pricePerSqFt: 8500, carpet: 650 },
      { type: "3BHK", avgPrice: 1.1, pricePerSqFt: 9200, carpet: 950 }
    ],
    
    marketHeat: 9.1,
    projectVelocity: 8.5,
    demandScore: 8.9,
    priceAppreciation: {
      "1year": 15.3,
      "3year": 35.2,
      "5year": 68.5
    },
    
    recentTransactions: 145,
    avgSellingTime: 32,
    
    developerRating: 4.6,
    completionHistory: "94%",
    
    amenities: ["Swimming Pool", "Gym", "Club House", "Mall", "School", "Hospital"],
    nearbyMetro: "Panvel Station - 2.5km",
    
    searchVolume: 2100,
    inquiryRate: 12.5,
    siteVisitRatio: 0.45
  },
  
  {
    id: "prop_004",
    name: "Godrej Emerald",
    developer: "Godrej Properties",
    coordinates: [72.8258, 19.1270], // Thane
    locality: "Thane West",
    subLocality: "Ghodbunder Road",
    address: "Godrej Emerald, Ghodbunder Road, Thane",
    
    projectStatus: "Under Construction",
    possessionDate: "2024-12-31",
    reraId: "P51700019234",
    totalUnits: 950,
    soldUnits: 680,
    availableUnits: 270,
    
    avgPricePerSqFt: 12500,
    priceRange: {
      min: 11000,
      max: 15000
    },
    configurations: [
      { type: "1BHK", avgPrice: 0.65, pricePerSqFt: 12000, carpet: 450 },
      { type: "2BHK", avgPrice: 1.05, pricePerSqFt: 12500, carpet: 700 },
      { type: "3BHK", avgPrice: 1.6, pricePerSqFt: 13200, carpet: 1000 }
    ],
    
    marketHeat: 7.4,
    projectVelocity: 7.1,
    demandScore: 8.0,
    priceAppreciation: {
      "1year": 9.8,
      "3year": 22.4,
      "5year": 41.2
    },
    
    recentTransactions: 58,
    avgSellingTime: 55,
    
    developerRating: 4.4,
    completionHistory: "92%",
    
    amenities: ["Swimming Pool", "Gym", "Jogging Track", "Security", "Parking"],
    nearbyMetro: "Thane Station - 3.8km",
    
    searchVolume: 1350,
    inquiryRate: 9.2,
    siteVisitRatio: 0.32
  },
  
  {
    id: "prop_005",
    name: "Tata Housing Primanti",
    developer: "Tata Housing",
    coordinates: [72.8560, 19.1197], // Powai
    locality: "Powai",
    subLocality: "Sector 72",
    address: "Tata Primanti, Powai, Mumbai",
    
    projectStatus: "Ready to Move",
    possessionDate: "2022-08-31",
    reraId: "P51700012456",
    totalUnits: 650,
    soldUnits: 580,
    availableUnits: 70,
    
    avgPricePerSqFt: 25000,
    priceRange: {
      min: 22000,
      max: 30000
    },
    configurations: [
      { type: "2BHK", avgPrice: 1.8, pricePerSqFt: 24000, carpet: 750 },
      { type: "3BHK", avgPrice: 2.8, pricePerSqFt: 25500, carpet: 1100 },
      { type: "4BHK", avgPrice: 4.2, pricePerSqFt: 27000, carpet: 1550 }
    ],
    
    marketHeat: 8.0,
    projectVelocity: 7.5,
    demandScore: 8.3,
    priceAppreciation: {
      "1year": 11.2,
      "3year": 26.8,
      "5year": 48.9
    },
    
    recentTransactions: 23,
    avgSellingTime: 38,
    
    developerRating: 4.7,
    completionHistory: "95%",
    
    amenities: ["Swimming Pool", "Gym", "Club House", "Security", "Lake View"],
    nearbyMetro: "Powai Station - 1.5km",
    
    searchVolume: 780,
    inquiryRate: 7.1,
    siteVisitRatio: 0.29
  },

  {
    id: "prop_006",
    name: "Mahindra Lifespace Happinest",
    developer: "Mahindra Lifespace",
    coordinates: [72.8681, 19.2097], // Kalyan
    locality: "Kalyan",
    subLocality: "Palghar East",
    address: "Mahindra Happinest, Kalyan, Mumbai",
    
    projectStatus: "Under Construction",
    possessionDate: "2025-03-31",
    reraId: "P51700020156",
    totalUnits: 1800,
    soldUnits: 1200,
    availableUnits: 600,
    
    avgPricePerSqFt: 6200,
    priceRange: {
      min: 5500,
      max: 7500
    },
    configurations: [
      { type: "1BHK", avgPrice: 0.32, pricePerSqFt: 6000, carpet: 380 },
      { type: "2BHK", avgPrice: 0.52, pricePerSqFt: 6200, carpet: 580 },
      { type: "3BHK", avgPrice: 0.78, pricePerSqFt: 6500, carpet: 850 }
    ],
    
    marketHeat: 9.3,
    projectVelocity: 8.8,
    demandScore: 9.5,
    priceAppreciation: {
      "1year": 18.5,
      "3year": 42.3,
      "5year": 78.2
    },
    
    recentTransactions: 156,
    avgSellingTime: 25,
    
    developerRating: 4.3,
    completionHistory: "89%",
    
    amenities: ["Swimming Pool", "Gym", "Playground", "Security", "Shopping Complex"],
    nearbyMetro: "Kalyan Station - 2.2km",
    
    searchVolume: 2800,
    inquiryRate: 15.2,
    siteVisitRatio: 0.52
  },

  {
    id: "prop_007",
    name: "Shapoorji Pallonji Imperial",
    developer: "Shapoorji Pallonji",
    coordinates: [72.8947, 19.0825], // Tardeo
    locality: "Tardeo",
    subLocality: "Haji Ali",
    address: "SP Imperial, Tardeo, Mumbai",
    
    projectStatus: "Ready to Move",
    possessionDate: "2023-09-30",
    reraId: "P51700018934",
    totalUnits: 420,
    soldUnits: 380,
    availableUnits: 40,
    
    avgPricePerSqFt: 55000,
    priceRange: {
      min: 48000,
      max: 75000
    },
    configurations: [
      { type: "3BHK", avgPrice: 5.2, pricePerSqFt: 52000, carpet: 1000 },
      { type: "4BHK", avgPrice: 8.5, pricePerSqFt: 56000, carpet: 1520 },
      { type: "5BHK", avgPrice: 12.8, pricePerSqFt: 64000, carpet: 2000 }
    ],
    
    marketHeat: 7.8,
    projectVelocity: 6.9,
    demandScore: 8.1,
    priceAppreciation: {
      "1year": 9.8,
      "3year": 23.4,
      "5year": 41.7
    },
    
    recentTransactions: 18,
    avgSellingTime: 52,
    
    developerRating: 4.6,
    completionHistory: "93%",
    
    amenities: ["Swimming Pool", "Gym", "Concierge", "Security", "Sea View", "Helipad"],
    nearbyMetro: "Haji Ali Station - 0.6km",
    
    searchVolume: 420,
    inquiryRate: 4.8,
    siteVisitRatio: 0.22
  },

  {
    id: "prop_008",
    name: "Runwal Twenty One",
    developer: "Runwal Group",
    coordinates: [72.8486, 19.1658], // Mulund
    locality: "Mulund West",
    subLocality: "LBS Marg",
    address: "Runwal Twenty One, Mulund West, Mumbai",
    
    projectStatus: "Under Construction",
    possessionDate: "2024-11-30",
    reraId: "P51700019567",
    totalUnits: 1100,
    soldUnits: 750,
    availableUnits: 350,
    
    avgPricePerSqFt: 14500,
    priceRange: {
      min: 13000,
      max: 17000
    },
    configurations: [
      { type: "1BHK", avgPrice: 0.68, pricePerSqFt: 14000, carpet: 485 },
      { type: "2BHK", avgPrice: 1.12, pricePerSqFt: 14500, carpet: 770 },
      { type: "3BHK", avgPrice: 1.65, pricePerSqFt: 15000, carpet: 1100 }
    ],
    
    marketHeat: 7.6,
    projectVelocity: 7.3,
    demandScore: 8.2,
    priceAppreciation: {
      "1year": 10.5,
      "3year": 24.8,
      "5year": 44.2
    },
    
    recentTransactions: 89,
    avgSellingTime: 48,
    
    developerRating: 4.2,
    completionHistory: "91%",
    
    amenities: ["Swimming Pool", "Gym", "Garden", "Security", "Community Hall"],
    nearbyMetro: "Mulund Station - 1.8km",
    
    searchVolume: 1450,
    inquiryRate: 10.2,
    siteVisitRatio: 0.38
  }
];

// Market analytics data for different localities
export const marketAnalytics = {
  "Worli": {
    avgPricePerSqFt: 42000,
    priceGrowth: "12.5%",
    totalProjects: 15,
    activeProjects: 8,
    absorption: "85%",
    marketHeat: 8.5
  },
  "Goregaon East": {
    avgPricePerSqFt: 16500,
    priceGrowth: "8.2%",
    totalProjects: 45,
    activeProjects: 22,
    absorption: "72%",
    marketHeat: 6.8
  },
  "Panvel": {
    avgPricePerSqFt: 9200,
    priceGrowth: "15.3%",
    totalProjects: 78,
    activeProjects: 35,
    absorption: "91%",
    marketHeat: 9.1
  },
  "Thane West": {
    avgPricePerSqFt: 13800,
    priceGrowth: "9.8%",
    totalProjects: 32,
    activeProjects: 18,
    absorption: "76%",
    marketHeat: 7.4
  },
  "Powai": {
    avgPricePerSqFt: 26500,
    priceGrowth: "11.2%",
    totalProjects: 12,
    activeProjects: 5,
    absorption: "88%",
    marketHeat: 8.0
  },
  "Kalyan": {
    avgPricePerSqFt: 6800,
    priceGrowth: "18.5%",
    totalProjects: 95,
    activeProjects: 48,
    absorption: "94%",
    marketHeat: 9.3
  },
  "Tardeo": {
    avgPricePerSqFt: 58000,
    priceGrowth: "9.8%",
    totalProjects: 8,
    activeProjects: 3,
    absorption: "82%",
    marketHeat: 7.8
  },
  "Mulund West": {
    avgPricePerSqFt: 15200,
    priceGrowth: "10.5%",
    totalProjects: 28,
    activeProjects: 14,
    absorption: "79%",
    marketHeat: 7.6
  },
  "Bandra West": {
    avgPricePerSqFt: 35000,
    priceGrowth: "11.8%",
    totalProjects: 22,
    activeProjects: 12,
    absorption: "88%",
    marketHeat: 8.7
  },
  "Andheri West": {
    avgPricePerSqFt: 18500,
    priceGrowth: "9.5%",
    totalProjects: 67,
    activeProjects: 28,
    absorption: "82%",
    marketHeat: 7.9
  }
};