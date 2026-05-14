import React from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Invoice } from '../types';
import { formatCurrency, convertToUrduNumber } from '../lib/utils';
import { format } from 'date-fns';

interface InvoicePrintProps {
  invoice: Invoice;
}

export function InvoicePrint({ invoice }: InvoicePrintProps) {
  const boysItems = invoice.items.filter(i => i.gender === 'boys');
  const girlsItems = invoice.items.filter(i => i.gender === 'girls');

  return (
    <div className="bg-white p-8 max-w-2xl mx-auto border shadow-sm print:shadow-none print:border-none" dir="rtl">
      {/* Header */}
      <div className="flex justify-between items-start border-b-4 border-primary pb-6 mb-8">
        <div>
          <h1 className="urdu-heading text-4xl font-bold text-primary">اقراء یونیفارم سینٹر</h1>
          <p className="text-slate-500 font-bold mt-2">مین بازار، سرگودھا روڈ</p>
          <p className="text-slate-500 font-bold">فون: 0300-7091671</p>
        </div>
        <div className="text-left">
          <div className="bg-primary text-white px-6 py-2 rounded-lg font-bold mb-2">رقم کی وصولی کا بل</div>
          <p className="font-bold text-slate-700">بل نمبر: <span dir="ltr">{invoice.invoiceNo}</span></p>
          <p className="font-bold text-slate-700">تاریخ: {convertToUrduNumber(format(new Date(invoice.date), 'dd/MM/yyyy'))}</p>
        </div>
      </div>

      {/* Customer Info */}
      <div className="bg-slate-50 p-6 rounded-2xl mb-8 flex justify-between items-center border border-slate-100">
        <div className="space-y-1">
          <p className="urdu-heading text-slate-500 text-sm">گاہک کا نام:</p>
          <h2 className="urdu-heading text-2xl font-bold text-slate-900">{invoice.customerName}</h2>
        </div>
        <div className="bg-white p-2 rounded-xl shadow-sm border border-slate-100">
          <QRCodeSVG value={invoice.invoiceNo} size={60} />
        </div>
      </div>

      {/* Items Tables */}
      <div className="space-y-8">
        {boysItems.length > 0 && (
          <SectionTable title="لڑکوں کی تفصیل" items={boysItems} themeColor="text-boys" />
        )}
        {girlsItems.length > 0 && (
          <SectionTable title="لڑکیوں کی تفصیل" items={girlsItems} themeColor="text-girls" />
        )}
      </div>

      {/* Summary Section */}
      <div className="mt-12 grid grid-cols-2 gap-8 items-end">
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 italic text-slate-500 text-sm">
            نوٹ: خریدا ہوا مال واپس یا تبدیل نہیں ہوگا۔ کمپیوٹرائزڈ بل۔
          </div>
          <div className="text-center pt-8">
            <div className="w-40 h-px bg-slate-300 mx-auto" />
            <p className="text-xs font-bold mt-2 text-slate-400">دستخط دکاندار</p>
          </div>
        </div>

        <div className="space-y-3">
          <SummaryField label="کل قیمت" value={formatCurrency(invoice.totalAmount)} />
          {invoice.extraAmount > 0 && (
            <SummaryField label={`اضافی (${invoice.extraDescription || 'دیگر'})`} value={formatCurrency(invoice.extraAmount)} />
          )}
          {invoice.pocketAmount > 0 && (
            <SummaryField label="جیب رقم" value={formatCurrency(invoice.pocketAmount)} />
          )}
          {invoice.prevBalance > 0 && (
            <SummaryField label="پچھلا بقایا" value={formatCurrency(invoice.prevBalance)} />
          )}
          <SummaryField label="وصول شدہ" value={formatCurrency(invoice.receivedAmount)} highlight />
          <div className="flex justify-between items-center bg-primary text-white p-4 rounded-2xl shadow-lg">
            <span className="urdu-heading font-bold text-lg text-accent">باقی رقم</span>
            <span className="text-2xl font-black" dir="ltr">{formatCurrency(invoice.remainingBalance)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function SectionTable({ title, items, themeColor }: { title: string; items: any[]; themeColor: string }) {
  const totalQty = items.reduce((sum, i) => sum + i.quantity, 0);
  const totalAmt = items.reduce((sum, i) => sum + (i.quantity * i.rate), 0);

  return (
    <div className="space-y-3">
      <h3 className={cn("urdu-heading font-bold text-lg border-b-2 pb-1 inline-block", themeColor)}>{title}</h3>
      <table className="w-full text-right">
        <thead className="bg-slate-50">
          <tr>
            <th className="py-2 px-4 urdu-heading text-sm">سائز</th>
            <th className="py-2 px-4 urdu-heading text-sm">ریٹ</th>
            <th className="py-2 px-4 urdu-heading text-sm">تعداد</th>
            <th className="py-2 px-4 urdu-heading text-sm">ٹوٹل</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, idx) => (
            <tr key={idx} className="border-b border-slate-100">
              <td className="py-3 px-4 font-bold">{convertToUrduNumber(item.size)}</td>
              <td className="py-3 px-4 text-slate-500" dir="ltr">{formatCurrency(item.rate)}</td>
              <td className="py-3 px-4 font-bold">{convertToUrduNumber(item.quantity || 0)}</td>
              <td className="py-3 px-4 font-bold" dir="ltr">{formatCurrency(item.quantity * item.rate)}</td>
            </tr>
          ))}
        </tbody>
        <tfoot className="bg-slate-50/50 font-bold">
          <tr>
            <td colSpan={2} className="py-2 px-4">میزان:</td>
            <td className="py-2 px-4">{convertToUrduNumber(totalQty)}</td>
            <td className="py-2 px-4" dir="ltr">{formatCurrency(totalAmt)}</td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}

function SummaryField({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="flex justify-between items-center px-2">
      <span className="urdu-heading text-slate-600 font-medium">{label}</span>
      <span className={cn("font-bold text-lg text-slate-800", highlight && "text-emerald-600")} dir="ltr">{value}</span>
    </div>
  );
}
