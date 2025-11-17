export interface SearchFilters {
  query?: string;
  platform?: string;
  niche?: string;
  minFollowers?: number;
  maxFollowers?: number;
  minEngagement?: number;
  maxEngagement?: number;
  country?: string;
  language?: string;
  minPrice?: number;
  maxPrice?: number;
  sortBy?: 'relevance' | 'engagement' | 'price' | 'price-desc' | 'newest';
  page?: number;
  limit?: number;
}

export const buildSearchQuery = (filters: SearchFilters): any => {
  const query: any = {};
  
  // Text search
  if (filters.query) {
    query.$text = { $search: filters.query };
  }
  
  // Platform filter
  if (filters.platform) {
    query['platforms'] = filters.platform;
  }
  
  // Niche filter
  if (filters.niche) {
    query['niches'] = filters.niche;
  }
  
  // Followers range
  if (filters.minFollowers || filters.maxFollowers) {
    query['followers.count'] = {};
    if (filters.minFollowers) {
      query['followers.count'].$gte = filters.minFollowers;
    }
    if (filters.maxFollowers) {
      query['followers.count'].$lte = filters.maxFollowers;
    }
  }
  
  // Engagement rate range
  if (filters.minEngagement || filters.maxEngagement) {
    query['engagementRate'] = {};
    if (filters.minEngagement) {
      query['engagementRate'].$gte = filters.minEngagement;
    }
    if (filters.maxEngagement) {
      query['engagementRate'].$lte = filters.maxEngagement;
    }
  }
  
  // Country filter
  if (filters.country) {
    query['country'] = filters.country;
  }
  
  // Language filter
  if (filters.language) {
    query['language'] = filters.language;
  }
  
  // Price range
  if (filters.minPrice || filters.maxPrice) {
    query['pricing.packages.price'] = {};
    if (filters.minPrice) {
      query['pricing.packages.price'].$gte = filters.minPrice;
    }
    if (filters.maxPrice) {
      query['pricing.packages.price'].$lte = filters.maxPrice;
    }
  }
  
  return query;
};

export const buildSortCriteria = (sortBy: string = 'relevance'): any => {
  switch (sortBy) {
    case 'engagement':
      return { engagementRate: -1 };
    case 'price':
      return { 'pricing.packages.price': 1 };
    case 'price-desc':
      return { 'pricing.packages.price': -1 };
    case 'newest':
      return { createdAt: -1 };
    case 'relevance':
    default:
      return { score: { $meta: 'textScore' } };
  }
};