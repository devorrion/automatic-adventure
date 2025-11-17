export interface InfluencerProfile {
  userId: string;
  handle: string;
  bio: string;
  bannerUrl?: string;
  niches: string[];
  platforms: string[];
  followers: FollowerCount[];
  engagementRate: number;
  avgViews: number;
  audienceDemographics: AudienceDemographics;
  portfolio: MediaItem[];
  pricing: Pricing;
  responseRate: number;
  tags: string[];
  verificationStatus: 'pending' | 'verified' | 'rejected';
  createdAt: Date;
}

export interface FollowerCount {
  platform: string;
  count: number;
  lastUpdated: Date;
}

export interface AudienceDemographics {
  ageRanges: AgeRange[];
  gender: GenderDistribution;
  countries: CountryDistribution[];
}

export interface AgeRange {
  range: string;
  percentage: number;
}

export interface GenderDistribution {
  male: number;
  female: number;
  other?: number;
}

export interface CountryDistribution {
  name: string;
  percentage: number;
}

export interface MediaItem {
  mediaUrl: string;
  type: 'image' | 'video';
  metrics?: MediaMetrics;
}

export interface MediaMetrics {
  views?: number;
  likes?: number;
  comments?: number;
}

export interface Pricing {
  packages: Package[];
}

export interface Package {
  name: string;
  price: number;
  deliveryDays: number;
  revisions: number;
  addons?: Addon[];
}

export interface Addon {
  name: string;
  price: number;
  description: string;
}