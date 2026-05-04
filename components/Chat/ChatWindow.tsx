'use client';

import { useState, useRef, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { Send, Bot, User, Sparkles, Loader2, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

export default function ChatWindow({ conversationId }: { conversationId: string | null }) {
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);
  const queryClient = useQueryClient();

  const { data: messages, isLoading } = useQuery({
    queryKey: ['messages', conversationId],
    queryFn: async () => {
      const { data } = await axios.get(`/api/chat/messages?conversationId=${conversationId}`);
      return data;
    },
    enabled: !!conversationId,
  });

  const sendMutation = useMutation({
    mutationFn: async (content: string) => {
      const { data } = await axios.post('/api/chat/messages', {
        conversationId,
        content,
        role: 'user',
      });
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['messages', conversationId] });
      setInput('');
    },
  });

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, sendMutation.isPending]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || !conversationId || sendMutation.isPending) return;
    sendMutation.mutate(input);
  };

  if (!conversationId) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-slate-500 bg-slate-950/50">
        <div className="relative mb-6">
          <div className="absolute -inset-4 bg-indigo-500/20 rounded-full blur-2xl animate-pulse" />
          <Bot size={64} className="relative text-indigo-400 opacity-50" />
        </div>
        <h3 className="text-xl font-bold text-slate-300">Select a conversation</h3>
        <p className="mt-2 text-slate-500">Choose a chat from the sidebar or start a new one.</p>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col h-full bg-slate-950/20 backdrop-blur-sm">
      {/* Header */}
      <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-600 to-violet-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/20">
            <Bot size={20} />
          </div>
          <div>
            <h2 className="font-bold text-slate-100">AI Assistant</h2>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs text-slate-500 font-medium">Online & Ready</span>
            </div>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-8 scroll-smooth">
        {isLoading ? (
          <div className="flex justify-center p-10">
            <Loader2 className="animate-spin text-indigo-500" size={32} />
          </div>
        ) : (
          <>
            {messages?.map((msg: any, idx: number) => (
              <motion.div
                key={msg._id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn(
                  "flex gap-4 max-w-4xl",
                  msg.role === 'user' ? "ml-auto flex-row-reverse" : "mr-auto"
                )}
              >
                <div className={cn(
                  "w-9 h-9 rounded-full flex items-center justify-center shrink-0 shadow-sm",
                  msg.role === 'user' ? "bg-slate-700 text-slate-300" : "bg-indigo-600 text-white"
                )}>
                  {msg.role === 'user' ? <User size={18} /> : <Bot size={18} />}
                </div>
                
                <div className={cn(
                  "flex flex-col gap-2",
                  msg.role === 'user' ? "items-end" : "items-start"
                )}>
                  <div className={cn(
                    "px-5 py-3 rounded-2xl text-sm leading-relaxed shadow-sm",
                    msg.role === 'user' 
                      ? "bg-indigo-600 text-white rounded-tr-none" 
                      : "bg-slate-900 border border-slate-800 text-slate-200 rounded-tl-none"
                  )}>
                    {msg.content}
                  </div>

                  {/* Step Lines for Assistant */}
                  {msg.role === 'assistant' && msg.steps?.length > 0 && (
                    <div className="flex flex-col gap-1.5 mt-1 ml-1">
                      {msg.steps.map((step: string, i: number) => (
                        <div key={i} className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                          <ChevronRight size={10} className="text-indigo-500" />
                          <span>{step}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}

            {/* Loading State for AI */}
            {sendMutation.isPending && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex gap-4 max-w-2xl mr-auto"
              >
                <div className="w-9 h-9 rounded-full bg-indigo-600 flex items-center justify-center text-white">
                  <Bot size={18} />
                </div>
                <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl rounded-tl-none flex items-center gap-3">
                  <div className="flex gap-1">
                    <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce [animation-delay:-0.3s]" />
                    <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce [animation-delay:-0.15s]" />
                    <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce" />
                  </div>
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Assistant is thinking...</span>
                </div>
              </motion.div>
            )}
          </>
        )}
      </div>

      {/* Input */}
      <div className="p-6 bg-slate-900/30 border-t border-slate-800">
        <form onSubmit={handleSend} className="max-w-4xl mx-auto relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-600 to-violet-600 rounded-2xl blur opacity-20 group-focus-within:opacity-40 transition duration-500" />
          <div className="relative flex items-center bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden p-1 shadow-2xl">
            <input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask me anything..."
              className="flex-1 bg-transparent px-5 py-3 text-slate-100 placeholder-slate-500 focus:outline-none"
              disabled={sendMutation.isPending}
            />
            <button 
              type="submit"
              disabled={!input.trim() || sendMutation.isPending}
              className="p-3 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-600 text-white rounded-xl transition-all shadow-lg"
            >
              {sendMutation.isPending ? <Loader2 size={20} className="animate-spin" /> : <Send size={20} />}
            </button>
          </div>
          <div className="mt-3 flex items-center justify-between px-2">
            <p className="text-[10px] text-slate-600 font-bold uppercase tracking-widest flex items-center gap-1">
              <Sparkles size={10} className="text-indigo-500" />
              Powered by Gemini 1.5 Flash
            </p>
            <p className="text-[10px] text-slate-600 font-bold uppercase tracking-widest">
              Shift + Enter for new line
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
