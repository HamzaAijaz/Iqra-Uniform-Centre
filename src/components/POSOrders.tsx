import React, { useState, useMemo, useEffect } from 'react';
import { 
  User, 
  Mic, 
  Calendar, 
  ArrowRight, 
  RotateCcw, 
  Save, 
  ShoppingBag, 
  Wallet, 
  CheckCircle2 
} from 'lucide-react';
import { format } from 'date-fns';
import { motion } from 'framer-motion';
import { cn, formatCurrency, convertToUrduNumber } from '../lib/utils';
import { SizeCard } from './SizeCard';
import { Invoice, Item, CustomerType } from '../types';

const SIZES = [20, 22, 24, 26, 28, 30, 32, 34, 36, 38, 40];

const CUSTOMER_TEMPLATES: CustomerType[] = [
  {
    id: 'idrees',
    name: 'قاری ادریس صاحب',
    rates: {
      boys: { 20: 775, 22: 800, 24: 825, 26: 850, 28: 875, 30: 900, 32: 925, 34: 975, 36: 1025, 38: 1125, 40: 1225 },
      girls: { 20: 925, 22: 950, 24: 975, 26: 1000, 28: 1025, 30: 1050, 32: 1075, 34: 1125, 36: 1175, 38: 1275, 40: 1375 }
    }
  },
  {
    id: 'sadiq',
    name: 'قاری صادق صاحب',
    rates: {
      boys: { 20: 800, 22: 850, 24: 900, 26: 950, 28: 1000, 30: 1050, 32: 1100, 34: 1150, 36: 1250, 38: 1450, 40: 1750 },
      girls: { 20: 1000, 22: 1050, 24: 1100, 26: 1150, 28: 1200, 30: 1250, 32: 1300, 34: 1350, 36: 1450, 38: 1650, 40: 1950 }
    }
  }
];

interface POSOrdersProps {
  onSave: (invoice: Invoice) => void;
}

export function POSOrders({ onSave }: POSOrdersProps) {
  const [customerName, setCustomerName] = useState('');
  const [selectedTemplateId, setSelectedTemplateId] = useState('idrees');
  const [prevBalance, setPrevBalance] = useState(0);
  const [receivedAmount, setReceivedAmount] = useState(0);
  const [extraAmount, setExtraAmount] = useState(0);
  const [extraDescription, setExtraDescription] = useState('');
  const [pocketAmount, setPocketAmount] = useState(0);
  const [dupattaQty, setDupattaQty] = useState(0);
  const [dupattaRate, setDupattaRate] = useState(0);
  
  const [boysQuantities, setBoysQuantities] = useState<{ [key: number]: number }>(
    SIZES.reduce((acc, s) => ({ ...acc, [s]: 0 }), {})
  );
  const [girlsQuantities, setGirlsQuantities] = useState<{ [key: number]: number }>(
    SIZES.reduce((acc, s) => ({ ...acc, [s]: 0 }), {})
  );

  const [isRecording, setIsRecording] = useState(false);

  const currentRates = useMemo(() => {
    return CUSTOMER_TEMPLATES.find(t => t.id === selectedTemplateId)?.rates || CUSTOMER_TEMPLATES[0].rates;
  }, [selectedTemplateId]);

  const totals = useMemo(() => {
    let bQty = 0, gQty = 0, bAmt = 0, gAmt = 0;
    SIZES.forEach(s => {
      const bq = boysQuantities[s] || 0;
      const gq = girlsQuantities[s] || 0;
      bQty += bq; gQty += gq;
      bAmt += bq * currentRates.boys[s];
      gAmt += gq * currentRates.girls[s];
    });
    const dupattaAmt = dupattaQty * dupattaRate;
    const subTotal = bAmt + gAmt + extraAmount + pocketAmount + dupattaAmt;
    const finalTotal = subTotal + prevBalance - receivedAmount;
    return { bQty, gQty, totalQty: bQty + gQty, bAmt, gAmt, subTotal, finalTotal };
  }, [boysQuantities, girlsQuantities, extraAmount, pocketAmount, dupattaQty, dupattaRate, prevBalance, receivedAmount, currentRates]);

  const handleSave = () => {
    if (!customerName) return alert('براہ کرم گاہک کا نام لکھیں۔');

    const items: Item[] = [];
    SIZES.forEach(s => {
      if (boysQuantities[s] > 0) items.push({ size: s, gender: 'boys', quantity: boysQuantities[s], rate: currentRates.boys[s] });
      if (girlsQuantities[s] > 0) items.push({ size: s, gender: 'girls', quantity: girlsQuantities[s], rate: currentRates.girls[s] });
    });

    onSave({
      id: Math.random().toString(36).substr(2, 9),
      invoiceNo: `IUC-${Date.now().toString().slice(-6)}`,
      customerName,
      date: new Date().toISOString(),
      items,
      prevBalance,
      receivedAmount,
      extraAmount,
      extraDescription,
      pocketAmount,
      dupattaQty,
      dupattaRate,
      totalAmount: totals.subTotal,
      remainingBalance: totals.finalTotal,
    });
    resetForm();
  };

  const resetForm = () => {
    setCustomerName('');
    setPrevBalance(0);
    setReceivedAmount(0);
    setExtraAmount(0);
    setExtraDescription('');
    setPocketAmount(0);
    setDupattaQty(0);
    setDupattaRate(0);
    setBoysQuantities(SIZES.reduce((acc, s) => ({ ...acc, [s]: 0 }), {}));
    setGirlsQuantities(SIZES.reduce((acc, s) => ({ ...acc, [s]: 0 }), {}));
  };

  const startSpeechRecognition = () => {
    if (!('webkitSpeechRecognition' in window)) return alert('سپورٹ دستیاب نہیں۔');
    const recognition = new (window as any).webkitSpeechRecognition();
    recognition.lang = 'ur-PK';
    recognition.onstart = () => setIsRecording(true);
    recognition.onend = () => setIsRecording(false);
    recognition.onresult = (event: any) => setCustomerName(event.results[0][0].transcript);
    recognition.start();
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="urdu-heading text-3xl font-bold text-slate-900">نیا آرڈر تیار کریں</h2>
          <p className="text-slate-500 mt-1">گاہک کی تفصیلات اور سائز منتخب کریں</p>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={resetForm} className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-medium hover:bg-white transition-all">
            <RotateCcw size={18} />
            <span>صاف کریں</span>
          </button>
          <button onClick={handleSave} className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-primary text-white font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] transition-all">
            <Save size={18} />
            <span>محفوظ کریں</span>
          </button>
        </div>
      </div>

      {/* Customer Info Card */}
      <div className="premium-card p-6 md:p-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-3">
            <label className="text-sm font-bold text-slate-700 flex items-center gap-2 px-1">
              <User size={16} className="text-secondary" /> گاہک کا نام
            </label>
            <div className="relative">
              <input 
                type="text" 
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="نام یہاں لکھیں..."
                className="w-full px-5 py-3.5 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-white outline-none transition-all pr-12 text-lg"
              />
              <button onClick={startSpeechRecognition} className={cn("absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-xl", isRecording ? "bg-red-100 text-red-600 animate-pulse" : "text-slate-300 hover:text-primary")}>
                <Mic size={20} />
              </button>
              <User size={20} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300" />
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-sm font-bold text-slate-700 flex items-center gap-2 px-1">
              <ArrowRight size={16} className="text-secondary" /> ریٹ ٹیمپلیٹ
            </label>
            <div className="grid grid-cols-2 gap-2">
              {CUSTOMER_TEMPLATES.map(t => (
                <button key={t.id} onClick={() => setSelectedTemplateId(t.id)} className={cn("px-4 py-3 rounded-2xl text-sm font-bold transition-all border-2", selectedTemplateId === t.id ? "bg-primary/5 border-primary text-primary" : "bg-slate-50 border-transparent text-slate-500 hover:bg-slate-100")}>
                  {t.name}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-sm font-bold text-slate-700 flex items-center gap-2 px-1">
              <Calendar size={16} className="text-secondary" /> تاریخ
            </label>
            <div className="w-full px-5 py-3.5 rounded-2xl bg-slate-100 text-slate-900 font-bold text-center text-lg">{convertToUrduNumber(format(new Date(), 'dd MMMM yyyy'))}</div>
          </div>
        </div>
      </div>

      {/* Grid Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <SectionGrid title="لڑکوں کے سائز" gender="boys" quantities={boysQuantities} rates={currentRates.boys} onUpdate={(s,v) => setBoysQuantities({...boysQuantities,[s]:v})} accent="boys" />
        <SectionGrid title="لڑکیوں کے سائز" gender="girls" quantities={girlsQuantities} rates={currentRates.girls} onUpdate={(s,v) => setGirlsQuantities({...girlsQuantities,[s]:v})} accent="girls" />
      </div>

      {/* Billing & Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 premium-card p-6 space-y-6">
          <h3 className="urdu-heading text-lg font-bold border-b pb-4">اضافی تفصیلات</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <NumericInput label="پچھلا بقایا" value={prevBalance} icon={<Wallet size={18}/>} onChange={setPrevBalance} />
            <NumericInput label="وصول شدہ رقم" value={receivedAmount} icon={<CheckCircle2 size={18}/>} onChange={setReceivedAmount} />
            <div className="space-y-3 sm:col-span-2">
              <label className="text-sm font-bold text-slate-700">اضافی تفصیل</label>
              <div className="grid grid-cols-3 gap-4">
                <input type="text" placeholder="سلائی وغیرہ" value={extraDescription} onChange={e => setExtraDescription(e.target.value)} className="col-span-2 px-5 py-3 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-white outline-none" />
                <input type="number" placeholder="رقم" value={extraAmount || ''} onChange={e => setExtraAmount(Number(e.target.value))} className="px-5 py-3 rounded-2xl bg-slate-50 border-2 border-transparent focus:bg-white outline-none text-center font-bold" />
              </div>
            </div>
            <NumericInput label="پاکٹ رقم" value={pocketAmount} icon={<ShoppingBag size={18}/>} onChange={setPocketAmount} />
            <div className="space-y-3">
              <label className="text-sm font-bold text-slate-700">دوپٹہ</label>
              <div className="grid grid-cols-2 gap-2">
                  <input type="number" placeholder="تعداد" value={dupattaQty || ''} onChange={e => setDupattaQty(Number(e.target.value))} className="px-4 py-3 rounded-2xl bg-slate-50 text-center outline-none" />
                  <input type="number" placeholder="ریٹ" value={dupattaRate || ''} onChange={e => setDupattaRate(Number(e.target.value))} className="px-4 py-3 rounded-2xl bg-slate-50 text-center outline-none" />
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="premium-card p-8 bg-primary text-white sticky top-4 shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform duration-700" />
            <div className="relative space-y-6">
              <h3 className="urdu-heading text-xl font-bold text-accent">آرڈر سمری</h3>
              <div className="space-y-4 pt-4 border-t border-white/10">
                <SummaryRow label="ٹوٹل تعداد" value={totals.totalQty} />
                <SummaryRow label="بل کی رقم" value={formatCurrency(totals.subTotal)} isMoney />
                {totals.finalTotal !== totals.subTotal && (
                  <div className="pt-4 border-t border-white/10 space-y-3">
                    <SummaryRow label="وصول شدہ" value={formatCurrency(receivedAmount)} isMoney muted />
                    <div className="flex justify-between text-xl font-bold pt-2">
                      <span className="urdu-heading text-accent">بقایا رقم</span>
                      <span dir="ltr">{formatCurrency(totals.finalTotal)}</span>
                    </div>
                  </div>
                )}
              </div>
              <button onClick={handleSave} className="w-full mt-4 py-4 rounded-2xl bg-accent text-primary font-bold text-lg hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl shadow-black/20">محفوظ کریں</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SectionGrid({ title, gender, quantities, rates, onUpdate, accent }: any) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between px-2">
        <h3 className={cn("urdu-heading text-xl font-bold", accent === 'boys' ? 'text-boys' : 'text-girls')}>{title}</h3>
        <span className={cn("text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest", accent === 'boys' ? 'bg-boys/10 text-boys' : 'bg-girls/10 text-girls')}>{gender.toUpperCase()} SECTION</span>
      </div>
      <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-4 gap-4">
        {SIZES.map(s => <SizeCard key={gender+s} size={s} gender={gender} quantity={quantities[s]} rate={rates[s]} onUpdate={v => onUpdate(s,Math.max(0,v))} />)}
      </div>
    </div>
  );
}

function NumericInput({ label, value, icon, onChange }: any) {
  return (
    <div className="space-y-3 text-right">
      <label className="text-sm font-bold text-slate-700 flex items-center justify-end gap-2">{label} {icon}</label>
      <input type="number" value={value || ''} onChange={e => onChange(Number(e.target.value))} className="w-full px-5 py-3.5 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-primary/20 text-lg font-bold text-center outline-none" placeholder="0" />
    </div>
  );
}

function SummaryRow({ label, value, isMoney, muted }: any) {
  return (
    <div className={cn("flex justify-between", muted ? "text-white/60 text-sm" : "text-white")}>
      <span className="urdu-heading">{label}</span>
      <span className="font-bold" dir={isMoney ? "ltr" : "rtl"}>{value}</span>
    </div>
  );
}
