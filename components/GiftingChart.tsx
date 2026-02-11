"use client";

import { useMemo } from "react";
import { usePotato } from "@/context/PotatoContext";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { getGiftingLeaderboard } from "@/lib/calculations";

export function GiftingChart() {
  const { currentUser, allUsers, balances } = usePotato();

  const giftingData = useMemo(() => {
    const leaderboard = getGiftingLeaderboard(allUsers, balances, 10);
    return leaderboard.map((entry) => ({
      name: entry.user.name.split(" ")[0], // First name only
      totalGifted: entry.totalGifted,
      userId: entry.user.id,
    }));
  }, [allUsers, balances]);

  const currentUserGiftingRank = useMemo(() => {
    const allRanked = getGiftingLeaderboard(allUsers, balances, allUsers.length);
    return allRanked.findIndex((entry) => entry.user.id === currentUser.id) + 1;
  }, [allUsers, balances, currentUser.id]);

  const currentUserGifted = balances.get(currentUser.id)?.totalGifted || 0;

  return (
    <Card className="shadow-lg border-potato-300">
      <CardHeader className="bg-gradient-to-r from-potato-100 to-potato-200">
        <CardTitle className="text-xl text-potato-800 flex items-center gap-2">
          🎁 Most Generous Gifters
        </CardTitle>
        <CardDescription className="text-potato-700">
          Leaders by total potatoes gifted
          {currentUserGiftingRank <= 10 && (
            <span className="ml-2 text-potato-900 font-semibold">
              (You're #{currentUserGiftingRank}!)
            </span>
          )}
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-6">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={giftingData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e9bf93" opacity={0.3} />
            <XAxis
              dataKey="name"
              tick={{ fill: "#824a2e", fontSize: 12 }}
              angle={-45}
              textAnchor="end"
              height={80}
            />
            <YAxis tick={{ fill: "#824a2e", fontSize: 12 }} label={{ value: "Gifted", angle: -90, position: "insideLeft", fill: "#824a2e" }} />
            <Tooltip
              contentStyle={{
                backgroundColor: "#f9ede0",
                border: "1px solid #dea267",
                borderRadius: "8px",
              }}
              formatter={(value) => [`${value ?? 0} 🥔`, "Total Gifted"]}
            />
            <Bar dataKey="totalGifted" radius={[8, 8, 0, 0]}>
              {giftingData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.userId === currentUser.id ? "#a25a31" : "#d18945"}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>

        {currentUserGiftingRank > 10 && (
          <div className="mt-4 text-center text-sm text-potato-600">
            You're ranked #{currentUserGiftingRank} with {currentUserGifted} 🥔 gifted
          </div>
        )}
      </CardContent>
    </Card>
  );
}
