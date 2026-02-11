"use client";

import React, { createContext, useContext, useState, useEffect, useMemo } from "react";
import { User, Transaction, PotatoBalance } from "@/lib/types";
import { USERS } from "@/lib/data/users";
import { TRANSACTIONS as INITIAL_TRANSACTIONS } from "@/lib/data/transactions";
import { calculateBalances } from "@/lib/calculations";
import { generateUUID, getRandomItem } from "@/lib/utils";

interface PotatoContextState {
  currentUser: User;
  allUsers: User[];
  transactions: Transaction[];
  balances: Map<string, PotatoBalance>;
  giftPotatoes: (toUserId: string, amount: number) => Promise<{
    success: boolean;
    reflexGiftTriggered: boolean;
    message: string;
  }>;
  getUserBalance: (userId: string) => number;
  getUserTransactions: (userId: string) => Transaction[];
}

const PotatoContext = createContext<PotatoContextState | undefined>(undefined);

const STORAGE_KEY = "potato_market_transactions";
const CURRENT_USER_KEY = "potato_market_current_user";

export function PotatoProvider({ children }: { children: React.ReactNode }) {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  // Initialize data on mount
  useEffect(() => {
    // Load transactions from localStorage or use initial data
    const storedTransactions = localStorage.getItem(STORAGE_KEY);
    if (storedTransactions) {
      try {
        const parsed = JSON.parse(storedTransactions);
        const withDates = parsed.map((t: any) => ({
          ...t,
          timestamp: new Date(t.timestamp),
        }));
        setTransactions([...INITIAL_TRANSACTIONS, ...withDates]);
      } catch (e) {
        setTransactions(INITIAL_TRANSACTIONS);
      }
    } else {
      setTransactions(INITIAL_TRANSACTIONS);
    }

    // Load or select current user
    const storedUserId = localStorage.getItem(CURRENT_USER_KEY);
    if (storedUserId) {
      const user = USERS.find((u) => u.id === storedUserId);
      if (user) {
        setCurrentUser(user);
      } else {
        // User not found, select random
        const randomUser = getRandomItem(USERS);
        setCurrentUser(randomUser);
        localStorage.setItem(CURRENT_USER_KEY, randomUser.id);
      }
    } else {
      // First time, select random user
      const randomUser = getRandomItem(USERS);
      setCurrentUser(randomUser);
      localStorage.setItem(CURRENT_USER_KEY, randomUser.id);
    }
  }, []);

  // Calculate balances
  const balances = useMemo(() => {
    return calculateBalances(USERS, transactions);
  }, [transactions]);

  // Gift potatoes function
  const giftPotatoes = async (
    toUserId: string,
    amount: number
  ): Promise<{
    success: boolean;
    reflexGiftTriggered: boolean;
    message: string;
  }> => {
    if (!currentUser) {
      return { success: false, reflexGiftTriggered: false, message: "No user logged in" };
    }

    const currentBalance = balances.get(currentUser.id)?.balance || 0;

    if (currentBalance < amount) {
      return {
        success: false,
        reflexGiftTriggered: false,
        message: `Insufficient potatoes! You have ${currentBalance}, need ${amount}`,
      };
    }

    if (amount <= 0) {
      return {
        success: false,
        reflexGiftTriggered: false,
        message: "Amount must be positive",
      };
    }

    if (toUserId === currentUser.id) {
      return {
        success: false,
        reflexGiftTriggered: false,
        message: "Cannot gift to yourself",
      };
    }

    // Create main transaction
    const mainTransaction: Transaction = {
      id: generateUUID(),
      fromUserId: currentUser.id,
      toUserId,
      amount,
      timestamp: new Date(),
      isReflexGift: false,
    };

    // Roll for reflex gift (30% chance)
    const reflexTriggered = Math.random() < 0.3;

    const newTransactions: Transaction[] = [mainTransaction];

    if (reflexTriggered) {
      // Create reflex transaction (2 potatoes gifted back, created out of thin air)
      const reflexTransaction: Transaction = {
        id: generateUUID(),
        fromUserId: toUserId,
        toUserId: currentUser.id,
        amount: 2,
        timestamp: new Date(Date.now() + 100), // Slightly after main transaction
        isReflexGift: true,
        reflexOfTransactionId: mainTransaction.id,
      };
      newTransactions.push(reflexTransaction);
    }

    // Update state
    setTransactions((prev) => {
      const updated = [...prev, ...newTransactions];

      // Save new transactions to localStorage (only save the user-created ones)
      const userTransactions = updated.filter(
        (t) => !INITIAL_TRANSACTIONS.some((it) => it.id === t.id)
      );
      const serialized = userTransactions.map((t) => ({
        ...t,
        timestamp: t.timestamp.toISOString(),
      }));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(serialized));

      return updated;
    });

    return {
      success: true,
      reflexGiftTriggered: reflexTriggered,
      message: reflexTriggered
        ? `Success! ${amount} 🥔 gifted and you received 2 🥔 back!`
        : `Success! ${amount} 🥔 gifted`,
    };
  };

  const getUserBalance = (userId: string): number => {
    return balances.get(userId)?.balance || 0;
  };

  const getUserTransactions = (userId: string): Transaction[] => {
    return transactions
      .filter((tx) => tx.fromUserId === userId || tx.toUserId === userId)
      .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
  };

  // Don't render until we have a current user
  if (!currentUser) {
    return null;
  }

  const value: PotatoContextState = {
    currentUser,
    allUsers: USERS,
    transactions,
    balances,
    giftPotatoes,
    getUserBalance,
    getUserTransactions,
  };

  return (
    <PotatoContext.Provider value={value}>{children}</PotatoContext.Provider>
  );
}

export function usePotato() {
  const context = useContext(PotatoContext);
  if (!context) {
    throw new Error("usePotato must be used within PotatoProvider");
  }
  return context;
}
