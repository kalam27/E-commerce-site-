import React, { useState } from 'react';
import { CheckCircle2, Smartphone } from 'lucide-react';
import { formatCurrency } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { Order, PaymentMethod } from '../types/store';
import { ResilientImage } from '../components/ResilientImage';

const UPI_APPS = ['Google Pay', 'PhonePe', 'Paytm', 'BHIM UPI'] as const;

export function CheckoutView() {
  const {
    cart,
    cartSubtotal,
    shippingFee,
    estimatedTax,
    cartTotal,
    getProductById,
    placeOrder,
    user,
    navigate,
    showToast,
  } = useStore();

  const [fullName, setFullName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('UPI');
  const [upiApp, setUpiApp] = useState<string>('Google Pay');
  const [upiId, setUpiId] = useState('');
  const [upiVerified, setUpiVerified] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  const handleVerifyUpi = () => {
    const trimmed = upiId.trim();
    if (!trimmed || !trimmed.includes('@')) {
      setErrors((prev) => ({
        ...prev,
        upiId: 'Enter a valid UPI ID (e.g. name@okaxis or 9876543210@ybl)',
      }));
      setUpiVerified(false);
      return;
    }
    setErrors((prev) => {
      const next = { ...prev };
      delete next.upiId;
      return next;
    });
    setUpiVerified(true);
    showToast(`UPI ID ${trimmed} verified for ${upiApp}`);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!fullName.trim()) nextErrors.fullName = 'Full name is required';
    if (!email.trim() || !email.includes('@')) nextErrors.email = 'Valid email is required';
    if (!phone.trim()) nextErrors.phone = 'Phone number is required';
    if (!address.trim()) nextErrors.address = 'Street address is required';
    if (!city.trim()) nextErrors.city = 'City is required';
    if (!postalCode.trim()) nextErrors.postalCode = 'PIN / Postal code is required';

    if (paymentMethod === 'UPI' && (!upiId.trim() || !upiId.includes('@'))) {
      nextErrors.upiId = 'Enter a valid UPI ID (e.g. yourname@okaxis)';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const order = placeOrder(
      {
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        address: address.trim(),
        city: city.trim(),
        postalCode: postalCode.trim(),
      },
      paymentMethod,
      paymentMethod === 'UPI' ? { upiId: upiId.trim(), upiApp } : undefined
    );
    setConfirmedOrder(order);
  };

  if (confirmedOrder) {
    return (
      <div className="max-w-[780px] mx-auto px-5 py-12">
        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-8 shadow-[0_8px_24px_rgba(15,23,42,0.08)]">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-full bg-[#ECFDF5] text-[#10B981] flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <div>
              <p className="text-[0.82rem] font-bold uppercase tracking-[0.04em] text-[#10B981]">
                Order Confirmed
              </p>
              <h1 className="text-[1.6rem] font-extrabold text-[#070B12]">
                Order #{confirmedOrder.id} Confirmed — Preparing Shipment
              </h1>
            </div>
          </div>

          <p className="text-[#475569] mb-6">
            A confirmation receipt has been recorded for{' '}
            <strong className="text-[#070B12]">{confirmedOrder.shipping.email}</strong>.
            Payment method:{' '}
            <strong className="text-[#070B12]">
              {confirmedOrder.paymentMethod}
              {confirmedOrder.upiApp ? ` (${confirmedOrder.upiApp} · ${confirmedOrder.upiId})` : ''}
            </strong>
            .
          </p>

          <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-5 mb-6">
            <h2 className="text-[1rem] font-bold text-[#070B12] mb-3">
              Receipt Summary
            </h2>
            <div className="flex flex-col gap-3 pb-4 border-b border-[#E2E8F0]">
              {confirmedOrder.items.map((item) => (
                <div key={item.productId} className="flex justify-between text-[0.92rem]">
                  <span className="text-[#475569]">
                    {item.name} × {item.quantity}
                  </span>
                  <span className="font-semibold text-[#070B12] tabular-nums">
                    {formatCurrency(item.unitPrice * item.quantity)}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex justify-between pt-3 font-extrabold text-[1.1rem] text-[#070B12]">
              <span>Total Paid / Due</span>
              <span className="tabular-nums">{formatCurrency(confirmedOrder.total)}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => navigate({ page: 'orders' })}
              className="py-3 px-6 rounded-lg font-semibold bg-[#0066FF] hover:bg-[#1D4ED8] text-white cursor-pointer"
            >
              Track Your Order
            </button>
            <button
              type="button"
              onClick={() => navigate({ page: 'products' })}
              className="py-3 px-6 rounded-lg font-semibold bg-white text-[#070B12] border border-[#E2E8F0] hover:border-[#0066FF] hover:text-[#0066FF] cursor-pointer"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="max-w-[1240px] mx-auto px-5 py-12">
        <div className="text-center py-14 px-6 bg-white border border-[#E2E8F0] rounded-2xl">
          <h1 className="text-[1.5rem] font-bold mb-2 text-[#070B12]">
            Your cart is empty
          </h1>
          <p className="text-[#475569] mb-5">
            Add products to your cart before proceeding to checkout.
          </p>
          <button
            type="button"
            onClick={() => navigate({ page: 'products' })}
            className="py-3 px-6 rounded-lg font-semibold bg-[linear-gradient(135deg,#0284C7_0%,#0055FF_100%)] hover:brightness-110 text-white cursor-pointer"
          >
            Browse Products
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1240px] mx-auto px-5">
      <div className="pt-7 pb-[18px]">
        <h1 className="text-[1.75rem] font-extrabold text-[#070B12]">
          Secure Checkout
        </h1>
      </div>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-7 items-start pb-14"
      >
        {/* Shipping & Payment Form */}
        <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 shadow-[0_1px_3px_rgba(15,23,42,0.06)]">
          <h2 className="text-[1.15rem] font-bold text-[#070B12] mb-4">
            Shipping &amp; Delivery Details
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-4">
            <div>
              <label htmlFor="chkName" className="block text-[0.88rem] font-semibold mb-1.5 text-[#070B12]">
                Full Name
              </label>
              <input
                id="chkName"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Arjun Mehta"
                className="w-full py-2.5 px-3.5 border border-[#E2E8F0] rounded-lg text-[0.94rem] focus:outline-none focus:border-[#0066FF]"
              />
              {errors.fullName && (
                <div className="text-[#EF4444] text-[0.82rem] mt-1">{errors.fullName}</div>
              )}
            </div>

            <div>
              <label htmlFor="chkEmail" className="block text-[0.88rem] font-semibold mb-1.5 text-[#070B12]">
                Email Address
              </label>
              <input
                id="chkEmail"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="arjun@example.in"
                className="w-full py-2.5 px-3.5 border border-[#E2E8F0] rounded-lg text-[0.94rem] focus:outline-none focus:border-[#0066FF]"
              />
              {errors.email && (
                <div className="text-[#EF4444] text-[0.82rem] mt-1">{errors.email}</div>
              )}
            </div>
          </div>

          <div className="mb-4">
            <label htmlFor="chkPhone" className="block text-[0.88rem] font-semibold mb-1.5 text-[#070B12]">
              Mobile Number
            </label>
            <input
              id="chkPhone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98765 43210"
              className="w-full py-2.5 px-3.5 border border-[#E2E8F0] rounded-lg text-[0.94rem] focus:outline-none focus:border-[#0066FF]"
            />
            {errors.phone && (
              <div className="text-[#EF4444] text-[0.82rem] mt-1">{errors.phone}</div>
            )}
          </div>

          <div className="mb-4">
            <label htmlFor="chkAddress" className="block text-[0.88rem] font-semibold mb-1.5 text-[#070B12]">
              Street Address
            </label>
            <input
              id="chkAddress"
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="100 Feet Road, Indiranagar"
              className="w-full py-2.5 px-3.5 border border-[#E2E8F0] rounded-lg text-[0.94rem] focus:outline-none focus:border-[#0066FF]"
            />
            {errors.address && (
              <div className="text-[#EF4444] text-[0.82rem] mt-1">{errors.address}</div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-7">
            <div>
              <label htmlFor="chkCity" className="block text-[0.88rem] font-semibold mb-1.5 text-[#070B12]">
                City &amp; State
              </label>
              <input
                id="chkCity"
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Bengaluru, Karnataka"
                className="w-full py-2.5 px-3.5 border border-[#E2E8F0] rounded-lg text-[0.94rem] focus:outline-none focus:border-[#0066FF]"
              />
              {errors.city && (
                <div className="text-[#EF4444] text-[0.82rem] mt-1">{errors.city}</div>
              )}
            </div>

            <div>
              <label htmlFor="chkZip" className="block text-[0.88rem] font-semibold mb-1.5 text-[#070B12]">
                PIN Code
              </label>
              <input
                id="chkZip"
                type="text"
                value={postalCode}
                onChange={(e) => setPostalCode(e.target.value)}
                placeholder="560038"
                className="w-full py-2.5 px-3.5 border border-[#E2E8F0] rounded-lg text-[0.94rem] focus:outline-none focus:border-[#0066FF]"
              />
              {errors.postalCode && (
                <div className="text-[#EF4444] text-[0.82rem] mt-1">{errors.postalCode}</div>
              )}
            </div>
          </div>

          <h2 className="text-[1.15rem] font-bold text-[#070B12] mb-3.5">
            Payment Method
          </h2>
          <div className="flex flex-col gap-2.5">
            {(
              [
                { value: 'UPI', label: 'UPI (Google Pay, PhonePe, Paytm, BHIM)' },
                { value: 'Cash on Delivery', label: 'Cash on Delivery (Pay at Doorstep)' },
                { value: 'Credit / Debit Card', label: 'Credit / Debit Card (RuPay, Visa, Mastercard)' },
                { value: 'Express Digital Pay', label: 'Net Banking / Express Pay' },
              ] as { value: PaymentMethod; label: string }[]
            ).map((option) => (
              <div key={option.value}>
                <label
                  className={`flex items-center gap-2.5 py-3 px-3.5 border rounded-lg cursor-pointer font-semibold text-[0.94rem] transition-colors ${
                    paymentMethod === option.value
                      ? 'border-[#0066FF] bg-[#EFF6FF] text-[#070B12]'
                      : 'border-[#E2E8F0] hover:border-[#CBD5E1]'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentMethod === option.value}
                    onChange={() => setPaymentMethod(option.value)}
                    className="accent-[#0066FF]"
                  />
                  <span>{option.label}</span>
                </label>

                {/* Interactive UPI Payment Panel */}
                {option.value === 'UPI' && paymentMethod === 'UPI' && (
                  <div className="mt-2.5 p-4 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl">
                    <div className="flex items-center gap-2 text-[0.88rem] font-bold text-[#070B12] mb-3">
                      <Smartphone className="w-4 h-4 text-[#0066FF]" />
                      <span>Select UPI App &amp; Verify UPI ID</span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3.5">
                      {UPI_APPS.map((app) => (
                        <button
                          key={app}
                          type="button"
                          onClick={() => setUpiApp(app)}
                          className={`py-2 px-3 rounded-lg text-[0.84rem] font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                            upiApp === app
                              ? 'bg-[#0066FF] text-white border-[#0066FF]'
                              : 'bg-white text-[#070B12] border-[#E2E8F0] hover:border-[#0066FF]'
                          }`}
                        >
                          {app}
                        </button>
                      ))}
                    </div>

                    <div className="flex flex-col sm:flex-row gap-2.5 items-stretch sm:items-center">
                      <input
                        type="text"
                        value={upiId}
                        onChange={(e) => {
                          setUpiId(e.target.value);
                          setUpiVerified(false);
                        }}
                        placeholder="Enter UPI ID (e.g. arjun@okaxis)"
                        aria-label="UPI ID"
                        className="flex-1 py-2.5 px-3.5 bg-white border border-[#E2E8F0] rounded-lg text-[0.92rem] focus:outline-none focus:border-[#0066FF]"
                      />
                      <button
                        type="button"
                        onClick={handleVerifyUpi}
                        className="py-2.5 px-4 rounded-lg text-[0.86rem] font-semibold bg-[#070B12] hover:bg-[#111827] text-white cursor-pointer whitespace-nowrap"
                      >
                        Verify UPI ID
                      </button>
                    </div>

                    {errors.upiId && (
                      <div className="text-[#EF4444] text-[0.82rem] mt-1.5">
                        {errors.upiId}
                      </div>
                    )}

                    {upiVerified && (
                      <div className="text-[#065F46] bg-[#ECFDF5] border border-[#A7F3D0] rounded-lg py-2 px-3 text-[0.82rem] font-semibold mt-2.5">
                        Verified {upiApp} handle: {upiId}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Order Review Summary */}
        <aside className="bg-white border border-[#E2E8F0] rounded-xl p-6 shadow-[0_1px_3px_rgba(15,23,42,0.06)]">
          <h2 className="text-[1.15rem] font-bold text-[#070B12] mb-4">
            Order Summary
          </h2>

          <div className="flex flex-col gap-3 pb-4 mb-3 border-b border-[#E2E8F0]">
            {cart.map((item) => {
              const product = getProductById(item.productId);
              if (!product) return null;
              return (
                <div key={item.productId} className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] p-1 shrink-0 flex items-center justify-center">
                    <ResilientImage
                      src={product.imageUrl}
                      alt={product.name}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[0.88rem] font-semibold text-[#070B12] truncate">
                      {product.name}
                    </div>
                    <div className="text-[0.8rem] text-[#64748B] tabular-nums">
                      Qty {item.quantity} × {formatCurrency(product.price)}
                    </div>
                  </div>
                  <div className="text-[0.9rem] font-bold text-[#070B12] tabular-nums">
                    {formatCurrency(product.price * item.quantity)}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex justify-between py-2 text-[0.94rem] text-[#475569]">
            <span>Subtotal</span>
            <span className="font-semibold text-[#070B12] tabular-nums">
              {formatCurrency(cartSubtotal)}
            </span>
          </div>
          <div className="flex justify-between py-2 text-[0.94rem] text-[#475569]">
            <span>Express Shipping</span>
            <span className="font-semibold text-[#070B12] tabular-nums">
              {shippingFee === 0 ? 'FREE' : formatCurrency(shippingFee)}
            </span>
          </div>
          <div className="flex justify-between py-2 text-[0.94rem] text-[#475569]">
            <span>GST (18%)</span>
            <span className="font-semibold text-[#070B12] tabular-nums">
              {formatCurrency(estimatedTax)}
            </span>
          </div>

          <div className="flex justify-between border-t-2 border-[#E2E8F0] mt-2.5 pt-3.5 text-[1.2rem] font-extrabold text-[#070B12]">
            <span>Total</span>
            <span className="tabular-nums">{formatCurrency(cartTotal)}</span>
          </div>

          <button
            type="submit"
            className="w-full mt-5 py-3.5 px-5 rounded-lg font-semibold text-[1rem] bg-[linear-gradient(135deg,#0284C7_0%,#0055FF_100%)] hover:brightness-110 text-white transition-all cursor-pointer shadow-[0_4px_14px_rgba(0,102,255,0.25)]"
          >
            {paymentMethod === 'UPI'
              ? `Pay ${formatCurrency(cartTotal)} via UPI`
              : `Place Order (${formatCurrency(cartTotal)})`}
          </button>
        </aside>
      </form>
    </div>
  );
}
