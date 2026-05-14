import React, { useState, useEffect } from 'react';
import { 
  ShoppingBag, 
  LayoutDashboard, 
  History, 
  BarChart3, 
  Settings, 
  Menu, 
  X,
  RotateCcw,
  Printer,
  CheckCircle2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from './lib/utils';
import { Invoice } from './types';
import { POSOrders } from './components/POSOrders';
import { Dashboard } from './components/Dashboard';
import { OrderHistory } from './components/OrderHistory';
import { Reports } from './components/Reports';
import { InvoicePrint } from './components/InvoicePrint';

export default function App() {
  const [activeTab, setActiveTab] = useState<'pos' | 'dashboard' | 'history' | 'mis'>('pos');
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [showPrintModal, setShowPrintModal] = useState(false);
  const [invoiceToPrint, setInvoiceToPrint] = useState<Invoice | null>(null);

  // Persistence logic
  useEffect(() => {
    const saved = localStorage.getItem('iuc_invoices_v3');
    if (saved) setInvoices(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('iuc_invoices_v3', JSON.stringify(invoices));
  }, [invoices]);

  const handleSaveInvoice = (invoice: Invoice) => {
    setInvoices([invoice, ...invoices]);
    setInvoiceToPrint(invoice);
    setShowPrintModal(true);
  };

  const handleDeleteInvoice = (id: string) => {
    if (confirm('کیا آپ واقعی یہ آرڈر ڈیلیٹ کرنا چاہتے ہیں؟')) {
      setInvoices(invoices.filter(inv => inv.id !== id));
    }
  };

  const handlePrint = (invoice: Invoice) => {
    setInvoiceToPrint(invoice);
    setTimeout(() => window.print(), 100);
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50 overflow-hidden" dir="rtl">
      {/* Mobile Header */}
      <header className="md:hidden glass sticky top-0 z-50 px-4 py-3 flex items-center justify-between border-b no-print">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-accent shadow-lg shadow-primary/20">
            <ShoppingBag size={20} />
          </div>
          <h1 className="urdu-heading text-lg font-bold text-primary">اقراء یونیفارم سینٹر</h1>
        </div>
        <button onClick={() => setSidebarOpen(true)} className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg">
          <Menu size={24} />
        </button>
      </header>

      {/* Sidebar Navigation */}
      <aside className={cn(
        "fixed inset-y-0 right-0 w-72 glass z-50 transform transition-transform duration-300 md:relative md:translate-x-0 md:bg-white md:border-l md:shadow-none no-print",
        isSidebarOpen ? "translate-x-0 shadow-2xl" : "translate-x-full"
      )}>
        <div className="h-full flex flex-col p-6">
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center text-accent shadow-xl shadow-primary/30">
                <ShoppingBag size={26} />
              </div>
              <div className="text-right">
                <h1 className="urdu-heading text-xl font-bold text-primary">اقراء یونیفارم</h1>
                <p className="text-[10px] text-slate-400 font-black tracking-[0.2em] uppercase">Premium POS</p>
              </div>
            </div>
            <button onClick={() => setSidebarOpen(false)} className="md:hidden p-2 hover:bg-slate-100 rounded-full text-slate-400">
              <X size={20} />
            </button>
          </div>

          <nav className="flex-1 space-y-2">
            <NavItem 
              active={activeTab === 'pos'} 
              onClick={() => {setActiveTab('pos'); setSidebarOpen(false)}} 
              icon={<ShoppingBag size={20} />} 
              label="نیو آرڈر" 
            />
            <NavItem 
              active={activeTab === 'dashboard'} 
              onClick={() => {setActiveTab('dashboard'); setSidebarOpen(false)}} 
              icon={<LayoutDashboard size={20} />} 
              label="ڈیش بورڈ" 
            />
            <NavItem 
              active={activeTab === 'history'} 
              onClick={() => {setActiveTab('history'); setSidebarOpen(false)}} 
              icon={<History size={20} />} 
              label="آرڈر ہسٹری" 
            />
            <NavItem 
              active={activeTab === 'mis'} 
              onClick={() => {setActiveTab('mis'); setSidebarOpen(false)}} 
              icon={<BarChart3 size={20} />} 
              label="رپورٹس" 
            />
          </nav>

          <div className="mt-auto pt-6 border-t border-slate-100">
            <NavItem 
              active={false} 
              onClick={() => {}} 
              icon={<Settings size={20} />} 
              label="سیٹنگز" 
            />
            <div className="mt-6 p-5 rounded-[2rem] bg-slate-50 border border-slate-100 text-center">
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-2">Cloud Synced</p>
              <div className="w-full bg-emerald-100 h-1 rounded-full overflow-hidden">
                <div className="bg-emerald-500 h-full w-full" />
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 h-screen overflow-y-auto no-scrollbar scroll-smooth no-print">
        <div className="max-w-6xl mx-auto p-4 md:p-10">
          <AnimatePresence mode="wait">
            {activeTab === 'pos' && (
              <motion.div 
                key="pos" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
              >
                <POSOrders onSave={handleSaveInvoice} />
              </motion.div>
            )}

            {activeTab === 'dashboard' && (
              <motion.div 
                key="dashboard" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
              >
                <Dashboard invoices={invoices} />
              </motion.div>
            )}

            {activeTab === 'history' && (
              <motion.div 
                key="history" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }}
              >
                <OrderHistory invoices={invoices} onDelete={handleDeleteInvoice} onPrint={handlePrint} />
              </motion.div>
            )}

            {activeTab === 'mis' && (
              <motion.div 
                key="mis" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
              >
                <Reports />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Mobile Sticky Bottom Bar */}
      <footer className="md:hidden glass fixed bottom-0 left-0 right-0 z-50 px-8 py-5 border-t flex items-center justify-between rounded-t-[2.5rem] no-print shadow-[0_-10px_30px_-10px_rgba(0,0,0,0.1)]">
        <MobileNavItem active={activeTab === 'pos'} onClick={() => setActiveTab('pos')} icon={<ShoppingBag size={24} />} />
        <MobileNavItem active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} icon={<LayoutDashboard size={24} />} />
        <MobileNavItem active={activeTab === 'history'} onClick={() => setActiveTab('history')} icon={<History size={24} />} />
        <MobileNavItem active={activeTab === 'mis'} onClick={() => setActiveTab('mis')} icon={<BarChart3 size={24} />} />
      </footer>

      {/* Print Overlay (Hidden by default, shown during print) */}
      <div className="hidden print:block fixed inset-0 z-[200] bg-white overflow-visible">
        {invoiceToPrint && <InvoicePrint invoice={invoiceToPrint} />}
      </div>

      {/* Success/Print Modal */}
      <AnimatePresence>
        {showPrintModal && invoiceToPrint && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[150] flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-md no-print"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 40 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0, y: 40 }}
              className="bg-white rounded-[3rem] w-full max-w-xl shadow-2xl overflow-hidden p-2"
            >
              <div className="p-10 text-center space-y-8">
                <div className="w-24 h-24 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center mx-auto shadow-inner">
                  <CheckCircle2 size={48} />
                </div>
                
                <div className="space-y-2">
                  <h3 className="urdu-heading text-3xl font-bold text-slate-900">آرڈر محفوظ ہو گیا ہے!</h3>
                  <p className="text-slate-500 font-medium text-lg">بل پرنٹ کرنے کے لیے نیچے دیے گئے بٹن پر کلک کریں۔</p>
                </div>

                <div className="bg-slate-50 rounded-[2rem] p-8 space-y-4 border border-slate-100">
                  <div className="flex justify-between items-center border-b border-slate-200/60 pb-4">
                    <span className="text-slate-400 urdu-heading font-bold">گاہک:</span>
                    <span className="font-black text-xl text-slate-900">{invoiceToPrint.customerName}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400 urdu-heading font-bold">بل نمبر:</span>
                    <span className="font-black text-xl text-primary" dir="ltr">{invoiceToPrint.invoiceNo}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <button 
                    onClick={() => { setShowPrintModal(false); window.print(); }}
                    className="flex items-center justify-center gap-3 py-5 rounded-[1.5rem] bg-primary text-white font-black text-lg hover:scale-[1.02] transition-all shadow-2xl shadow-primary/30"
                  >
                    <Printer size={22} />
                    <span>پرنٹ کریں</span>
                  </button>
                  <button 
                    onClick={() => setShowPrintModal(false)}
                    className="flex items-center justify-center gap-3 py-5 rounded-[1.5rem] bg-slate-100 text-slate-600 font-black text-lg hover:bg-slate-200 transition-all"
                  >
                    <X size={22} />
                    <span>بند کریں</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function NavItem({ active, onClick, icon, label }: any) {
  return (
    <button onClick={onClick} className={cn(
      "w-full flex items-center gap-4 px-6 py-5 rounded-2xl transition-all duration-300 group",
      active ? "bg-primary text-white shadow-2xl shadow-primary/20 translate-x-1" : "text-slate-400 hover:bg-slate-50 hover:text-primary"
    )}>
      <span className={cn("transition-transform duration-300", active ? "scale-110" : "group-hover:scale-110")}>{icon}</span>
      <span className="urdu-heading font-bold text-lg">{label}</span>
    </button>
  );
}

function MobileNavItem({ active, onClick, icon }: any) {
  return (
    <button onClick={onClick} className={cn(
      "p-5 rounded-2xl transition-all duration-300",
      active ? "bg-primary text-white shadow-xl shadow-primary/20 scale-110 -translate-y-2" : "text-slate-300"
    )}>
      {icon}
    </button>
  );
}

