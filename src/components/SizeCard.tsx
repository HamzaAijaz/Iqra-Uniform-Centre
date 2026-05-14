import React from 'react';
import { Minus, Plus } from 'lucide-react';
import { cn, convertToUrduNumber } from '../lib/utils';
import { Gender } from '../types';

interface SizeCardProps {
  size: number;
  gender: Gender;
  quantity: number;
  rate: number;
  onUpdate: (val: number) => void;
}

export function SizeCard({ size, gender, quantity, rate, onUpdate }: SizeCardProps) {
  const isBoys = gender === 'boys';
  const isActive = quantity > 0;
  
  return (
    <div className={cn(
      "relative premium-card p-4 flex flex-col items-center justify-between transition-all duration-300 overflow-hidden",
      isActive ? (isBoys ? "bg-boys/5 border-boys/30" : "bg-girls/5 border-girls/30") : "bg-white"
    )}>
      <div className={cn(
        "text-xs font-black uppercase tracking-tighter opacity-20 absolute top-2 right-2",
        isBoys ? "text-boys" : "text-girls"
      )}>
        {size}
      </div>
      
      <div className="mt-2 mb-4 text-center">
        <span className="text-xl font-black text-slate-800">{convertToUrduNumber(size)}</span>
        <p className="text-[10px] text-slate-400 font-bold mt-1">Rs {rate}</p>
      </div>

      <div className="flex items-center w-full justify-between gap-1 z-10">
        <button 
          onClick={() => onUpdate(quantity - 1)}
          className={cn(
            "w-8 h-8 rounded-lg flex items-center justify-center transition-all",
            isBoys ? "bg-boys/10 text-boys hover:bg-boys hover:text-white" : "bg-girls/10 text-girls hover:bg-girls hover:text-white"
          )}
        >
          <Minus size={14} />
        </button>
        <span className="text-sm font-bold w-6 text-center">{convertToUrduNumber(quantity)}</span>
        <button 
          onClick={() => onUpdate(quantity + 1)}
          className={cn(
            "w-8 h-8 rounded-lg flex items-center justify-center transition-all",
            isBoys ? "bg-boys/10 text-boys hover:bg-boys hover:text-white" : "bg-girls/10 text-girls hover:bg-girls hover:text-white"
          )}
        >
          <Plus size={14} />
        </button>
      </div>
      
      {isActive && (
        <div className={cn(
          "absolute -bottom-2 -left-2 w-8 h-8 rounded-full opacity-10",
          isBoys ? "bg-boys" : "bg-girls"
        )} />
      )}
    </div>
  );
}
