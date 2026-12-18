import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useData } from '../context/DataContext';
import { useToast } from '../context/ToastContext';
import { Order, OrderStatus } from '../types';
import { DataTable, Column } from '../components/common/DataTable';
import { Modal } from '../components/common/Modal';
import { hasFeature } from '../config/plans';
import { ShoppingBag, Eye, Plus, Trash2, Sparkles } from '../components/icons';

type OrderLineItem = {
  description: string;
  quantity: number;
  price: number;
  source: 'manual' | 'product' | 'service';
  sourceId?: string;
};

const formatOrderDate = (value?: string, withTime = false) => {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString(undefined, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    ...(withTime ? { hour: '2-digit', minute: '2-digit' } : {}),
  });
};

export const OrdersPage: React.FC = () => {
  const { orders, products, services, addOrder, updateResource, refreshResource, plan, hostingPlan } = useData();
  const { addToast } = useToast();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  // Create Form State
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [status, setStatus] = useState<OrderStatus>('completed');
  const [lineItems, setLineItems] = useState<OrderLineItem[]>([
    { description: '', quantity: 1, price: 0, source: 'manual' },
  ]);

  const subtotal = lineItems.reduce((sum, item) => sum + item.quantity * item.price, 0);
  const itemCount = lineItems.reduce((sum, item) => sum + item.quantity, 0);

  const addLineItem = () => {
    setLineItems([...lineItems, { description: '', quantity: 1, price: 0, source: 'manual' }]);
  };

  const removeLineItem = (idx: number) => {
    if (lineItems.length <= 1) return;
    setLineItems(lineItems.filter((_, i) => i !== idx));
  };

  const updateLineItem = (idx: number, field: 'description' | 'quantity' | 'price', value: string | number) => {
    const updated = [...lineItems];
    (updated[idx] as any)[field] = value;
    setLineItems(updated);
  };

  const pickCatalogItem = (idx: number, itemId: string) => {
    if (!itemId) return;
    const product = products.find((p) => p.id === itemId);
    if (product) {
      const updated = [...lineItems];
      updated[idx] = { description: product.name, quantity: 1, price: product.price, source: 'product', sourceId: product.id };
      setLineItems(updated);
      return;
    }
    const svc = services.find((s) => s.id === itemId);
    if (svc) {
      const updated = [...lineItems];
      updated[idx] = { description: svc.name, quantity: 1, price: svc.price, source: 'service', sourceId: svc.id };
      setLineItems(updated);
    }
  };

  const resetForm = () => {
    setCustomerName('');
    setCustomerEmail('');
    setStatus('completed');
    setLineItems([{ description: '', quantity: 1, price: 0, source: 'manual' }]);
  };

  const handleCreateOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const validItems = lineItems.filter((item) => item.description.trim() && item.quantity > 0);
    if (validItems.length === 0) {
      addToast({ title: 'Validation Error', message: 'Add at least one item with a name and quantity.', type: 'error' });
      return;
    }
    addOrder({
      customerName,
      customerEmail,
      totalAmount: subtotal,
      status,
      itemsCount: validItems.reduce((a, b) => a + b.quantity, 0),
      items: validItems.map((item) => ({
        name: item.description,
        quantity: item.quantity,
        price: item.price,
      })),
    });
    addToast({ title: 'Order Created', message: `Order for ${customerName} (R${subtotal.toFixed(2)}) has been registered.`, type: 'success' });
    setIsModalOpen(false);
    resetForm();
  };

  const handleStatusChange = async (order: Order, newStatus: OrderStatus) => {
    const success = await updateResource('orders', order.id, { status: newStatus } as Partial<Order>);
    if (success) {
      addToast({ title: 'Status Updated', message: `Order ${order.orderNumber} is now ${newStatus}.`, type: 'success' });
      setSelectedOrder(null);
    } else {
      addToast({ title: 'Update Failed', message: 'Could not update order status.', type: 'error' });
    }
  };

  const nextStatuses = (s: OrderStatus): { label: string; status: OrderStatus; color: string }[] => {
    const all: { label: string; status: OrderStatus; color: string }[] = [
      { label: 'Pending', status: 'pending', color: 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200 dark:bg-white/5 dark:text-slate-300 dark:border-white/10 dark:hover:bg-white/10' },
      { label: 'Payment received', status: 'paid', color: 'bg-brand-50 text-brand-700 border-brand-200 hover:bg-brand-100 dark:bg-brand-500/10 dark:text-brand-300 dark:border-brand-500/30 dark:hover:bg-brand-500/20' },
      { label: 'Processing', status: 'processing', color: 'bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100 dark:bg-amber-500/10 dark:text-amber-300 dark:border-amber-500/30 dark:hover:bg-amber-500/20' },
      { label: 'Ready for collection', status: 'ready', color: 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100 dark:bg-emerald-500/10 dark:text-emerald-300 dark:border-emerald-500/30 dark:hover:bg-emerald-500/20' },
      { label: 'Out for delivery', status: 'out_for_delivery', color: 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100 dark:bg-emerald-500/10 dark:text-emerald-300 dark:border-emerald-500/30 dark:hover:bg-emerald-500/20' },
      { label: 'Delivered', status: 'delivered', color: 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100 dark:bg-emerald-500/10 dark:text-emerald-300 dark:border-emerald-500/30 dark:hover:bg-emerald-500/20' },
      { label: 'Completed', status: 'completed', color: 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100 dark:bg-emerald-500/10 dark:text-emerald-300 dark:border-emerald-500/30 dark:hover:bg-emerald-500/20' },
      { label: 'Cancelled', status: 'cancelled', color: 'bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100 dark:bg-rose-500/10 dark:text-rose-300 dark:border-rose-500/30 dark:hover:bg-rose-500/20' },
      { label: 'Refunded', status: 'refunded', color: 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200 dark:bg-white/5 dark:text-slate-300 dark:border-white/10 dark:hover:bg-white/10' },
    ];
    return all.filter((a) => a.status !== s);
  };

  const getStatusBadge = (s: OrderStatus) => {
    switch (s) {
      case 'paid': return <span className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-brand-50 dark:bg-brand-950/60 text-brand-600 dark:text-brand-400 border border-brand-200 dark:border-brand-800">Paid</span>;
      case 'processing': return <span className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-800">Processing</span>;
      case 'ready': return <span className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">Ready</span>;
      case 'out_for_delivery': return <span className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">Out for delivery</span>;
      case 'delivered': return <span className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">Delivered</span>;
      case 'completed': return <span className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">Completed</span>;
      case 'pending': return <span className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700">Pending</span>;
      case 'cancelled': return <span className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-800">Cancelled</span>;
      case 'refunded': return <span className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">Refunded</span>;
      default: return <span className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">{s}</span>;
    }
  };

  const columns: Column<Order>[] = [
    {
      header: 'Order #',
      accessorKey: 'orderNumber',
      cell: (row) => <span className="font-bold text-slate-900 dark:text-slate-100">{row.orderNumber}</span>,
    },
    {
      header: 'Customer',
      accessorKey: 'customerName',
      cell: (row) => (
        <div>
          <span className="font-semibold block text-slate-800 dark:text-slate-200">{row.customerName}</span>
          <span className="text-[11px] text-slate-400">{row.customerEmail || '—'}</span>
        </div>
      ),
    },
    {
      header: 'Status',
      cell: (row) => getStatusBadge(row.status),
    },
    {
      header: 'Total',
      cell: (row) => <span className="font-extrabold text-slate-900 dark:text-slate-100">R{row.totalAmount.toLocaleString()}</span>,
    },
    {
      header: 'Items',
      cell: (row) => <span className="text-slate-500">{row.itemsCount} {row.itemsCount === 1 ? 'item' : 'items'}</span>,
    },
    {
      header: 'Date',
      cell: (row) => <span className="whitespace-nowrap text-slate-500 dark:text-slate-400">{formatOrderDate(row.createdAt)}</span>,
    },
    {
      header: '',
      cell: (row) => (
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={(e) => { e.stopPropagation(); setSelectedOrder(row); }}
          className="p-1.5 rounded-lg text-slate-400 hover:text-brand-600 hover:bg-brand-50 dark:hover:bg-brand-950/50 transition-colors cursor-pointer max-md:inline-flex max-md:h-10 max-md:w-10 max-md:items-center max-md:justify-center max-md:shrink-0 max-md:rounded-xl max-md:bg-brand-50 max-md:text-brand-700 dark:max-md:bg-brand-950/60 dark:max-md:text-brand-300"
          title="View order details"
        >
          <Eye className="w-4 h-4 max-md:h-5 max-md:w-5" />
        </motion.button>
      ),
    },
  ];

  const statusFlow: Record<OrderStatus, OrderStatus[]> = {
    pending: ['paid', 'processing', 'cancelled'],
    paid: ['processing', 'cancelled'],
    processing: ['ready', 'cancelled'],
    ready: ['out_for_delivery', 'delivered', 'cancelled'],
    out_for_delivery: ['delivered', 'cancelled'],
    delivered: ['refunded'],
    completed: ['refunded'],
    cancelled: [],
    refunded: [],
  };

  const shippingStatuses: OrderStatus[] = ['processing', 'ready', 'out_for_delivery', 'delivered'];
  const canUseShipping = hasFeature('order_shipping', plan, hostingPlan);
  const selectedStatuses = selectedOrder
    ? (statusFlow[selectedOrder.status] ?? []).filter(
        (next) => canUseShipping || !shippingStatuses.includes(next)
      )
    : [];

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div>
        <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">Orders Management</h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">Monitor order processing, update statuses, and manage fulfillment.</p>
      </div>

      <DataTable
        columns={columns}
        data={orders}
        searchKey="customerName"
        searchPlaceholder="Search orders by customer..."
        emptyTitle="No orders yet"
        emptyDescription="When customers place orders, they will appear here."
        emptyIcon={ShoppingBag}
        onAddClick={() => setIsModalOpen(true)}
        addButtonLabel="Create Order"
        exportFilename="orders_export"
        exportTable="orders"
      />

      {/* Create Order Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create New Order" subtitle="Manually register a sales order">
        <form onSubmit={handleCreateOrder} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Customer Name</label>
            <input type="text" required value={customerName} onChange={(e) => setCustomerName(e.target.value)} placeholder="e.g. Sipho Dlamini" className="w-full px-3.5 py-2 rounded-xl glass-subtle text-xs sm:text-sm text-slate-900 dark:text-slate-100" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Customer Email</label>
            <input type="email" value={customerEmail} onChange={(e) => setCustomerEmail(e.target.value)} placeholder="e.g. sipho@example.com" className="w-full px-3.5 py-2 rounded-xl glass-subtle text-xs sm:text-sm text-slate-900 dark:text-slate-100" />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">Items</label>
              <button type="button" onClick={addLineItem} className="inline-flex items-center gap-1 text-xs font-bold text-brand-600 dark:text-brand-400 hover:underline cursor-pointer">
                <Plus className="w-3.5 h-3.5" /> Add item
              </button>
            </div>
            <div className="space-y-3">
              {lineItems.map((item, idx) => (
                <div key={idx} className="p-3 rounded-xl glass-subtle space-y-2">
                  <div className="flex items-center gap-2">
                    <select
                      value={item.sourceId || ''}
                      onChange={(e) => pickCatalogItem(idx, e.target.value)}
                      className="flex-1 px-3 py-2 rounded-xl glass-subtle text-xs text-slate-900 dark:text-slate-100"
                    >
                      <option value="">Select product or service…</option>
                      {products.length > 0 && (
                        <optgroup label="Products">
                          {products.map((p) => (
                            <option key={p.id} value={p.id}>{p.name} — R{p.price}</option>
                          ))}
                        </optgroup>
                      )}
                      {services.length > 0 && (
                        <optgroup label="Services">
                          {services.map((s) => (
                            <option key={s.id} value={s.id}>{s.name} — R{s.price}</option>
                          ))}
                        </optgroup>
                      )}
                    </select>
                    <button
                      type="button"
                      onClick={() => removeLineItem(idx)}
                      className="p-2 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors cursor-pointer max-md:inline-flex max-md:h-10 max-md:w-10 max-md:items-center max-md:justify-center max-md:shrink-0 max-md:rounded-xl max-md:bg-rose-50 max-md:text-rose-700 dark:max-md:bg-rose-950/60 dark:max-md:text-rose-300"
                      title="Remove item"
                    >
                      <Trash2 className="w-4 h-4 max-md:h-5 max-md:w-5" />
                    </button>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="col-span-1">
                      <input
                        type="text"
                        value={item.description}
                        onChange={(e) => updateLineItem(idx, 'description', e.target.value)}
                        placeholder="Item name"
                        className="w-full px-3 py-2 rounded-xl glass-subtle text-xs text-slate-900 dark:text-slate-100"
                      />
                    </div>
                    <div>
                      <input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) => updateLineItem(idx, 'quantity', parseInt(e.target.value) || 0)}
                        placeholder="Qty"
                        className="w-full px-3 py-2 rounded-xl glass-subtle text-xs text-slate-900 dark:text-slate-100"
                      />
                    </div>
                    <div>
                      <input
                        type="number"
                        min="0"
                        step="0.01"
                        value={item.price}
                        onChange={(e) => updateLineItem(idx, 'price', parseFloat(e.target.value) || 0)}
                        placeholder="Price"
                        className="w-full px-3 py-2 rounded-xl glass-subtle text-xs text-slate-900 dark:text-slate-100"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="text-xs text-slate-500 dark:text-slate-400">{itemCount} {itemCount === 1 ? 'item' : 'items'}</span>
            <span className="font-extrabold text-slate-900 dark:text-slate-100">R{subtotal.toFixed(2)}</span>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Status</label>
            <select value={status} onChange={(e) => setStatus(e.target.value as OrderStatus)} className="w-full px-3.5 py-2 rounded-xl glass-subtle text-xs sm:text-sm text-slate-900 dark:text-slate-100">
              <option value="completed">Completed</option>
              <option value="processing">Processing</option>
              <option value="pending">Pending</option>
            </select>
          </div>
          <div className="pt-3 flex justify-end gap-2 border-t border-slate-200/50 dark:border-white/5">
            <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 rounded-xl text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 cursor-pointer">Cancel</button>
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit" className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-brand-700 hover:bg-brand-600 shadow-md shadow-brand-500/20 cursor-pointer">Save Order</motion.button>
          </div>
        </form>
      </Modal>

      {/* Order Detail Modal */}
      {selectedOrder && (
        <Modal isOpen={Boolean(selectedOrder)} onClose={() => setSelectedOrder(null)} title={`Order ${selectedOrder.orderNumber}`} subtitle={`Placed by ${selectedOrder.customerName}`} maxWidth="max-w-lg">
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-x-4 gap-y-4 rounded-2xl border border-slate-200/70 bg-slate-50/60 p-4 text-xs dark:border-white/10 dark:bg-white/[0.03]">
              <div className="min-w-0">
                <span className="block font-medium text-slate-500 dark:text-slate-400">Customer</span>
                <span className="mt-0.5 block truncate font-semibold text-slate-900 dark:text-slate-100">
                  {selectedOrder.customerName}
                </span>
                {selectedOrder.customerEmail && (
                  <span className="block truncate text-slate-500 dark:text-slate-400">{selectedOrder.customerEmail}</span>
                )}
              </div>
              <div className="text-right">
                <span className="block font-medium text-slate-500 dark:text-slate-400">Current Status</span>
                <span className="mt-1 inline-block">{getStatusBadge(selectedOrder.status)}</span>
              </div>
              <div>
                <span className="block font-medium text-slate-500 dark:text-slate-400">Order Date</span>
                <span className="mt-0.5 block font-semibold text-slate-900 dark:text-slate-100">
                  {formatOrderDate(selectedOrder.createdAt, true)}
                </span>
              </div>
              <div className="text-right">
                <span className="block font-medium text-slate-500 dark:text-slate-400">Total</span>
                <span className="mt-0.5 block text-lg font-extrabold text-slate-900 dark:text-slate-100">
                  R{selectedOrder.totalAmount.toLocaleString()}
                </span>
              </div>
            </div>

            {selectedOrder.items && selectedOrder.items.length > 0 && (
              <div className="rounded-2xl border border-slate-200/70 p-4 dark:border-white/10">
                <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Items
                </h4>
                <div className="space-y-2.5">
                  {selectedOrder.items.map((item, idx) => (
                    <div key={idx} className="flex items-start justify-between gap-4 text-xs">
                      <span className="min-w-0 text-slate-800 dark:text-slate-200">
                        {item.name} <span className="text-slate-400">×{item.quantity}</span>
                      </span>
                      <span className="shrink-0 font-semibold text-slate-900 dark:text-slate-100">
                        R{(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {selectedOrder.paymentMethod && (
              <div className="flex items-center justify-between rounded-2xl border border-slate-200/70 px-4 py-3 text-xs dark:border-white/10">
                <span className="font-medium text-slate-500 dark:text-slate-400">Payment Method</span>
                <span className="font-semibold uppercase text-slate-900 dark:text-slate-100">{selectedOrder.paymentMethod}</span>
              </div>
            )}

            {/* Status change */}
            <div className="pt-1">
              <h4 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Change Status
              </h4>
              <div className="space-y-3">
                {!canUseShipping && (
                  <div className="flex items-start gap-2 rounded-xl border border-brand-200 bg-brand-50 p-3 dark:border-brand-500/30 dark:bg-brand-500/10">
                    <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-brand-600 dark:text-brand-400" />
                    <div>
                      <p className="text-xs font-semibold text-brand-700 dark:text-brand-300">
                        Shipping status is a Professional feature
                      </p>
                      <a
                        href="/app/billing"
                        className="text-xs font-bold text-brand-600 hover:underline dark:text-brand-400"
                      >
                        Upgrade to Professional
                      </a>
                    </div>
                  </div>
                )}

                {selectedStatuses.length > 0 && (
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {selectedStatuses.map((ns) => {
                      const target = nextStatuses(selectedOrder.status).find((a) => a.status === ns);
                      const label = target?.label || ns;
                      return (
                        <button
                          key={ns}
                          onClick={() => handleStatusChange(selectedOrder, ns)}
                          className={`w-full rounded-xl border px-3 py-2.5 text-xs font-semibold transition-colors cursor-pointer ${target?.color || 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200 dark:bg-white/5 dark:text-slate-300 dark:border-white/10 dark:hover:bg-white/10'}`}
                        >
                          Mark as {label}
                        </button>
                      );
                    })}
                  </div>
                )}

                {canUseShipping && selectedStatuses.length === 0 && (
                  <span className="text-xs italic text-slate-400 dark:text-slate-500">
                    No further status changes available.
                  </span>
                )}
              </div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
