"use client";

import { PotatoProvider, usePotato } from "@/context/PotatoContext";
import { GiftingForm } from "@/components/GiftingForm";
import { LeaderboardChart } from "@/components/LeaderboardChart";
import { GiftingChart } from "@/components/GiftingChart";
import { TransactionTimeline } from "@/components/TransactionTimeline";

function DashboardContent() {
  const { currentUser, getUserBalance } = usePotato();
  const balance = getUserBalance(currentUser.id);

  return (
    <main className="min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-potato-600 to-potato-700 text-white shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-4xl font-bold flex items-center gap-3">
                🥔 Potato Stock Market
              </h1>
              <p className="text-potato-100 mt-2">
                Trade potatoes, spread generosity, and watch the reflex magic happen!
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg px-6 py-4 border border-white/20">
              <div className="text-potato-100 text-sm">Logged in as</div>
              <div className="text-xl font-bold">{currentUser.name}</div>
              <div className="text-2xl font-bold text-potato-100 mt-1">
                {balance} 🥔
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Gifting Form */}
          <div className="lg:col-span-1">
            <GiftingForm />
          </div>

          {/* Leaderboard Chart */}
          <div className="lg:col-span-1">
            <LeaderboardChart />
          </div>

          {/* Gifting Chart */}
          <div className="lg:col-span-1">
            <GiftingChart />
          </div>

          {/* Transaction Timeline */}
          <div className="lg:col-span-1">
            <TransactionTimeline />
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center text-potato-600 text-sm">
          <p className="mb-2">
            💡 <strong>How it works:</strong> Gift potatoes to other users. There's a 30% chance they'll gift you 2 potatoes back!
          </p>
          <p className="text-xs">
            Built with Next.js, TypeScript, Tailwind CSS, and Recharts
          </p>
        </div>
      </div>
    </main>
  );
}

export default function Home() {
  return (
    <PotatoProvider>
      <DashboardContent />
    </PotatoProvider>
  );
}
