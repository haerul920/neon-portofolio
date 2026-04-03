"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import {
  Users,
  FileText,
  Folder,
  Trophy,
  Eye,
  Sparkles,
  RefreshCw,
  Heart,
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { useAuth } from "@clerk/nextjs";
import { useRouter } from "next/navigation";

export default function AdminDashboard() {
  const { isLoaded, userId } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isLoaded && !userId) {
      router.push("/sign-in");
    }
  }, [isLoaded, userId, router]);

  const [stats, setStats] = useState({
    blogs: 0,
    projects: 0,
    achievements: 0,
    subscribers: 0,
    visits: 0,
  });
  const [subscribers, setSubscribers] = useState<any[]>([]);
  const [visitorsGraphData, setVisitorsGraphData] = useState<any[]>([]);
  const [contentGraphData, setContentGraphData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [visitsRange, setVisitsRange] = useState("7d");
  const [contentRange, setContentRange] = useState("7d");
  const [aiAnalysis, setAiAnalysis] = useState("");
  const [displayedAnalysis, setDisplayedAnalysis] = useState("");
  const [analyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (aiAnalysis) {
      let i = 0;
      const interval = setInterval(() => {
        setDisplayedAnalysis(aiAnalysis.slice(0, i));
        i++;
        if (i > aiAnalysis.length) {
          clearInterval(interval);
        }
      }, 15); // Adjust speed here
      return () => clearInterval(interval);
    }
  }, [aiAnalysis]);

  useEffect(() => {
    fetchDashboardData();
    const interval = setInterval(fetchDashboardData, 30000); // Poll every 30 seconds
    return () => clearInterval(interval);
  }, [visitsRange, contentRange]);

  async function fetchDashboardData() {
    try {
      const res = await fetch(
        `/api/admin/stats?visitsRange=${visitsRange}&contentRange=${contentRange}`
      );
      const data = await res.json();

      if (data.error) throw new Error(data.error);

      setStats(data.stats);
      setSubscribers(data.subscribers);

      processGraphData(data.graphs);
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    } finally {
      setLoading(false);
    }
  }

  async function generateAnalysis() {
    if (analyzing) return;
    setAnalyzing(true);
    setError("");
    try {
      const res = await fetch("/api/ai/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ stats }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setAiAnalysis(data.analysis);
    } catch (error: any) {
      console.error("Error generating analysis:", error);
      setError(error.message || "Failed to generate analysis");
    } finally {
      setAnalyzing(false);
    }
  }

  function processGraphData(graphs: any) {
    // Helper to format date based on range
    const formatDate = (dateStr: string, range: string) => {
      const date = new Date(dateStr);
      if (["1y", "3y", "5y"].includes(range)) {
        return date.toLocaleDateString("en-US", {
          month: "short",
          year: "numeric",
        });
      }
      return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      });
    };

    // Process Visitors, Subscribers & Likes
    const visitorsMap = new Map();
    const contentMap = new Map();

    // Aggregate Visitors, Subscribers & Likes
    graphs.visits.forEach((v: any) => {
      const date = formatDate(v.created_at, visitsRange);
      if (!visitorsMap.has(date))
        visitorsMap.set(date, {
          name: date,
          visits: 0,
          subscribers: 0,
          likes: 0,
        });
      visitorsMap.get(date).visits++;
    });
    graphs.subscribers.forEach((s: any) => {
      const date = formatDate(s.created_at, visitsRange);
      if (!visitorsMap.has(date))
        visitorsMap.set(date, {
          name: date,
          visits: 0,
          subscribers: 0,
          likes: 0,
        });
      visitorsMap.get(date).subscribers++;
    });
    graphs.likes.forEach((l: any) => {
      const date = formatDate(l.created_at, visitsRange);
      if (!visitorsMap.has(date))
        visitorsMap.set(date, {
          name: date,
          visits: 0,
          subscribers: 0,
          likes: 0,
        });
      visitorsMap.get(date).likes++;
    });

    // Aggregate Content
    graphs.blogs.forEach((b: any) => {
      const date = formatDate(b.created_at, contentRange);
      if (!contentMap.has(date))
        contentMap.set(date, {
          name: date,
          blogs: 0,
          projects: 0,
          achievements: 0,
        });
      contentMap.get(date).blogs++;
    });
    graphs.projects.forEach((p: any) => {
      const date = formatDate(p.created_at, contentRange);
      if (!contentMap.has(date))
        contentMap.set(date, {
          name: date,
          blogs: 0,
          projects: 0,
          achievements: 0,
        });
      contentMap.get(date).projects++;
    });
    graphs.achievements.forEach((a: any) => {
      const date = formatDate(a.created_at, contentRange);
      if (!contentMap.has(date))
        contentMap.set(date, {
          name: date,
          blogs: 0,
          projects: 0,
          achievements: 0,
        });
      contentMap.get(date).achievements++;
    });

    // Sort by date
    const sortFn = (a: any, b: any) => {
      // Simple date parsing for sorting
      return new Date(a.name).getTime() - new Date(b.name).getTime();
    };

    setVisitorsGraphData(Array.from(visitorsMap.values()).sort(sortFn));
    setContentGraphData(Array.from(contentMap.values()).sort(sortFn));
  }

  if (loading)
    return <div className="text-white p-8">Loading dashboard...</div>;

  const statCards = [
    { label: "Total Blogs", value: stats.blogs, icon: FileText, color: "cyan" },
    { label: "Projects", value: stats.projects, icon: Folder, color: "purple" },
    {
      label: "Achievements",
      value: stats.achievements,
      icon: Trophy,
      color: "yellow",
    },
    {
      label: "Subscribers",
      value: stats.subscribers,
      icon: Users,
      color: "green",
    },
    { label: "Total Visits", value: stats.visits, icon: Eye, color: "blue" },
    {
      label: "Total Likes",
      value: (stats as any).likes || 0,
      icon: Heart,
      color: "red",
    },
  ];

  const timeRanges = [
    { label: "7 Days", value: "7d" },
    { label: "1 Month", value: "1m" },
    { label: "3 Months", value: "3m" },
    { label: "1 Year", value: "1y" },
    { label: "3 Years", value: "3y" },
    { label: "5 Years", value: "5y" },
  ];

  const TimeRangeSelector = ({
    value,
    onChange,
  }: {
    value: string;
    onChange: (v: string) => void;
  }) => (
    <div className="flex bg-white/5 rounded-lg p-1 gap-1">
      {timeRanges.map((range) => (
        <button
          key={range.value}
          onClick={() => onChange(range.value)}
          className={`px-2 py-1 rounded-md text-xs font-medium transition-colors ${
            value === range.value
              ? "bg-cyan-500/20 text-cyan-400"
              : "text-gray-400 hover:text-white hover:bg-white/5"
          }`}
        >
          {range.label}
        </button>
      ))}
    </div>
  );

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
          Dashboard Overview
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {statCards.map((stat) => (
          <div
            key={stat.label}
            className={`glass p-6 rounded-xl border border-${stat.color}-400/20 flex items-center justify-between`}
          >
            <div>
              <h3 className="text-lg font-medium text-gray-400 mb-2">
                {stat.label}
              </h3>
              <p className="text-4xl font-bold text-white">{stat.value}</p>
            </div>
            <div
              className={`p-4 rounded-lg bg-${stat.color}-400/10 text-${stat.color}-400`}
            >
              <stat.icon size={24} />
            </div>
          </div>
        ))}
      </div>

      {/* AI Insights Section */}
      <div className="mb-12">
        <div className="glass rounded-xl p-6 border border-purple-500/20 bg-gradient-to-br from-purple-900/10 to-blue-900/10">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-500/20 rounded-lg">
                <Sparkles className="text-purple-400" size={20} />
              </div>
              <h2 className="text-xl font-bold text-white">AI Insights</h2>
            </div>
            <button
              onClick={generateAnalysis}
              disabled={analyzing}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-purple-500/20 text-purple-300 hover:bg-purple-500/30 transition-colors disabled:opacity-50"
            >
              <RefreshCw
                size={16}
                className={analyzing ? "animate-spin" : ""}
              />
              {analyzing ? "Analyzing..." : "Generate Analysis"}
            </button>
          </div>

          {error && (
            <div className="mb-4 p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400">
              {error}
            </div>
          )}

          {displayedAnalysis ? (
            <div className="prose prose-invert max-w-none">
              <ReactMarkdown>{displayedAnalysis}</ReactMarkdown>
            </div>
          ) : (
            <div className="text-gray-400 text-center py-8 italic">
              Click "Generate Analysis" to get AI-powered insights about your
              dashboard statistics.
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 mb-12">
        {/* Visitors & Subscribers Graph */}
        <div className="glass rounded-xl p-6 border border-white/10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <h2 className="text-xl font-bold text-white">Engagement</h2>
            <TimeRangeSelector value={visitsRange} onChange={setVisitsRange} />
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={visitorsGraphData}>
                <defs>
                  <linearGradient id="colorVisits" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorSubs" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorLikes" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} />
                <YAxis stroke="#9ca3af" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1f2937",
                    borderColor: "#374151",
                    color: "#fff",
                  }}
                  itemStyle={{ color: "#fff" }}
                />
                <Area
                  type="monotone"
                  dataKey="visits"
                  stroke="#06b6d4"
                  fillOpacity={1}
                  fill="url(#colorVisits)"
                  name="Visits"
                />
                <Area
                  type="monotone"
                  dataKey="subscribers"
                  stroke="#8b5cf6"
                  fillOpacity={1}
                  fill="url(#colorSubs)"
                  name="Subscribers"
                />
                <Area
                  type="monotone"
                  dataKey="likes"
                  stroke="#ef4444"
                  fillOpacity={1}
                  fill="url(#colorLikes)"
                  name="Likes"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Content Graph */}
        <div className="glass rounded-xl p-6 border border-white/10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <h2 className="text-xl font-bold text-white">Content Growth</h2>
            <TimeRangeSelector
              value={contentRange}
              onChange={setContentRange}
            />
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={contentGraphData}>
                <defs>
                  <linearGradient id="colorBlogs" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#22d3ee" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient
                    id="colorProjects"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="5%" stopColor="#c084fc" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#c084fc" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorAch" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#facc15" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#facc15" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} />
                <YAxis stroke="#9ca3af" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1f2937",
                    borderColor: "#374151",
                    color: "#fff",
                  }}
                  itemStyle={{ color: "#fff" }}
                />
                <Area
                  type="monotone"
                  dataKey="blogs"
                  stroke="#22d3ee"
                  fillOpacity={1}
                  fill="url(#colorBlogs)"
                  name="Blogs"
                />
                <Area
                  type="monotone"
                  dataKey="projects"
                  stroke="#c084fc"
                  fillOpacity={1}
                  fill="url(#colorProjects)"
                  name="Projects"
                />
                <Area
                  type="monotone"
                  dataKey="achievements"
                  stroke="#facc15"
                  fillOpacity={1}
                  fill="url(#colorAch)"
                  name="Achievements"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="glass rounded-xl overflow-hidden border border-white/10">
        <div className="p-6 border-b border-white/10">
          <h2 className="text-xl font-bold text-white">Recent Subscribers</h2>
        </div>
        <table className="w-full text-left">
          <thead className="bg-white/5 text-gray-400">
            <tr>
              <th className="p-4">Email</th>
              <th className="p-4">Joined Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {subscribers.map((sub) => (
              <tr key={sub.id} className="hover:bg-white/5 transition-colors">
                <td className="p-4 text-white">{sub.email}</td>
                <td className="p-4 text-gray-400 text-sm">
                  {new Date(sub.created_at).toLocaleDateString()}
                </td>
              </tr>
            ))}
            {subscribers.length === 0 && (
              <tr>
                <td colSpan={2} className="p-8 text-center text-gray-500">
                  No subscribers yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
