"use client";

import { useEffect, useState } from "react";
import { dashboardApi } from "@/lib/api";
import { StatCard } from "@/components/ui/StatCard";
import { useAuth } from "@/context/AuthContext";
import type { DashboardStats } from "@/types";

export default function DashboardPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    dashboardApi.getStats()
      .then((res) => setStats(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="px-8 py-10 space-y-10">

      {/* Header */}
      <div>
        <span className="label-rouge">
          <span className="text-[var(--rouge)] mr-1.5">•</span>
          Overview
        </span>
        <h1 className="font-display font-bold text-[var(--ink)] text-4xl mt-3 leading-tight">
          {user?.name
            ? `Welcome back, ${user.name.split(" ")[0]}.`
            : "Dashboard."}
        </h1>
        <p className="text-[var(--ink-muted)] text-sm mt-2">
          Here's what's happening across your platform today.
        </p>
      </div>

      {/* Stats row — matches napro bordered stat blocks */}
      {loading ? (
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-px"
          style={{ border: "1px solid var(--border)", borderRadius: "0.25rem", overflow: "hidden" }}
        >
          {[...Array(4)].map((_, i) => (
            <div key={i} className="p-6" style={{ background: "var(--cream)" }}>
              <div className="h-8 w-16 rounded" style={{ background: "var(--cream-dark)" }} />
              <div className="h-3 w-24 rounded mt-3" style={{ background: "var(--cream-dark)" }} />
            </div>
          ))}
        </div>
      ) : (
        <div
          className="grid grid-cols-2 xl:grid-cols-4"
          style={{ border: "1px solid var(--border)", borderRadius: "0.25rem", overflow: "hidden" }}
        >
          {[
            { label: "Total Users",     value: stats?.totalUsers ?? 0 },
            { label: "Active Users",    value: stats?.activeUsers ?? 0,
              sub: `${stats ? Math.round((stats.activeUsers / Math.max(stats.totalUsers, 1)) * 100) : 0}% of total` },
            { label: "Admins",          value: stats?.adminUsers ?? 0 },
            { label: "New This Month",  value: stats?.newUsersThisMonth ?? 0 },
          ].map((s, i) => (
            <div
              key={s.label}
              className="p-6"
              style={{
                background: "var(--cream)",
                borderLeft: i > 0 ? "1px solid var(--border)" : undefined,
              }}
            >
              <StatCard {...s} />
            </div>
          ))}
        </div>
      )}

      {/* Quick actions */}
      <div>
        <p className="label-micro mb-4">Quick actions</p>
        <div className="flex flex-wrap gap-3">
          <a href="/admin/users" className="btn-secondary">
            Manage users →
          </a>
        </div>
      </div>
    </div>
  );
}
