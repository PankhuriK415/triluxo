'use client';

import { useQuery } from '@tanstack/react-query';
import { useParams } from 'next/navigation';
import axios from 'axios';
import { Bot, MessageSquare, Zap, Activity, ChevronRight, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function AssistantsPage() {
  const { slug } = useParams();

  const { data, isLoading } = useQuery({
    queryKey: ['project-details', slug],
    queryFn: async () => {
      const { data } = await axios.get(`/api/projects/${slug}`);
      return data;
    },
  });

  if (isLoading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <Loader2 className="animate-spin text-indigo-500" size={40} />
      </div>
    );
  }

  const instances = data?.instances || [];

  return (
    <div className="p-8 max-w-7xl mx-auto w-full space-y-12">
      <div className="space-y-2">
        <h1 className="text-4xl font-extrabold text-slate-100 tracking-tight">AI Assistants</h1>
        <p className="text-slate-400">Manage and interact with your project's specialized AI agents.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {instances.map((instance: any) => (
          <motion.div
            key={instance._id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="group bg-slate-900/50 border border-slate-800 rounded-3xl p-6 hover:border-indigo-500/50 transition-all flex flex-col"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 group-hover:scale-110 transition-transform">
                <Bot size={24} />
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">Active</span>
              </div>
            </div>

            <h3 className="text-xl font-bold text-slate-100 mb-2">{instance.name}</h3>
            <p className="text-sm text-slate-500 mb-6 flex-1">
              Specialized in <span className="text-slate-300 font-medium">{instance.productType}</span>. 
              Equipped with natural language understanding and context awareness.
            </p>

            <div className="space-y-3 mb-6">
              <div className="flex items-center justify-between text-xs font-medium">
                <span className="text-slate-500">Integration</span>
                <span className="text-slate-300 flex items-center gap-1 italic">
                  <Zap size={10} className="text-indigo-400" />
                  Enabled
                </span>
              </div>
              <div className="flex items-center justify-between text-xs font-medium">
                <span className="text-slate-500">Latency</span>
                <span className="text-slate-300">~1.2s</span>
              </div>
            </div>

            <Link 
              href={`/${slug}/chats`}
              className="w-full flex items-center justify-center gap-2 py-3 bg-slate-800 hover:bg-indigo-600 text-slate-200 hover:text-white rounded-xl font-bold transition-all"
            >
              <MessageSquare size={18} />
              Chat Now
              <ChevronRight size={16} className="ml-1 opacity-50" />
            </Link>
          </motion.div>
        ))}

        {/* Add New Placeholder */}
        <div className="border-2 border-dashed border-slate-800 rounded-3xl p-6 flex flex-col items-center justify-center text-center opacity-50 hover:opacity-100 transition-opacity cursor-pointer">
          <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 mb-4">
            <Activity size={24} />
          </div>
          <h3 className="text-sm font-bold text-slate-300">Deploy New Agent</h3>
          <p className="text-xs text-slate-500 mt-1 max-w-[150px]">Coming soon to your project dashboard.</p>
        </div>
      </div>
    </div>
  );
}
