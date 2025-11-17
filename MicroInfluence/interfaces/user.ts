export interface User {
  _id: string;
  name: string;
  email: string;
  role: 'brand' | 'influencer' | 'admin';
  passwordHash: string;
  avatarUrl?: string;
  createdAt: Date;
  lastLogin?: Date;
  verified: boolean;
  profileCompleteScore: number;
  linkedSocial?: SocialAccount[];
  country?: string;
  language?: string;
  bio?: string;
  metricsSnapshot?: UserMetrics;
}

export interface SocialAccount {
  platform: string;
  handle: string;
  socialId: string;
  token?: string;
}

export interface UserMetrics {
  followers: number;
  engagementRate: number;
  avgViews: number;
}