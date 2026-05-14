import React, { useMemo } from 'react';
import { 
  TrendingUp, 
  CheckCircle2, 
  Wallet, 
  FileText 
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Cell,
  PieChart,
  Pie
} from 'recharts';
import { format, subDays } from 'date-fns';
import { StatCard } from './DashboardItems';
import { formatCurrency, convertToUrduNumber } from '../lib/utils';
import { Invoice } from '../types';

interface DashboardProps {
  invoices: Invoice[];
}

export function Dashboard({ invoices }: DashboardProps) {
  const stats = useMemo(() => {
    const totalSales = invoices.reduce((acc, inv) => acc + inv.totalAmount, 0);
    const totalReceived = invoices.reduce((acc, inv) => acc + (inv.receivedAmount || 0), 0);
    const totalBalance = invoices.reduce((acc, inv) => acc + (inv.remainingBalance || 0), 0);
    
    const last7Days = Array.from({ length: 7 }).map((_, i) => {
      const d = subDays(new Date(), 6 - i);
      const ds = format(d, 'yyyy-MM-dd');
      const sales = invoices
        .filter(inv => inv.date.startsWith(ds))
        .reduce((sum, inv) => sum + inv.totalAmount, 0);
      return { name: format(d, 'EEE'), value: sales };
    });

    let bTotal = 0, gTotal = 0;
    invoices.forEach(inv => {
      inv.items.forEach(item => {
        if (item.gender === 'boys') bTotal += item.quantity;
        else gTotal += item.quantity;
      });
    });

    return { totalSales, totalReceived, totalBalance, last7Days, genderData: [
      { name: 'لڑکے', value: bTotal },
      { name: 'لڑکیاں', value: gTotal }
    ] };
  }, [invoices]);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="urdu-heading text-3xl font-bold text-slate-900">ڈیش بورڈ</h2>
        <div className="px-5 py-2.5 bg-white border border-slate-200 rounded-2xl text-sm font-black text-primary shadow-sm">آج: {format(new Date(), 'dd MMM yyyy')}</div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="کل سیل" value={formatCurrency(stats.totalSales)} icon={<TrendingUp size={24}/>} color="bg-primary" accentColor="text-accent" />
        <StatCard title="کل وصولی" value={formatCurrency(stats.totalReceived)} icon={<CheckCircle2 size={24}/>} color="bg-emerald-600" />
        <StatCard title="آؤٹ اسٹینڈنگ" value={formatCurrency(stats.totalBalance)} icon={<Wallet size={24}/>} color="bg-amber-500" />
        <StatCard title="کل آرڈرز" value={convertToUrduNumber(invoices.length)} icon={<FileText size={24}/>} color="bg-slate-800" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="premium-card p-8">
          <h3 className="urdu-heading text-xl font-bold text-slate-800 mb-8 border-b pb-4">سیلز ٹرینڈ (گزشتہ ۷ دن)</h3>
          <div className="h-[320px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.last7Days}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <YAxis hide />
                <Tooltip contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'}} cursor={{fill: '#f8faff', radius: 10}} />
                <Bar dataKey="value" fill="#0b1f3a" radius={[12, 12, 12, 12]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="premium-card p-8">
          <h3 className="urdu-heading text-xl font-bold text-slate-800 mb-8 border-b pb-4">لڑکے بمقابلہ لڑکیاں (سیلز)</h3>
          <div className="h-[320px] w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={stats.genderData} cx="50%" cy="50%" innerRadius={80} outerRadius={110} paddingAngle={8} dataKey="value" label={({name, percent}) => `${name} ${(percent * 100).toFixed(0)}%`}>
                  <Cell fill="#1f4fb3" />
                  <Cell fill="#b3195c" />
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
