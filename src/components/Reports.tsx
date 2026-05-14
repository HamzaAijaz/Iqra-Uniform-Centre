import React from 'react';
import { 
  BarChart3, 
  Users, 
  ShoppingBag, 
  Download, 
  Share2 
} from 'lucide-react';
import { motion } from 'framer-motion';
import { MISCard } from './DashboardItems';

export function Reports() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="urdu-heading text-3xl font-bold text-slate-900">رپورٹس و ڈیٹا</h2>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-medium hover:bg-white transition-all">
            <Download size={18} />
            <span>Excel ڈاؤن لوڈ</span>
          </button>
          <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-white font-bold transition-all shadow-lg shadow-primary/20">
            <Share2 size={18} />
            <span>بیک اپ (Cloud)</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <MISCard 
          title="ماہانہ سیلز رپورٹ" 
          description="موجودہ مہینے کی مکمل تفصیلات دیکھیں"
          icon={<BarChart3 className="text-primary" />}
        />
        <MISCard 
          title="گاہک وائز بقایا" 
          description="تمام گاہکوں کی بیلنس لسٹ"
          icon={<Users className="text-amber-500" />}
        />
        <MISCard 
          title="سائز وائز اسٹاک" 
          description="کس سائز کی کتنی سیل ہوئی"
          icon={<ShoppingBag className="text-emerald-500" />}
        />
      </div>

      <div className="premium-card p-12 text-center space-y-4 bg-slate-50/50 border-dashed border-2">
         <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mx-auto text-slate-300">
            <BarChart3 size={32} />
         </div>
         <div className="space-y-1">
            <h3 className="urdu-heading text-xl font-bold text-slate-400">رپورٹ منتخب کریں</h3>
            <p className="text-slate-400 text-sm">اوپر دی گئی کسی بھی رپورٹ پر کلک کر کے تفصیلات دیکھیں</p>
         </div>
      </div>
    </div>
  );
}
