export const APP_CONFIG = {
  NAME: 'InfluenceHub',
  DESCRIPTION: 'Connect Brands with Micro-Influencers',
  URL: 'http://localhost:3000',
  API_URL: 'http://localhost:3000/api',
  
  // Authentication
  AUTH: {
    JWT_SECRET: 'your-secret-key',
    JWT_EXPIRES_IN: '7d',
    REFRESH_TOKEN_EXPIRES_IN: '30d'
  },
  
  // Payment
  PAYMENT: {
    STRIPE_PUBLISHABLE_KEY: '',
    PLATFORM_FEE_PERCENTAGE: 15, // 15% platform fee
    PAYOUT_DELAY_DAYS: 7 // 7 days delay for payouts
  },
  
  // Social Platforms
  PLATFORMS: [
    { id: 'instagram', name: 'Instagram', icon: '📱' },
    { id: 'tiktok', name: 'TikTok', icon: '🎵' },
    { id: 'youtube', name: 'YouTube', icon: '📺' },
    { id: 'twitter', name: 'Twitter', icon: '🐦' }
  ],
  
  // Niches/Categories
  NICHES: [
    'Fashion', 'Beauty', 'Tech', 'Food', 'Travel', 
    'Fitness', 'Gaming', 'Music', 'Art', 'Lifestyle',
    'Sports', 'Business', 'Education', 'Health', 'Parenting'
  ],
  
  // Countries
  COUNTRIES: [
    { code: 'US', name: 'United States' },
    { code: 'CA', name: 'Canada' },
    { code: 'GB', name: 'United Kingdom' },
    { code: 'AU', name: 'Australia' },
    { code: 'DE', name: 'Germany' },
    { code: 'FR', name: 'France' }
  ],
  
  // Languages
  LANGUAGES: [
    { code: 'en', name: 'English' },
    { code: 'es', name: 'Spanish' },
    { code: 'fr', name: 'French' },
    { code: 'de', name: 'German' }
  ],
  
  // Validation
  VALIDATION: {
    PASSWORD_MIN_LENGTH: 8,
    CAMPAIGN_TITLE_MAX_LENGTH: 100,
    CAMPAIGN_BRIEF_MAX_LENGTH: 1000
  },
  
  // Pagination
  PAGINATION: {
    DEFAULT_LIMIT: 12,
    MAX_LIMIT: 100
  },
  
  // File Uploads
  UPLOAD: {
    MAX_FILE_SIZE: 10 * 1024 * 1024, // 10MB
    ALLOWED_IMAGE_TYPES: ['image/jpeg', 'image/png', 'image/webp'],
    ALLOWED_VIDEO_TYPES: ['video/mp4', 'video/webm']
  }
};