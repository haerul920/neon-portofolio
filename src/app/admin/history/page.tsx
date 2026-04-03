"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { History, Clock, User, Activity } from "lucide-react";

interface HistoryLog {
  id: string;
  action: string;
  entity_type: string;
  entity_id: string;
  details: any;
  created_at: string;
}

export default function HistoryPage() {
  const [logs, setLogs] = useState<HistoryLog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const { data, error } = await supabase
        .from("admin_history")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setLogs(data || []);
    } catch (error) {
      console.error("Error fetching history:", error);
    } finally {
      setLoading(false);
    }
  };

  const getActionColor = (action: string) => {
    switch (action) {
      case "CREATE":
        return "text-emerald-400 bg-emerald-500/10 border-emerald-500/20";
      case "UPDATE":
        return "text-blue-400 bg-blue-500/10 border-blue-500/20";
      case "DELETE":
        return "text-red-400 bg-red-500/10 border-red-500/20";
      case "RESTORE":
        return "text-purple-400 bg-purple-500/10 border-purple-500/20";
      default:
        return "text-gray-400 bg-gray-500/10 border-gray-500/20";
    }
  };

  const formatDetails = (details: any) => {
    if (!details) return null;
    // If it's a simple object with a title, just show the title
    if (details.title)
      return <span className="font-medium">"{details.title}"</span>;
    return (
      <span className="font-mono text-xs">
        {JSON.stringify(details).substring(0, 50)}...
      </span>
    );
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-cyan-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400">
          <History size={24} />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-white">Activity History</h1>
          <p className="text-gray-400">
            Track all changes made in the admin panel
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {logs.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            No history records found
          </div>
        ) : (
          logs.map((log) => (
            <div
              key={log.id}
              className="glass p-4 rounded-xl flex items-center justify-between gap-4 hover:bg-white/5 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div
                  className={`px-3 py-1 rounded-lg text-xs font-bold border ${getActionColor(
                    log.action
                  )}`}
                >
                  {log.action}
                </div>
                <div>
                  <p className="text-white">
                    <span className="text-gray-400">{log.entity_type}:</span>{" "}
                    {formatDetails(log.details)}
                  </p>
                  <div className="flex items-center gap-4 mt-1 text-xs text-gray-500">
                    <span className="flex items-center gap-1">
                      <Clock size={12} />
                      {new Date(log.created_at).toLocaleString()}
                    </span>
                    <span className="flex items-center gap-1">
                      <Activity size={12} />
                      ID: {log.entity_id.substring(0, 8)}...
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
