import { User, Transaction, PotatoBalance, LeaderboardEntry, GiftingLeaderboardEntry } from "@/lib/types";

export function calculateBalances(
  users: User[],
  transactions: Transaction[]
): Map<string, PotatoBalance> {
  const balances = new Map<string, PotatoBalance>();

  // Initialize all users with 10 potatoes
  users.forEach((user) => {
    balances.set(user.id, {
      userId: user.id,
      balance: 10,
      totalGifted: 0,
      totalReceived: 0,
    });
  });

  // Process transactions chronologically
  const sortedTransactions = [...transactions].sort(
    (a, b) => a.timestamp.getTime() - b.timestamp.getTime()
  );

  sortedTransactions.forEach((tx) => {
    const recipient = balances.get(tx.toUserId);
    if (!recipient) return;

    if (tx.isReflexGift) {
      // Reflex gifts create new potatoes (don't deduct from sender)
      recipient.balance += tx.amount;
      recipient.totalReceived += tx.amount;
    } else {
      // Regular gifts transfer potatoes
      const sender = balances.get(tx.fromUserId);
      if (!sender) return;

      sender.balance -= tx.amount;
      sender.totalGifted += tx.amount;

      recipient.balance += tx.amount;
      recipient.totalReceived += tx.amount;
    }
  });

  return balances;
}

export function getLeaderboard(
  users: User[],
  balances: Map<string, PotatoBalance>,
  limit: number = 10
): LeaderboardEntry[] {
  const entries: LeaderboardEntry[] = users.map((user) => ({
    user,
    balance: balances.get(user.id)?.balance || 0,
  }));

  return entries.sort((a, b) => b.balance - a.balance).slice(0, limit);
}

export function getGiftingLeaderboard(
  users: User[],
  balances: Map<string, PotatoBalance>,
  limit: number = 10
): GiftingLeaderboardEntry[] {
  const entries: GiftingLeaderboardEntry[] = users.map((user) => ({
    user,
    totalGifted: balances.get(user.id)?.totalGifted || 0,
  }));

  return entries
    .sort((a, b) => b.totalGifted - a.totalGifted)
    .slice(0, limit);
}

export function getUserTransactions(
  userId: string,
  transactions: Transaction[]
): Transaction[] {
  return transactions
    .filter((tx) => tx.fromUserId === userId || tx.toUserId === userId)
    .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
}

export function getTotalPotatoesInCirculation(
  balances: Map<string, PotatoBalance>
): number {
  return Array.from(balances.values()).reduce(
    (sum, balance) => sum + balance.balance,
    0
  );
}
