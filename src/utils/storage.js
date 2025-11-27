const STORAGE_KEY = 'smart_invoice_data';

export const saveInvoice = (invoiceData) => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    const invoices = saved ? JSON.parse(saved) : [];
    const newInvoice = {
      ...invoiceData,
      id: Date.now().toString(),
      savedAt: new Date().toISOString(),
    };
    invoices.push(newInvoice);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(invoices));
    return newInvoice;
  } catch (error) {
    console.error('Error saving invoice:', error);
    return null;
  }
};

export const loadInvoices = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch (error) {
    console.error('Error loading invoices:', error);
    return [];
  }
};

export const loadLastInvoice = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return null;
    const invoices = JSON.parse(saved);
    return invoices.length > 0 ? invoices[invoices.length - 1] : null;
  } catch (error) {
    console.error('Error loading last invoice:', error);
    return null;
  }
};

