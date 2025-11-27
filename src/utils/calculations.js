/**
 * Calculate discount based on quantity
 * Rule 1: If quantity > 5 → apply 10% discount
 */
export const calculateDiscount = (price, quantity) => {
  if (quantity > 5) {
    return (price * quantity * 0.1).toFixed(2);
  }
  return '0.00';
};

/**
 * Calculate extra charges based on category
 * Rule 3: If category = "smartphones" → add 199 warranty charge
 */
export const calculateExtraCharge = (category) => {
  if (category === 'smartphones') {
    return '199.00';
  }
  return '0.00';
};

/**
 * Calculate subtotal for an item
 * Subtotal Formula: (price * quantity) - discount + extraCharge
 */
export const calculateSubtotal = (price, quantity, discount, extraCharge) => {
  const total = (price * quantity) - parseFloat(discount) + parseFloat(extraCharge);
  return total.toFixed(2);
};

/**
 * Check if item is low value
 * Rule 2: If price < 200 → show "Low Value Item" tag
 */
export const isLowValueItem = (price) => {
  return price < 200;
};

/**
 * Calculate invoice totals
 */
export const calculateInvoiceTotals = (items) => {
  const totals = items.reduce(
    (acc, item) => {
      const discount = parseFloat(item.discount || 0);
      const extraCharge = parseFloat(item.extraCharge || 0);
      const subtotal = parseFloat(item.subtotal || 0);

      acc.totalItems += item.quantity;
      acc.totalDiscount += discount;
      acc.totalExtraCharges += extraCharge;
      acc.grandTotal += subtotal;

      return acc;
    },
    {
      totalItems: 0,
      totalDiscount: 0,
      totalExtraCharges: 0,
      grandTotal: 0,
    }
  );

  return {
    totalItems: totals.totalItems,
    totalDiscount: totals.totalDiscount.toFixed(2),
    totalExtraCharges: totals.totalExtraCharges.toFixed(2),
    grandTotal: totals.grandTotal.toFixed(2),
  };
};

