"use client";

import { useMemo } from "react";
import { usePotato } from "@/context/PotatoContext";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { formatRelativeTime } from "@/lib/utils";

export function TransactionTimeline() {
  const { currentUser, getUserTransactions, allUsers } = usePotato();

  const userTransactions = useMemo(() => {
    return getUserTransactions(currentUser.id).slice(0, 50); // Show last 50 transactions
  }, [currentUser.id, getUserTransactions]);

  const getUserName = (userId: string) => {
    return allUsers.find((u) => u.id === userId)?.name || "Unknown User";
  };

  if (userTransactions.length === 0) {
    return (
      <Card className="shadow-lg border-potato-300">
        <CardHeader className="bg-gradient-to-r from-potato-100 to-potato-200">
          <CardTitle className="text-xl text-potato-800 flex items-center gap-2">
            📜 Your Transaction History
          </CardTitle>
          <CardDescription className="text-potato-700">
            Recent potato transactions
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="text-center text-potato-600 py-8">
            No transactions yet. Start gifting potatoes!
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="shadow-lg border-potato-300">
      <CardHeader className="bg-gradient-to-r from-potato-100 to-potato-200">
        <CardTitle className="text-xl text-potato-800 flex items-center gap-2">
          📜 Your Transaction History
        </CardTitle>
        <CardDescription className="text-potato-700">
          Recent potato transactions ({userTransactions.length} total)
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-6">
        <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
          {userTransactions.map((transaction) => {
            const isSent = transaction.fromUserId === currentUser.id;
            const isReceived = transaction.toUserId === currentUser.id;
            const otherUserId = isSent ? transaction.toUserId : transaction.fromUserId;
            const otherUserName = getUserName(otherUserId);

            return (
              <div
                key={transaction.id}
                className={`flex items-start gap-3 p-3 rounded-lg border transition-colors ${
                  transaction.isReflexGift
                    ? "bg-green-50 border-green-300"
                    : isSent
                    ? "bg-orange-50 border-orange-200"
                    : "bg-emerald-50 border-emerald-200"
                }`}
              >
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-potato-200 flex items-center justify-center text-xl">
                  {isSent ? "📤" : "📥"}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <div className="font-medium text-potato-900">
                        {isSent ? (
                          <>
                            Sent to <span className="text-potato-700">{otherUserName}</span>
                          </>
                        ) : (
                          <>
                            Received from <span className="text-potato-700">{otherUserName}</span>
                          </>
                        )}
                      </div>
                      <div className="text-xs text-potato-600 mt-1">
                        {formatRelativeTime(transaction.timestamp)}
                      </div>
                    </div>

                    <div className="flex items-center gap-1">
                      <span
                        className={`font-bold text-lg ${
                          isSent ? "text-orange-600" : "text-green-600"
                        }`}
                      >
                        {isSent ? "-" : "+"}
                        {transaction.amount}
                      </span>
                      <span className="text-lg">🥔</span>
                    </div>
                  </div>

                  {transaction.isReflexGift && (
                    <div className="mt-2 inline-flex items-center gap-1 px-2 py-1 bg-green-100 border border-green-300 rounded-full text-xs font-medium text-green-800">
                      ✨ Reflex Gift!
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {userTransactions.length >= 50 && (
          <div className="mt-4 text-center text-xs text-potato-600">
            Showing last 50 transactions
          </div>
        )}
      </CardContent>
    </Card>
  );
}
