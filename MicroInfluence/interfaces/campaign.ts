export interface Campaign {
  campaignId: string;
  brandId: string;
  title: string;
  brief: string;
  objective: 'awareness' | 'traffic' | 'sales';
  targetAudience: TargetAudience;
  budget: number;
  timeline: Timeline;
  applications: Application[];
  hiredInfluencers: HiredInfluencer[];
  orders: string[]; // orderId references
  status: 'draft' | 'active' | 'completed' | 'cancelled';
  createdAt: Date;
  updatedAt: Date;
}

export interface TargetAudience {
  demographics: Demographics;
  interests: string[];
  location: string[];
}

export interface Demographics {
  ageRanges: string[];
  gender: 'male' | 'female' | 'all';
  incomeLevel?: string[];
}

export interface Timeline {
  start: Date;
  end: Date;
}

export interface Application {
  influencerId: string;
  packageId: string;
  message: string;
  appliedAt: Date;
  status: 'pending' | 'accepted' | 'rejected';
}

export interface HiredInfluencer {
  influencerId: string;
  packageId: string;
  orderId: string;
  hiredAt: Date;
}

export interface Order {
  orderId: string;
  campaignId: string;
  buyerId: string;
  sellerId: string;
  packageId: string;
  price: number;
  commission: number;
  escrowStatus: 'pending' | 'paid' | 'released' | 'refunded';
  milestones: Milestone[];
  status: 'pending' | 'active' | 'delivered' | 'review' | 'completed' | 'disputed' | 'refunded';
  messages: string[]; // message thread reference
  deliveryUrl?: string;
  revisions: Revision[];
  createdAt: Date;
  completedAt?: Date;
}

export interface Milestone {
  name: string;
  amount: number;
  dueDate: Date;
  status: 'pending' | 'completed';
}

export interface Revision {
  requestId: string;
  reason: string;
  requestedAt: Date;
  resolvedAt?: Date;
}