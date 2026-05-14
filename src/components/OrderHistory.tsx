import React, { useState } from 'react';
import { 
  Search, 
  Printer, 
  Trash2, 
  User, 
  Calendar, 
  History,
  Download
} from 'lucide-react';
import { format } from 'date-fns';
import { cn, formatCurrency } from '../lib/utils';
import { Invoice } from '../types';

interface OrderHistoryProps {
  invoices: Invoice[];
  onDelete: (id: string) => void;
  onPrint: (invoice: Invoice) => void;
}

export function OrderHistory({ invoices, onDelete, onPrint }: OrderHistoryProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredInvoices = invoices.filter(inv => 
    inv.customerName.includes(searchTerm) || 
    inv.invoiceNo.includes(searchTerm)
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h2 className="urdu-heading text-3xl font-bold text-slate-900">آرڈر ہسٹری</h2>
        <div className="relative w-full md:w-96">
          <input 
            type="text" 
            placeholder="گاہک یا بل نمبر سے تلاش کریں..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pr-12 pl-6 py-3.5 rounded-2xl bg-white border border-slate-200 outline-none focus:border-primary/20 transition-all font-medium shadow-sm"
          />
          <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
        </div>
      </div>

      <div className="premium-card overflow-hidden">
        <div className="overflow-x-auto no-scrollbar">
          <table className="w-full text-right border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="px-8 py-6 urdu-heading font-black text-slate-500 uppercase tracking-widest text-xs">بل نمبر</th>
                <th className="px-8 py-6 urdu-heading font-black text-slate-500 uppercase tracking-widest text-xs">گاہک کا نام</th>
                <th className="px-8 py-6 urdu-heading font-black text-slate-500 uppercase tracking-widest text-xs">تاریخ</th>
                <th className="px-8 py-6 urdu-heading font-black text-slate-500 uppercase tracking-widest text-xs">ٹوٹل رقم</th>
                <th className="px-8 py-6 urdu-heading font-black text-slate-500 uppercase tracking-widest text-xs">بقایا بیلنس</th>
                <th className="px-8 py-6 urdu-heading font-black text-slate-500 uppercase tracking-widest text-xs">ایکشنز</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredInvoices.length > 0 ? filteredInvoices.map((inv) => (
                <tr key={inv.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-8 py-5 font-black text-primary text-sm tracking-wider">{inv.invoiceNo}</td>
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-3 justify-end">
                      <span className="font-bold text-slate-900 urdu-heading">{inv.customerName}</span>
                      <div className="p-2 rounded-lg bg-slate-100 text-slate-400">
                        <User size={14} />
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-slate-500 text-sm font-medium">
                    {format(new Date(inv.date), 'dd MMM yyyy, hh:mm a')}
                  </td>
                  <td className="px-8 py-5">
                    <span className="font-black text-slate-900" dir="ltr">{formatCurrency(inv.totalAmount)}</span>
                  </td>
                  <td className="px-8 py-5">
                    <span className={cn(
                      "px-4 py-1.5 rounded-full text-xs font-black tracking-wider uppercase",
                      inv.remainingBalance > 0 ? "bg-amber-100 text-amber-700" : "bg-emerald-100 text-emerald-700"
                    )}>
                      {inv.remainingBalance > 0 ? formatCurrency(inv.remainingBalance) : 'CLEAR'}
                    </span>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-2 justify-end opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => onPrint(inv)} className="p-2.5 bg-primary/5 text-primary rounded-xl hover:bg-primary hover:text-white transition-all shadow-sm">
                        <Printer size={18} />
                      </button>
                      <button onClick={() => onDelete(inv.id)} className="p-2.5 bg-red-50 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all shadow-sm">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={6} className="px-8 py-24 text-center space-y-6">
                    <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-slate-200">
                      <History size={48} />
                    </div>
                    <div className="space-y-1">
                      <p className="urdu-heading text-xl font-bold text-slate-400">کوئی آرڈر نہیں ملا</p>
                      <p className="text-slate-300 text-sm">تلاش کے الفاظ تبدیل کر کے دیکھیں</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
