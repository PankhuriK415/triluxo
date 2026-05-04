'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useParams } from 'next/navigation';
import axios from 'axios';
import { Settings, ShoppingCart, Users, Save, Loader2, CheckCircle2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function SettingsPage() {
  const { slug } = useParams();
  const queryClient = useQueryClient();
  const [shopify, setShopify] = useState(false);
  const [crm, setCrm] = useState(false);

  const { data, isLoading } = useQuery({
    queryKey: ['project-details', slug],
    queryFn: async () => {
      const { data } = await axios.get(`/api/projects/${slug}`);
      return data;
    },
  });

  useEffect(() => {
    if (data?.project) {
      setShopify(data.project.integrations.shopify);
      setCrm(data.project.integrations.crm);
    }
  }, [data]);

  const mutation = useMutation({
    mutationFn: async (updatedIntegrations: any) => {
      // In a real app, this would be a PATCH to /api/projects/[slug]
      // For now, we'll simulate the update
      await axios.post(`/api/projects/${slug}/toggle-integration`, updatedIntegrations);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['project-details', slug] });
      alert('Settings saved successfully!');
    }
  });

  if (isLoading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <Loader2 className="animate-spin text-indigo-500" size={40} />
      </div>
    );
  }

  return (
    <div className="p-8 max-w-4xl mx-auto w-full space-y-12">
      <div className="space-y-2">
        <h1 className="text-4xl font-extrabold text-slate-100 tracking-tight">Settings</h1>
        <p className="text-slate-400">Configure your project integrations and global preferences.</p>
      </div>

      <div className="grid grid-cols-1 gap-8">
        {/* Integrations Section */}
        <section className="space-y-6">
          <div className="flex items-center gap-4">
            <h2 className="text-xl font-bold text-slate-100">Integration Simulation</h2>
            <div className="h-px flex-1 bg-slate-800" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className={`p-6 rounded-3xl border transition-all ${shopify ? 'bg-indigo-600/10 border-indigo-500/50' : 'bg-slate-900/50 border-slate-800'}`}>
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-2xl ${shopify ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-500'}`}>
                  <ShoppingCart size={24} />
                </div>
                <button 
                  onClick={() => setShopify(!shopify)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${shopify ? 'bg-indigo-600' : 'bg-slate-700'}`}
                >
                  <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${shopify ? 'translate-x-6' : 'translate-x-1'}`} />
                </button>
              </div>
              <h3 className="text-lg font-bold text-slate-100">Shopify Store</h3>
              <p className="text-sm text-slate-500 mt-2">
                Enable AI access to inventory, order status, and customer purchase history.
              </p>
            </div>

            <div className={`p-6 rounded-3xl border transition-all ${crm ? 'bg-violet-600/10 border-violet-500/50' : 'bg-slate-900/50 border-slate-800'}`}>
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-2xl ${crm ? 'bg-violet-600 text-white' : 'bg-slate-800 text-slate-500'}`}>
                  <Users size={24} />
                </div>
                <button 
                  onClick={() => setCrm(!crm)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${crm ? 'bg-violet-600' : 'bg-slate-700'}`}
                >
                  <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${crm ? 'translate-x-6' : 'translate-x-1'}`} />
                </button>
              </div>
              <h3 className="text-lg font-bold text-slate-100">Internal CRM</h3>
              <p className="text-sm text-slate-500 mt-2">
                Sync customer data, lead status, and interaction logs with the AI assistant.
              </p>
            </div>
          </div>
        </section>

        {/* Global Settings Placeholder */}
        <section className="space-y-6 opacity-50 pointer-events-none">
          <div className="flex items-center gap-4">
            <h2 className="text-xl font-bold text-slate-100">Advanced Config</h2>
            <div className="h-px flex-1 bg-slate-800" />
          </div>
          <div className="bg-slate-900/30 border border-slate-800 p-8 rounded-3xl text-center">
            <p className="text-slate-500 italic">Advanced project settings coming soon...</p>
          </div>
        </section>

        <div className="flex justify-end pt-8">
          <button 
            onClick={() => mutation.mutate({ shopify, crm })}
            disabled={mutation.isPending}
            className="flex items-center gap-2 px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-bold transition-all shadow-xl shadow-indigo-500/20 disabled:opacity-50"
          >
            {mutation.isPending ? <Loader2 size={20} className="animate-spin" /> : <Save size={20} />}
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
