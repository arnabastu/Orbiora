"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Trash2,
  Zap,
  Trophy,
  TrendingUp,
  Droplets,
  Recycle
} from "lucide-react";
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid
} from "recharts";

const data = [
  { name: "Mon", waste: 400, energy: 240 },
  { name: "Tue", waste: 300, energy: 139 },
  { name: "Wed", waste: 200, energy: 980 },
  { name: "Thu", waste: 278, energy: 390 },
  { name: "Fri", waste: 189, energy: 480 },
  { name: "Sat", waste: 239, energy: 380 },
  { name: "Sun", waste: 349, energy: 430 },
];

const stats = [
  {
    title: "Waste Collected",
    value: "1,284 kg",
    description: "+12.5% from last week",
    icon: Trash2,
    trend: "+12.5%",
    color: "text-blue-500",
  },
  {
    title: "Energy Generated",
    value: "842 kWh",
    description: "+8.2% from last week",
    icon: Zap,
    trend: "+8.2%",
    color: "text-yellow-500",
  },
  {
    title: "Global Rank",
    value: "#124",
    description: "Top 5% contributors",
    icon: Trophy,
    trend: "↑ 12",
    color: "text-accent",
  },
  {
    title: "Eco Points",
    value: "12,450",
    description: "Eligible for Reward",
    icon: Recycle,
    trend: "+450",
    color: "text-green-500",
  },
];

export default function Dashboard() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-white">Impact Dashboard</h1>
        <p className="text-muted-foreground">
          Real-time overview of your environmental contribution and rewards.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="glass-card overflow-hidden group hover:scale-[1.02] transition-all duration-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color} group-hover:scale-110 transition-transform`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">{stat.value}</div>
              <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                <span className="text-accent font-medium">{stat.trend}</span>
                {stat.description.replace(stat.trend, "")}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-7">
        <Card className="md:col-span-4 glass-card">
          <CardHeader>
            <CardTitle className="text-lg font-medium text-white flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-primary" />
              Waste Collection Trends
            </CardTitle>
          </CardHeader>
          <CardContent className="px-2">
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorWaste" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#161618",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: "12px",
                      color: "#fff"
                    }}
                    itemStyle={{ color: "#3b82f6" }}
                  />
                  <XAxis
                    dataKey="name"
                    stroke="#525252"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    stroke="#525252"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(value) => `${value}kg`}
                  />
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#27272a" />
                  <Area
                    type="monotone"
                    dataKey="waste"
                    stroke="#3b82f6"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorWaste)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="md:col-span-3 glass-card">
          <CardHeader>
            <CardTitle className="text-lg font-medium text-white">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="flex items-center gap-4 group">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Droplets className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <p className="text-sm font-medium text-white leading-none">
                      Recycled {5 + i}.2kg Plastic
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {i} hour{i > 1 ? "s" : ""} ago • Sector {i} Bin
                    </p>
                  </div>
                  <div className="text-sm font-medium text-accent">+{15 * i} pts</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
