export interface MessageThread {
  threadId: string;
  participants: string[]; // userIds
  messages: Message[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Message {
  messageId: string;
  senderId: string;
  text: string;
  attachments: Attachment[];
  createdAt: Date;
  readBy: string[]; // userIds who have read the message
}

export interface Attachment {
  attachmentId: string;
  url: string;
  type: 'image' | 'video' | 'document';
  filename: string;
  size: number; // in bytes
}

export interface Payment {
  paymentId: string;
  orderId: string;
  buyerId: string;
  sellerId: string;
  amount: number;
  fee: number;
  stripeChargeId?: string;
  payoutStatus: 'pending' | 'processed' | 'failed';
  createdAt: Date;
  processedAt?: Date;
}

export interface Review {
  reviewId: string;
  orderId: string;
  reviewerId: string;
  revieweeId: string;
  rating: number; // 1-5
  text: string;
  createdAt: Date;
}