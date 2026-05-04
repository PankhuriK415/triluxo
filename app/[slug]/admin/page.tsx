'use client';

import { useQuery } from '@tanstack/react-query';
import { useParams } from 'next/navigation';
import axios from 'axios';
import DashboardRenderer from '@/components/Admin/DashboardRenderer';
import { Settings, RefreshCw, Layout } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AdminPage() {
  const { slug } = useParams();

  const { data: config, isLoading: configLoading, refetch: refetchConfig } = useQuery({
    queryKey: ['dashboard-config', slug],
    queryFn: async () => {
      const { data } = await axios.get(`/api/projects/${slug}/dashboard-config`);
      return data;
    },
  });

  const { data: realStats, isLoading: statsLoading } = useQuery({
    queryKey: ['project-stats', slug],
    queryFn: async () => {
      const { data } = await axios.get(`/api/projects/${slug}/stats`);
      return data;
    },
  });

  const isLoading = configLoading || statsLoading;

  const handleRefresh = () => {
    refetchConfig();
  };

  return (
    <div className="p-8 max-w-7xl mx-auto w-full space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 text-indigo-400 font-medium mb-1"
          >
            <Layout size={16} />
            <span>Project Admin</span>
          </motion.div>
          <h1 className="text-4xl font-extrabold text-slate-100 tracking-tight">Dashboard</h1>
          <p className="text-slate-400 mt-1">Config-driven interface powered by MongoDB.</p>
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={handleRefresh}
            className="flex items-center gap-2 px-4 py-2 bg-slate-900 border border-slate-800 rounded-xl text-slate-300 hover:bg-slate-800 transition-colors"
          >
            <RefreshCw size={16} className={isLoading ? "animate-spin" : ""} />
            Refresh Config
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 rounded-xl text-white hover:bg-indigo-500 transition-colors shadow-lg shadow-indigo-500/20 font-medium">
            <Settings size={16} />
            Edit Layout
          </button>
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-32 bg-slate-900 animate-pulse rounded-2xl" />
          ))}
        </div>
      ) : (
        <div className="space-y-12">
          <DashboardRenderer config={config} realData={realStats} />
          
          {/* Insights Section (Now Real Data) */}
          <div className="mt-8">
            <div className="flex items-center gap-4 mb-6">
              <h2 className="text-2xl font-bold text-slate-100">Project Insights</h2>
              <div className="h-px flex-1 bg-slate-800" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {realStats?.insights?.map((insight: any) => (
                <div key={insight._id} className="p-4 bg-indigo-500/10 border border-indigo-500/20 rounded-2xl">
                  <p className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-1">{insight.title}</p>
                  <p className="text-2xl font-bold text-slate-100">{insight.value}</p>
                  <p className="text-xs text-slate-400 mt-1">{insight.description}</p>
                </div>
              )) || (
                <p className="text-slate-500">No insights available.</p>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
