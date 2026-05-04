'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { Plus, MessageSquare, Bot, Search } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

export default function ChatSidebar({ 
  projectId, 
  instanceId, 
  activeId, 
  onSelect 
}: { 
  projectId: string;
  instanceId: string;
  activeId: string | null;
  onSelect: (id: string) => void;
}) {
  const queryClient = useQueryClient();

  const { data: conversations, isLoading } = useQuery({
    queryKey: ['conversations', projectId, instanceId],
    queryFn: async () => {
      const { data } = await axios.get(`/api/chat/conversations?projectId=${projectId}&instanceId=${instanceId}`);
      return data;
    },
    enabled: !!projectId && !!instanceId,
  });

  const createMutation = useMutation({
    mutationFn: async () => {
      const { data } = await axios.post('/api/chat/conversations', {
        projectId,
        productInstanceId: instanceId,
        title: `New Chat ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`,
      });
      return data;
    },
    onSuccess: (newChat) => {
      queryClient.invalidateQueries({ queryKey: ['conversations'] });
      onSelect(newChat._id);
    }
  });

  return (
    <div className="w-80 border-r border-slate-800 flex flex-col bg-slate-900/30">
      <div className="p-4 border-b border-slate-800 space-y-4">
        <button 
          onClick={() => createMutation.mutate()}
          disabled={createMutation.isPending}
          className="w-full flex items-center justify-center gap-2 py-3 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white rounded-xl font-semibold transition-all shadow-lg shadow-indigo-500/10"
        >
          <Plus size={18} />
          New Conversation
        </button>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
          <input 
            type="text" 
            placeholder="Search chats..." 
            className="w-full pl-10 pr-4 py-2 bg-slate-900 border border-slate-800 rounded-lg text-sm focus:outline-none focus:border-indigo-500/50 transition-colors"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        {isLoading ? (
          <div className="p-4 space-y-4">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="h-12 bg-slate-800/50 animate-pulse rounded-lg" />
            ))}
          </div>
        ) : (
          <AnimatePresence mode="popLayout">
            {conversations?.map((chat: any) => (
              <motion.button
                key={chat._id}
                layout
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                onClick={() => onSelect(chat._id)}
                className={cn(
                  "w-full flex items-center gap-3 p-3 rounded-xl transition-all group",
                  activeId === chat._id 
                    ? "bg-indigo-600/10 border border-indigo-500/20" 
                    : "hover:bg-slate-800/50 border border-transparent"
                )}
              >
                <div className={cn(
                  "w-10 h-10 rounded-lg flex items-center justify-center transition-colors",
                  activeId === chat._id ? "bg-indigo-600 text-white" : "bg-slate-800 text-slate-400 group-hover:text-slate-200"
                )}>
                  <MessageSquare size={18} />
                </div>
                <div className="flex-1 text-left min-w-0">
                  <p className={cn(
                    "text-sm font-medium truncate",
                    activeId === chat._id ? "text-indigo-300" : "text-slate-200"
                  )}>
                    {chat.title}
                  </p>
                  <p className="text-xs text-slate-500 truncate mt-0.5">
                    {new Date(chat.updatedAt).toLocaleDateString()}
                  </p>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}
