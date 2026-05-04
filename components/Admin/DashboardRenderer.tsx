'use client';

import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  Users, 
  MessageCircle, 
  Activity, 
  CheckCircle2, 
  AlertCircle,
  ExternalLink
} from 'lucide-react';
import { cn } from '@/lib/utils';

// Widget component map
const WIDGET_COMPONENTS: Record<string, React.FC<any>> = {
  stat: StatWidget,
  recent_activity: RecentActivityWidget,
  integrations_status: IntegrationsStatusWidget,
  chart: ChartPlaceholderWidget,
};

function StatWidget({ title, config }: any) {
  return (
    <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl hover:border-indigo-500/50 transition-colors group">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-sm font-medium text-slate-400 uppercase tracking-wider">{title}</h3>
        <div className="p-2 bg-indigo-500/10 rounded-lg text-indigo-400 group-hover:scale-110 transition-transform">
          {title.includes('Users') ? <Users size={18} /> : 
           title.includes('Conversations') ? <MessageCircle size={18} /> : 
           <TrendingUp size={18} />}
        </div>
      </div>
      <div className="flex items-baseline gap-3">
        <span className="text-3xl font-bold text-slate-100">{config.value}</span>
        {config.trend && (
          <span className={cn(
            "text-xs font-semibold px-2 py-0.5 rounded-full",
            config.trend.startsWith('+') ? "bg-emerald-500/10 text-emerald-500" : "bg-rose-500/10 text-rose-500"
          )}>
            {config.trend}
          </span>
        )}
      </div>
    </div>
  );
}

function RecentActivityWidget({ title, config, data }: any) {
  const activities = data?.recentChats || [];

  if (activities.length === 0) return null;

  return (
    <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl h-full">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-slate-100">{title}</h3>
      </div>
      <div className="space-y-4">
        {activities.map((item: any, i: number) => (
          <div key={i} className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-800/50 transition-colors">
            <div className="w-2 h-2 rounded-full bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.6)]" />
            <div className="flex-1">
              <p className="text-sm font-medium text-slate-200">
                {item.title}
              </p>
            </div>
            <span className="text-xs text-slate-500">{new Date(item.updatedAt).toLocaleDateString()}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function IntegrationsStatusWidget({ title, data }: any) {
  const integrations = data?.integrations || { shopify: false, crm: false };

  const statuses = [
    { name: 'Shopify Store', status: integrations.shopify ? 'online' : 'offline', latency: integrations.shopify ? '45ms' : '-' },
    { name: 'Internal CRM', status: integrations.crm ? 'online' : 'offline', latency: integrations.crm ? '120ms' : '-' },
  ];

  return (
    <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl h-full">
      <h3 className="text-lg font-semibold text-slate-100 mb-6">{title}</h3>
      <div className="space-y-5">
        {statuses.map((item, i) => (
          <div key={i} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {item.status === 'online' ? (
                <CheckCircle2 size={16} className="text-emerald-500" />
              ) : (
                <AlertCircle size={16} className="text-slate-600" />
              )}
              <span className={cn(
                "text-sm font-medium",
                item.status === 'online' ? "text-slate-300" : "text-slate-600"
              )}>{item.name}</span>
            </div>
            <span className={cn(
              "text-[10px] font-mono px-2 py-0.5 rounded border uppercase tracking-tighter",
              item.status === 'online' ? "border-emerald-500/20 text-emerald-500/80" : "border-slate-800 text-slate-700"
            )}>
              {item.latency}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ChartPlaceholderWidget({ title }: any) {
  return (
    <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl h-64 flex flex-col items-center justify-center text-slate-500">
      <Activity size={48} className="mb-4 opacity-20" />
      <p className="text-sm font-medium">{title} visualization coming soon</p>
    </div>
  );
}

const WIDTH_MAP: Record<string, string> = {
  '1/4': 'lg:col-span-1',
  '1/3': 'lg:col-span-1',
  '1/2': 'lg:col-span-2',
  '2/3': 'lg:col-span-2',
  'full': 'lg:col-span-3',
};

export default function DashboardRenderer({ config, realData }: { config: any, realData?: any }) {
  if (!config?.sections?.length) {
    return (
      <div className="flex flex-col items-center justify-center p-20 border-2 border-dashed border-slate-800 rounded-3xl text-slate-500">
        <Activity size={64} className="mb-6 opacity-20 animate-pulse" />
        <h3 className="text-xl font-bold text-slate-300 mb-2">No Dashboard Config Found</h3>
        <p className="text-slate-500 text-center max-w-sm">
          This dashboard is completely driven by MongoDB config. Edit the document to see changes reflect here instantly.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-12">
      {config.sections.map((section: any) => (
        <section key={section.id} className="space-y-6">
          <div className="flex items-center gap-4">
            <h2 className="text-2xl font-bold text-slate-100">{section.title}</h2>
            <div className="h-px flex-1 bg-slate-800" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {section.widgets.map((widget: any) => {
              const Component = WIDGET_COMPONENTS[widget.type] || StatWidget;
              
              // Override static config with real data if available
              let widgetConfig = { ...widget.config };
              if (realData?.stats) {
                if (widget.title.includes('Conversations')) widgetConfig.value = realData.stats.conversations;
                if (widget.title.includes('Messages')) widgetConfig.value = realData.stats.messages;
                if (widget.title.includes('Users')) widgetConfig.value = realData.stats.users;
              }

              return (
                <motion.div
                  key={widget.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className={cn(WIDTH_MAP[widget.width] || 'col-span-1')}
                >
                  <Component {...widget} config={widgetConfig} data={realData} />
                </motion.div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
