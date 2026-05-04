'use client';

import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import Link from 'next/link';
import { Bot, Shield, Layers, Zap, ArrowRight, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Home() {
  const { data: projects, isLoading } = useQuery({
    queryKey: ['projects'],
    queryFn: async () => {
      const { data } = await axios.get('/api/projects');
      return data;
    },
  });

  return (
    <div className="flex-1 flex flex-col bg-slate-950 overflow-hidden relative">
      {/* Background Orbs */}
      <div className="absolute top-0 -left-20 w-96 h-96 bg-indigo-600/10 rounded-full blur-[100px]" />
      <div className="absolute bottom-0 -right-20 w-96 h-96 bg-violet-600/10 rounded-full blur-[100px]" />

      <main className="flex-1 flex flex-col items-center justify-center p-6 text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl space-y-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-bold uppercase tracking-widest">
            <Zap size={14} className="fill-current" />
            <span>Assignment Preview</span>
          </div>

          <h1 className="text-6xl md:text-8xl font-extrabold tracking-tight text-white">
            Debales <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-400">AI</span>
          </h1>

          <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
            A premium multi-tenant AI Assistant platform with config-driven admin dashboards, 
            layered API architecture, and real-time integration simulation.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            {isLoading ? (
              <div className="flex items-center gap-2 px-8 py-4 bg-slate-900 rounded-2xl border border-slate-800 text-slate-500 font-bold">
                <Loader2 className="animate-spin" size={20} />
                CONNECTING TO DB...
              </div>
            ) : projects && projects.length > 0 ? (
              projects.map((project: any) => (
                <Link 
                  key={project._id}
                  href={`/${project.slug}/chats`}
                  className="group relative px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-bold transition-all shadow-xl shadow-indigo-500/20 flex items-center gap-3 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform" />
                  <span className="relative">Launch {project.name}</span>
                  <ArrowRight size={20} className="relative group-hover:translate-x-1 transition-transform" />
                </Link>
              ))
            ) : (
              <div className="p-6 bg-rose-500/10 border border-rose-500/20 rounded-2xl text-rose-400 max-w-sm">
                <p className="font-bold mb-1">Database Not Seeded</p>
                <p className="text-sm opacity-80">Please run <code className="bg-slate-900 px-1 rounded">npm run seed</code> to populate the demo projects.</p>
              </div>
            )}
          </div>
        </motion.div>

        {/* Features Grid */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-24 max-w-5xl w-full"
        >
          <div className="p-8 bg-slate-900/50 border border-slate-800 rounded-3xl text-left hover:border-indigo-500/30 transition-colors">
            <div className="w-12 h-12 bg-indigo-500/20 rounded-2xl flex items-center justify-center text-indigo-400 mb-6">
              <Layers size={24} />
            </div>
            <h3 className="text-lg font-bold text-slate-100 mb-2">Layered Architecture</h3>
            <p className="text-sm text-slate-500 leading-relaxed">
              Enforced Access &rarr; Services &rarr; Routes &rarr; Hooks flow for professional-grade reliability.
            </p>
          </div>

          <div className="p-8 bg-slate-900/50 border border-slate-800 rounded-3xl text-left hover:border-violet-500/30 transition-colors">
            <div className="w-12 h-12 bg-violet-500/20 rounded-2xl flex items-center justify-center text-violet-400 mb-6">
              <Shield size={24} />
            </div>
            <h3 className="text-lg font-bold text-slate-100 mb-2">Multi-tenant Security</h3>
            <p className="text-sm text-slate-500 leading-relaxed">
              Strict scoping of projects, users, and conversations at the database level.
            </p>
          </div>

          <div className="p-8 bg-slate-900/50 border border-slate-800 rounded-3xl text-left hover:border-emerald-500/30 transition-colors">
            <div className="w-12 h-12 bg-emerald-500/20 rounded-2xl flex items-center justify-center text-emerald-400 mb-6">
              <Bot size={24} />
            </div>
            <h3 className="text-lg font-bold text-slate-100 mb-2">Config-driven Admin</h3>
            <p className="text-sm text-slate-500 leading-relaxed">
              The admin dashboard layout is stored in MongoDB. Change the DB, change the UI instantly.
            </p>
          </div>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="p-8 border-t border-slate-900 text-center z-10">
        <p className="text-xs font-bold text-slate-600 uppercase tracking-widest">
          Build for Debales AI Internship Assignment &copy; 2026
        </p>
      </footer>
    </div>
  );
}
