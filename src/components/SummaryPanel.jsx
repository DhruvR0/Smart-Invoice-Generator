import React from 'react';
import { calculateInvoiceTotals } from '../utils/calculations';

const SummaryPanel = ({ items }) => {
  const totals = calculateInvoiceTotals(items);

  return (
    <div className="glass-card glass-card--dark p-6 shadow-xl">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-white/60">Summary</p>
          <h2 className="text-2xl font-bold text-white mt-2">Invoice Overview</h2>
        </div>
        <span className="px-3 py-1 text-xs font-semibold rounded-full border border-white/30 text-white/80">
          Live
        </span>
      </div>

      <div className="mt-6 rounded-2xl bg-gradient-to-r from-primary-500/20 to-indigo-500/30 p-5 border border-white/10">
        <p className="text-sm text-white/70">Grand Total</p>
        <p className="text-4xl font-semibold text-white mt-1">
          ${parseFloat(totals.grandTotal).toFixed(2)}
        </p>
        <p className="text-xs text-white/60 mt-1">
          Includes discounts and extra charges in real-time.
        </p>
      </div>

      <div className="mt-6 space-y-4">
        <div className="flex items-center justify-between text-sm text-white/80">
          <span>Total Items</span>
          <span className="font-semibold text-white">{totals.totalItems}</span>
        </div>
        <div className="flex items-center justify-between text-sm text-white/80">
          <span>Total Discount</span>
          <span className="font-semibold text-emerald-200">
            -${parseFloat(totals.totalDiscount).toFixed(2)}
          </span>
        </div>
        <div className="flex items-center justify-between text-sm text-white/80">
          <span>Total Extra Charges</span>
          <span className="font-semibold text-sky-200">
            +${parseFloat(totals.totalExtraCharges).toFixed(2)}
          </span>
        </div>
      </div>

      <div className="mt-5 space-y-3">
        <div>
          <p className="text-xs uppercase tracking-wide text-white/50">Discount mix</p>
          <div className="mt-2 h-2 w-full rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-emerald-400"
              style={{
                width: `${Math.min(100, totals.totalItems ? (parseFloat(totals.totalDiscount) / (parseFloat(totals.grandTotal) || 1)) * 100 : 0)}%`,
              }}
            />
          </div>
        </div>
        <div>
          <p className="text-xs uppercase tracking-wide text-white/50">Warranty add-ons</p>
          <div className="mt-2 h-2 w-full rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-sky-400"
              style={{
                width: `${Math.min(100, totals.totalItems ? (parseFloat(totals.totalExtraCharges) / (parseFloat(totals.grandTotal) || 1)) * 100 : 0)}%`,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SummaryPanel;

