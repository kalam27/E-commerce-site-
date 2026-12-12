import { useMemo, useState } from 'react';
import { PackageSearch, User } from 'lucide-react';
import { formatCurrency } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { OrderStatus } from '../types/store';
import { ResilientImage } from '../components/ResilientImage';

const STATUS_STYLES: Record<OrderStatus, string> = {
  Pending: 'bg-[#FEF3C7] text-[#92400E]',
  Processing: 'bg-[#DBEAFE] text-[#1E40AF]',
  Shipped: 'bg-[#E0E7FF] text-[#3730A3]',
  Delivered: 'bg-[#D1FAE5] text-[#065F46]',
  Cancelled: 'bg-[#FEE2E2] text-[#991B1B]',
};

export function OrdersView() {
  const { orders, user, logout, navigate } = useStore();
  const [orderLookup, setOrderLookup] = useState('');

  const filteredOrders = useMemo(() => {
    const q = orderLookup.trim().toLowerCase();
    if (!q) return orders;
    return orders.filter(
      (o) =>
        o.id.toLowerCase().includes(q) ||
        o.items.some((item) => item.name.toLowerCase().includes(q))
    );
  }, [orders, orderLookup]);

  return (
    <div className="max-w-[1240px] mx-auto px-5">
      <div className="pt-7 pb-2">
        <h1 className="text-[1.75rem] font-extrabold text-[#070B12]">
          Orders &amp; Tracking
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-7 py-6 pb-14 items-start">
        {/* Account & Order Lookup Sidebar */}
        <aside className="bg-white border border-[#E2E8F0] rounded-xl p-6 shadow-[0_1px_3px_rgba(15,23,42,0.06)]">
          <div className="flex items-center gap-3 pb-4 mb-4 border-b border-[#E2E8F0]">
            <div className="w-11 h-11 rounded-full bg-[#EFF6FF] text-[#0066FF] flex items-center justify-center shrink-0">
              <User className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="font-bold text-[#070B12] truncate">
                {user ? user.name : 'Guest Shopper'}
              </div>
              <div className="text-[0.82rem] text-[#64748B] truncate">
                {user ? user.email : 'Sign in to sync orders'}
              </div>
            </div>
          </div>

          <div className="mb-5">
            <label
              htmlFor="orderSearchInput"
              className="block text-[0.86rem] font-semibold text-[#070B12] mb-1.5"
            >
              Find Order by ID or Item
            </label>
            <div className="relative">
              <PackageSearch className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                id="orderSearchInput"
                type="search"
                value={orderLookup}
                onChange={(e) => setOrderLookup(e.target.value)}
                placeholder="e.g. NM-10452"
                className="w-full py-2 pl-9 pr-3 border border-[#E2E8F0] rounded-lg text-[0.9rem] focus:outline-none focus:border-[#0066FF]"
              />
            </div>
          </div>

          {user ? (
            <button
              type="button"
              onClick={logout}
              className="w-full py-2.5 px-4 rounded-lg font-semibold text-[0.88rem] bg-white text-[#EF4444] border border-[#FECACA] hover:bg-[#FEF2F2] cursor-pointer"
            >
              Sign Out
            </button>
          ) : (
            <button
              type="button"
              onClick={() => navigate({ page: 'login' })}
              className="w-full py-2.5 px-4 rounded-lg font-semibold text-[0.88rem] bg-[#0066FF] hover:bg-[#1D4ED8] text-white cursor-pointer"
            >
              Sign In to Account
            </button>
          )}
        </aside>

        {/* Orders List */}
        <div>
          {filteredOrders.length === 0 ? (
            <div className="text-center py-12 px-6 bg-white border border-[#E2E8F0] rounded-2xl">
              <h2 className="text-[1.25rem] font-bold text-[#070B12] mb-2">
                No orders match "{orderLookup}"
              </h2>
              <p className="text-[#475569] mb-4">
                Check your order reference number or clear the search input.
              </p>
              <button
                type="button"
                onClick={() => setOrderLookup('')}
                className="py-2.5 px-5 rounded-lg font-semibold bg-[#0066FF] text-white cursor-pointer"
              >
                Show All Orders
              </button>
            </div>
          ) : (
            filteredOrders.map((order) => (
              <article
                key={order.id}
                className="bg-white border border-[#E2E8F0] rounded-xl p-5 mb-[18px] shadow-[0_1px_3px_rgba(15,23,42,0.06)]"
              >
                <div className="flex justify-between items-center flex-wrap gap-3 pb-3.5 border-b border-[#E2E8F0] mb-3.5">
                  <div>
                    <span className="font-mono-num font-bold text-[1.02rem] text-[#070B12]">
                      Order #{order.id}
                    </span>
                    <div className="text-[0.84rem] text-[#64748B] mt-0.5">
                      Placed on{' '}
                      {new Date(order.createdAt).toLocaleDateString('en-IN', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}{' '}
                      · {order.paymentMethod}
                      {order.upiApp && order.upiId ? ` (${order.upiApp}: ${order.upiId})` : ''}
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span
                      className={`inline-block py-1 px-3 rounded-full text-[0.78rem] font-bold ${
                        STATUS_STYLES[order.status]
                      }`}
                    >
                      {order.status}
                    </span>
                    <span className="font-extrabold text-[1.05rem] text-[#070B12] tabular-nums">
                      {formatCurrency(order.total)}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  {order.items.map((item) => (
                    <div
                      key={`${order.id}-${item.productId}`}
                      className="flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-12 h-12 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] p-1 shrink-0 flex items-center justify-center">
                          <ResilientImage
                            src={item.imageUrl}
                            alt={item.name}
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <div className="min-w-0">
                          <button
                            type="button"
                            onClick={() => navigate({ page: 'product', slug: item.slug })}
                            className="text-left font-semibold text-[0.94rem] text-[#070B12] hover:text-[#0066FF] truncate block cursor-pointer"
                          >
                            {item.name}
                          </button>
                          <span className="text-[0.82rem] text-[#64748B] tabular-nums">
                            Qty {item.quantity} × {formatCurrency(item.unitPrice)}
                          </span>
                        </div>
                      </div>
                      <span className="font-bold text-[0.92rem] text-[#070B12] tabular-nums shrink-0">
                        {formatCurrency(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>
              </article>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
