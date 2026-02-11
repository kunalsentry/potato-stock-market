"use client";

import { useMemo } from "react";
import { usePotato } from "@/context/PotatoContext";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { getLeaderboard } from "@/lib/calculations";

export function LeaderboardChart() {
  const { currentUser, allUsers, balances } = usePotato();

  const leaderboardData = useMemo(() => {
    const leaderboard = getLeaderboard(allUsers, balances, 10);
    return leaderboard.map((entry) => ({
      name: entry.user.name.split(" ")[0], // First name only for cleaner display
      balance: entry.balance,
      userId: entry.user.id,
    }));
  }, [allUsers, balances]);

  const currentUserRank = useMemo(() => {
    const allRanked = getLeaderboard(allUsers, balances, allUsers.length);
    return allRanked.findIndex((entry) => entry.user.id === currentUser.id) + 1;
  }, [allUsers, balances, currentUser.id]);

  return (
    <Card className="shadow-lg border-potato-300">
      <CardHeader className="bg-gradient-to-r from-potato-100 to-potato-200">
        <CardTitle className="text-xl text-potato-800 flex items-center gap-2">
          🏆 Top Potato Holders
        </CardTitle>
        <CardDescription className="text-potato-700">
          Leaders by potato balance
          {currentUserRank <= 10 && (
            <span className="ml-2 text-potato-900 font-semibold">
              (You're #{currentUserRank}!)
            </span>
          )}
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-6">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={leaderboardData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e9bf93" opacity={0.3} />
            <XAxis
              dataKey="name"
              tick={{ fill: "#824a2e", fontSize: 12 }}
              angle={-45}
              textAnchor="end"
              height={80}
            />
            <YAxis tick={{ fill: "#824a2e", fontSize: 12 }} label={{ value: "Potatoes", angle: -90, position: "insideLeft", fill: "#824a2e" }} />
            <Tooltip
              contentStyle={{
                backgroundColor: "#f9ede0",
                border: "1px solid #dea267",
                borderRadius: "8px",
              }}
              formatter={(value) => [`${value ?? 0} 🥔`, "Balance"]}
            />
            <Bar dataKey="balance" radius={[8, 8, 0, 0]}>
              {leaderboardData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.userId === currentUser.id ? "#c37339" : "#dea267"}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>

        {currentUserRank > 10 && (
          <div className="mt-4 text-center text-sm text-potato-600">
            You're currently ranked #{currentUserRank} with {balances.get(currentUser.id)?.balance || 0} 🥔
          </div>
        )}
      </CardContent>
    </Card>
  );
}
