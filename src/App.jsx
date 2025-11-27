import React, { useState, useEffect, useRef } from 'react';
import ProductSearch from './components/ProductSearch';
import InvoiceTable from './components/InvoiceTable';
import SummaryPanel from './components/SummaryPanel';
import {
  calculateDiscount,
  calculateExtraCharge,
  calculateSubtotal,
  calculateInvoiceTotals,
} from './utils/calculations';
import { saveInvoice, loadLastInvoice } from './utils/storage';

function App() {
  const [customerName, setCustomerName] = useState('');
  const [invoiceDate, setInvoiceDate] = useState(
    new Date().toISOString().split('T')[0]
  );
  const [items, setItems] = useState([]);
  const [toast, setToast] = useState(null);
  const toastTimeoutRef = useRef(null);

  const showToast = (message, type = 'success') => {
    if (toastTimeoutRef.current) {
      clearTimeout(toastTimeoutRef.current);
    }
    setToast({ message, type });
    toastTimeoutRef.current = setTimeout(() => {
      setToast(null);
    }, 3000);
  };

  // Load last invoice from localStorage on mount
  useEffect(() => {
    const lastInvoice = loadLastInvoice();
    if (lastInvoice) {
      setCustomerName(lastInvoice.customerName || '');
      setInvoiceDate(lastInvoice.invoiceDate || new Date().toISOString().split('T')[0]);
      setItems(lastInvoice.items || []);
    }
  }, []);

  const resetInvoice = () => {
    setCustomerName('');
    setInvoiceDate(new Date().toISOString().split('T')[0]);
    setItems([]);
  };

  const handleSelectProduct = (product) => {
    const quantity = 1;
    const discount = calculateDiscount(product.price, quantity);
    const extraCharge = calculateExtraCharge(product.category);
    const subtotal = calculateSubtotal(product.price, quantity, discount, extraCharge);

    const newItem = {
      id: `item-${Date.now()}-${Math.random()}`,
      name: product.title,
      price: product.price,
      quantity,
      category: product.category,
      thumbnail: product.thumbnail,
      discount,
      extraCharge,
      subtotal,
    };

    setItems([...items, newItem]);
  };

  const handleUpdateItem = (index, updatedItem) => {
    const newItems = [...items];
    newItems[index] = updatedItem;
    setItems(newItems);
  };

  const handleDeleteItem = (index) => {
    const newItems = items.filter((_, i) => i !== index);
    setItems(newItems);
  };

  const handleSaveInvoice = () => {
    const invoiceData = {
      customerName,
      invoiceDate,
      items,
      createdAt: new Date().toISOString(),
    };

    const saved = saveInvoice(invoiceData);
    if (saved) {
      showToast('Invoice saved successfully!', 'success');
      resetInvoice();
    } else {
      showToast('Error saving invoice. Please try again.', 'error');
    }
  };

  const handleClearInvoice = () => {
    if (window.confirm('Are you sure you want to clear this invoice?')) {
      resetInvoice();
    }
  };

  const totals = calculateInvoiceTotals(items);

  return (
    <div className="relative min-h-screen text-slate-100">
      {toast && (
        <div className="fixed top-6 right-6 z-50">
          <div
            className={`rounded-2xl px-5 py-3 shadow-2xl backdrop-blur bg-white/10 border ${
              toast.type === 'error'
                ? 'border-rose-400/50 text-rose-100'
                : 'border-emerald-400/50 text-emerald-100'
            }`}
          >
            <p className="text-sm font-semibold">{toast.message}</p>
          </div>
        </div>
      )}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900" />
        <div className="absolute -top-32 -right-10 h-72 w-72 rounded-full bg-primary-500/30 blur-[110px]" />
        <div className="absolute top-10 left-10 h-64 w-64 rounded-full bg-pink-500/20 blur-[120px]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
        <div className="space-y-8">
          {/* Header */}
          <div className="glass-card glass-card--dark p-8 shadow-primary-500/20">
            <h1 className="text-4xl font-bold text-center text-white lg:text-5xl">
              Smart Invoice Generator
            </h1>
          </div>

          {/* Intake form */}
          <div className="glass-card p-8">
            <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
              <div className="w-full md:w-1/2">
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-[0.2em]">
                  Customer
                </p>
                <h2 className="text-2xl font-bold text-slate-900 mt-2">
                  Basic Invoice Details
                </h2>
                <p className="mt-2 text-sm text-slate-500">
                  Personalize the invoice header before adding products.
                </p>
              </div>
              <div className="w-full md:w-1/2 grid grid-cols-1 gap-5">
                <div>
                  <label className="text-sm font-semibold text-slate-600 mb-2 block">
                    Customer Name
                  </label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Aurora Retail Pvt. Ltd."
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="text-sm font-semibold text-slate-600 mb-2 block">
                    Invoice Date
                  </label>
                  <input
                    type="date"
                    value={invoiceDate}
                    onChange={(e) => setInvoiceDate(e.target.value)}
                    className="input-field"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Product Search Section */}
          <div className="relative z-30 glass-card p-8 overflow-visible">
            <div className="flex flex-col gap-4">
              <div>
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-[0.2em]">
                  Product Catalog
                </p>
                <h2 className="text-2xl font-bold text-slate-900 mt-2">
                  Search & Auto-fill Line Items
                </h2>
              </div>
              <ProductSearch onSelectProduct={handleSelectProduct} />
              <p className="text-xs text-slate-500">
                Live search powered by DummyJSON products. Selecting a result drops it directly into your invoice with smart rules applied.
              </p>
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Invoice Items Table */}
            <div className="lg:col-span-2">
              <div className="relative z-10 glass-card p-6">
                <div className="flex flex-col gap-3 mb-4 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="section-title mb-2">Line Items</p>
                    <h2 className="text-2xl font-bold text-slate-900">Invoice Items</h2>
                    <p className="text-sm text-slate-500">
                      Edit quantities and watch discounts or charges update instantly.
                    </p>
                  </div>
                  <div className="flex gap-3">
                    <span className="stat-chip">
                      <span className="h-2 w-2 rounded-full bg-emerald-500" />
                      {items.length} items added
                    </span>
                    <span className="stat-chip">
                      <span className="h-2 w-2 rounded-full bg-indigo-500" />
                      ${parseFloat(totals.grandTotal).toFixed(2)}
                    </span>
                  </div>
                </div>
                <InvoiceTable
                  items={items}
                  onUpdateItem={handleUpdateItem}
                  onDeleteItem={handleDeleteItem}
                />
              </div>
            </div>

            {/* Summary Panel */}
            <div className="lg:col-span-1">
              <div className="sticky top-8">
                <SummaryPanel items={items} />
                
                {/* Action Buttons */}
                <div className="mt-5 flex flex-col gap-3">
                  <button
                    onClick={handleSaveInvoice}
                    disabled={items.length === 0 || !customerName.trim()}
                    className="btn-primary disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                  >
                    Save Invoice
                  </button>
                  <button
                    onClick={handleClearInvoice}
                    className="btn-secondary"
                  >
                    Clear Invoice
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;

