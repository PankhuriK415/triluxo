'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useParams } from 'next/navigation';
import axios from 'axios';
import ChatSidebar from '@/components/Chat/ChatSidebar';
import ChatWindow from '@/components/Chat/ChatWindow';
import { Bot, Loader2 } from 'lucide-react';

export default function ChatsPage() {
  const { slug } = useParams();
  const [activeChatId, setActiveChatId] = useState<string | null>(null);

  // Fetch project and product instances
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

  const project = data?.project;
  const instances = data?.instances || [];
  const primaryInstance = instances[0]; // For demo, use the first instance

  return (
    <div className="flex-1 flex overflow-hidden">
      <ChatSidebar 
        projectId={project?._id}
        instanceId={primaryInstance?._id}
        activeId={activeChatId}
        onSelect={setActiveChatId}
      />
      
      <ChatWindow conversationId={activeChatId} />

      {/* Instance Info Overlay (Floating) */}
      <div className="absolute top-4 right-6 pointer-events-none">
        <div className="bg-slate-900/80 backdrop-blur-md border border-slate-800 px-4 py-2 rounded-2xl shadow-xl flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]" />
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Active Assistant</span>
            <span className="text-xs font-semibold text-slate-200">{primaryInstance?.name || 'Loading...'}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
