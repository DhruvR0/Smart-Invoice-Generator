import React from 'react';
import {
  calculateDiscount,
  calculateExtraCharge,
  calculateSubtotal,
  isLowValueItem,
} from '../utils/calculations';

const InvoiceTable = ({ items, onUpdateItem, onDeleteItem }) => {
  const handleQuantityChange = (index, newQuantity) => {
    const item = items[index];
    const maxStock = item.stock ?? Number.MAX_SAFE_INTEGER;
    const parsedQuantity = parseInt(newQuantity, 10);
    const safeValue = Number.isNaN(parsedQuantity) ? 1 : parsedQuantity;
    const quantity = Math.min(maxStock, Math.max(1, safeValue));
    const discount = calculateDiscount(item.price, quantity);
    const extraCharge = calculateExtraCharge(item.category);
    const subtotal = calculateSubtotal(item.price, quantity, discount, extraCharge);

    onUpdateItem(index, {
      ...item,
      quantity,
      discount,
      extraCharge,
      subtotal,
    });
  };

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-slate-200">
        <thead className="bg-slate-50">
          <tr>
            {['Product', 'Quantity', 'Price', 'Discount', 'Extra Charge', 'Subtotal', ''].map(
              (heading) => (
                <th
                  key={heading || 'actions'}
                  className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500"
                >
                  {heading}
                </th>
              ),
            )}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 bg-white">
          {items.length === 0 ? (
            <tr>
              <td colSpan="7" className="px-6 py-12">
                <div className="flex flex-col items-center gap-3 text-slate-400">
                  <div className="h-12 w-12 rounded-full bg-slate-100 flex items-center justify-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-6 w-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2 9m12-9l2 9m-6-9v9"
                      />
                    </svg>
                  </div>
                  <p className="text-base font-semibold">No items yet</p>
                  <p className="text-sm text-center">
                    Use the product search above to add your first line item. Smart rules run immediately.
                  </p>
                </div>
              </td>
            </tr>
          ) : (
            items.map((item, index) => (
              <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                <td className="px-4 py-4">
                  <div className="flex items-center gap-3">
                    {item.thumbnail && (
                      <img
                        src={item.thumbnail}
                        alt={item.name}
                        className="h-12 w-12 rounded-xl object-cover border border-slate-100"
                      />
                    )}
                    <div>
                      <p className="font-semibold text-slate-900">{item.name}</p>
                      <p className="text-xs uppercase tracking-wide text-slate-400">
                        {item.category}
                      </p>
                      {isLowValueItem(item.price) && (
                        <span className="table-pill table-pill--warning mt-1">Low value item</span>
                      )}
                    </div>
                  </div>
                </td>
                <td className="px-4 py-4">
                  <div className="flex flex-col gap-1">
                    <input
                      type="number"
                      min="1"
                      max={item.stock ?? undefined}
                      value={item.quantity}
                      onChange={(e) => handleQuantityChange(index, e.target.value)}
                      className="w-24 rounded-xl border border-primary-300 bg-primary-50 px-3 py-2 text-sm font-semibold text-primary-900 focus:border-primary-500 focus:ring-2 focus:ring-primary-200"
                    />
                    {typeof item.stock === 'number' && (
                      <div className="text-[11px] uppercase tracking-wide">
                        <span className="text-slate-400">
                          In stock:{' '}
                          <span className="font-semibold text-slate-600">{item.stock}</span>
                        </span>
                        {item.quantity >= item.stock && (
                          <span className="ml-2 font-semibold text-rose-500">Limited stock</span>
                        )}
                      </div>
                    )}
                  </div>
                </td>
                <td className="px-4 py-4 font-semibold text-slate-700">${item.price.toFixed(2)}</td>
                <td className="px-4 py-4">
                  {parseFloat(item.discount) > 0 ? (
                    <span className="table-pill table-pill--discount">
                      -${parseFloat(item.discount).toFixed(2)}
                    </span>
                  ) : (
                    <span className="text-xs text-slate-400">$0.00</span>
                  )}
                </td>
                <td className="px-4 py-4">
                  {parseFloat(item.extraCharge) > 0 ? (
                    <span className="table-pill table-pill--charge">
                      +${parseFloat(item.extraCharge).toFixed(2)}
                    </span>
                  ) : (
                    <span className="text-xs text-slate-400">$0.00</span>
                  )}
                </td>
                <td className="px-4 py-4">
                  <span className="text-lg font-bold text-slate-900">
                    ${parseFloat(item.subtotal).toFixed(2)}
                  </span>
                </td>
                <td className="px-4 py-4 text-right">
                  <button onClick={() => onDeleteItem(index)} className="btn-danger">
                    Remove
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default InvoiceTable;

