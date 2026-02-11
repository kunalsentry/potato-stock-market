export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  createdAt: Date;
}

export interface Transaction {
  id: string;
  fromUserId: string;
  toUserId: string;
  amount: number;
  timestamp: Date;
  isReflexGift: boolean;
  reflexOfTransactionId?: string;
}

export interface PotatoBalance {
  userId: string;
  balance: number;
  totalGifted: number;
  totalReceived: number;
}

export interface LeaderboardEntry {
  user: User;
  balance: number;
}

export interface GiftingLeaderboardEntry {
  user: User;
  totalGifted: number;
}
