"use client";

import { useEffect, useState } from "react";
import { Users, UserCheck, Shield, TrendingUp } from "lucide-react";
import { dashboardApi } from "@/lib/api";
import { StatCard } from "@/components/ui/StatCard";
import { useAuth } from "@/context/AuthContext";
import type { DashboardStats } from "@/types";

export default function DashboardPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    dashboardApi
      .getStats()
      .then((res) => setStats(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-48">
        <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Greeting */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">
          Welcome back, {user?.name?.split(" ")[0]} 👋
        </h2>
        <p className="text-sm text-gray-400 mt-1">Here's what's happening today.</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          label="Total Users"
          value={stats?.totalUsers ?? 0}
          icon={<Users size={20} />}
        />
        <StatCard
          label="Active Users"
          value={stats?.activeUsers ?? 0}
          icon={<UserCheck size={20} />}
          trend={`${stats ? Math.round((stats.activeUsers / Math.max(stats.totalUsers, 1)) * 100) : 0}% of total`}
        />
        <StatCard
          label="Admins"
          value={stats?.adminUsers ?? 0}
          icon={<Shield size={20} />}
        />
        <StatCard
          label="New This Month"
          value={stats?.newUsersThisMonth ?? 0}
          icon={<TrendingUp size={20} />}
        />
      </div>
    </div>
  );
}
