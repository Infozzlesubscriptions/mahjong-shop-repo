"use client";
import React from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useQuery } from "@tanstack/react-query";
import { fetchDashboardStats } from "@/lib/api";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Loader2 } from "lucide-react";

export default function DashboardOverview() {
  const { token } = useAuth();

  // Fetch Dashboard Stats with caching
  const { data: stats, isLoading: isStatsLoading } = useQuery({
    queryKey: ["dashboardStats"],
    queryFn: () => fetchDashboardStats(token || ""),
    enabled: !!token,
    staleTime: 5 * 60 * 1000, // 5 minutes cache
  });

  if (isStatsLoading && !stats) {
    return (
      <div className="flex h-[calc(100vh-200px)] w-full items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-10 w-10 animate-spin text-[#D4AF6A]" />
          <p className="text-sm font-serif font-bold text-stone-700 tracking-wide">Loading Dashboard Statistics...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Stats cards */}
        {[
          { label: "Total Bookings", value: stats?.totalBookings || 0, loading: isStatsLoading },
          { label: "Revenue (AED)", value: stats?.revenue || 0, loading: isStatsLoading },
          { label: "Active Sessions", value: stats?.activeSessions || 0, loading: isStatsLoading },
          { label: "Total Users", value: stats?.newUsers || 0, loading: isStatsLoading },
        ].map((stat, i) => (
          <div key={i} className="bg-white rounded-2xl p-6 border border-stone-200 shadow-sm flex flex-col">
            <span className="text-stone-500 text-sm font-medium mb-2">{stat.label}</span>
            <div className="flex items-end justify-between mt-auto">
              {stat.loading ? (
                <Loader2 className="w-6 h-6 animate-spin text-stone-300" />
              ) : (
                <span className="font-serif text-3xl font-bold text-stone-800">{stat.value.toLocaleString()}</span>
              )}
            </div>
          </div>
        ))}
      </div>
      
      <div className="bg-white rounded-3xl p-8 border border-stone-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h3 className="font-serif text-2xl font-bold text-stone-800">Revenue Overview</h3>
            <p className="text-stone-500 text-sm mt-1">Past 7 days performance</p>
          </div>
          {isStatsLoading && <Loader2 className="w-5 h-5 animate-spin text-stone-300" />}
        </div>
        
        <div className="h-[300px] w-full mt-4">
          {!isStatsLoading && stats?.chartData?.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={stats.chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#D4AF6A" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#D4AF6A" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f5f5f4" />
                <XAxis 
                  dataKey="date" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#78716c', fontSize: 12 }}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false}
                  tick={{ fill: '#78716c', fontSize: 12 }}
                  tickFormatter={(value) => `${value}`}
                  dx={-10}
                />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: '1px solid #e7e5e4', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  formatter={(value: any) => [`${value} AED`, 'Revenue']}
                />
                <Area 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="#D4AF6A" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorRevenue)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          ) : !isStatsLoading ? (
            <div className="w-full h-full flex items-center justify-center text-stone-400">
              No chart data available
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
