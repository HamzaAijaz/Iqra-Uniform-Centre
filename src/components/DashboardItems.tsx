import React from 'react';
import { cn } from '../lib/utils';

interface StatCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  color: string;
  accentColor?: string;
}

export function StatCard({ title, value, icon, color, accentColor }: StatCardProps) {
  return (
    <div className={cn("premium-card p-6 flex items-center gap-6 overflow-hidden relative group", color)}>
      <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -mr-12 -mt-12 group-hover:scale-125 transition-transform duration-700" />
      <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center text-white shrink-0">
        {icon}
      </div>
      <div className="text-right">
        <p className="urdu-heading text-xs text-white/70 font-medium mb-1">{title}</p>
        <h4 className={cn("text-xl md:text-2xl font-black text-white", accentColor)} dir="ltr">{value}</h4>
      </div>
    </div>
  );
}

export function MISCard({ title, description, icon, onClick }: { title: string; description: string; icon: React.ReactNode; onClick?: () => void }) {
  return (
    <button 
      onClick={onClick}
      className="premium-card p-8 text-right space-y-4 hover:scale-[1.02] active:scale-[0.98] transition-all group"
    >
      <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-600 transition-all group-hover:bg-primary group-hover:text-white group-hover:rotate-12">
        {icon}
      </div>
      <div className="space-y-1">
        <h4 className="urdu-heading text-lg font-bold text-slate-900">{title}</h4>
        <p className="text-sm text-slate-500">{description}</p>
      </div>
    </button>
  );
}
