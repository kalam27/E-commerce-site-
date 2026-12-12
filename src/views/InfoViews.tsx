import React, { useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone, RotateCcw, ShieldCheck, Truck } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function AboutView() {
  const { navigate } = useStore();

  return (
    <div className="max-w-[1240px] mx-auto px-5 py-10 pb-16">
      <div className="bg-white border border-[#E2E8F0] rounded-2xl p-8 md:p-10 shadow-[0_1px_3px_rgba(15,23,42,0.06)] mb-8">
        <span className="text-[0.75rem] font-bold uppercase tracking-[0.06em] text-[#0066FF]">
          About HAROBA India
        </span>
        <h1 className="text-[2rem] font-extrabold text-[#070B12] mt-2 mb-4">
          Curated Flagship Hardware, Home Living &amp; Everyday Utility
        </h1>
        <p className="text-[#475569] text-[1.02rem] max-w-[740px] leading-relaxed mb-6">
          HAROBA partners directly with acoustic engineers, furniture craftsmen, and
          consumer electronics makers to deliver dependable hardware and living
          essentials across India—backed by transparent specifications, instant UPI
          checkout, and responsive post-purchase care.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-[#E2E8F0]">
          <div>
            <Truck className="w-6 h-6 text-[#0066FF] mb-2.5" />
            <h3 className="font-bold text-[1.02rem] text-[#070B12] mb-1">
              Free Express Shipping
            </h3>
            <p className="text-[0.9rem] text-[#475569]">
              Every order over ₹999 ships free via tracked express courier across India.
            </p>
          </div>
          <div>
            <RotateCcw className="w-6 h-6 text-[#10B981] mb-2.5" />
            <h3 className="font-bold text-[1.02rem] text-[#070B12] mb-1">
              Easy 7-Day Returns
            </h3>
            <p className="text-[0.9rem] text-[#475569]">
              Hassle-free returns and exchanges within 7 days of delivery.
            </p>
          </div>
          <div>
            <ShieldCheck className="w-6 h-6 text-[#0284C7] mb-2.5" />
            <h3 className="font-bold text-[1.02rem] text-[#070B12] mb-1">
              UPI, COD &amp; Full Warranty
            </h3>
            <p className="text-[0.9rem] text-[#475569]">
              Pay instantly via UPI (GPay, PhonePe, Paytm), Card, or Cash on Delivery.
            </p>
          </div>
        </div>

        <div className="mt-8">
          <button
            type="button"
            onClick={() => navigate({ page: 'products' })}
            className="py-3 px-6 rounded-lg font-semibold bg-[linear-gradient(135deg,#0284C7_0%,#0055FF_100%)] hover:brightness-110 text-white cursor-pointer"
          >
            Browse All Products
          </button>
        </div>
      </div>
    </div>
  );
}

export function ContactView() {
  const { showToast } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    showToast('Support message received. Our team will reply shortly.');
  };

  return (
    <div className="max-w-[1240px] mx-auto px-5 py-10 pb-16">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-8 items-start">
        <div className="bg-white border border-[#E2E8F0] rounded-xl p-7 shadow-[0_1px_3px_rgba(15,23,42,0.06)]">
          <h1 className="text-[1.6rem] font-extrabold text-[#070B12] mb-2">
            Contact Customer Care
          </h1>
          <p className="text-[#475569] text-[0.94rem] mb-6">
            Have a question about an order, product configuration, or warranty service?
          </p>

          <div className="flex flex-col gap-4 text-[0.94rem] text-[#070B12]">
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-[#0066FF] shrink-0" />
              <span>support@haroba.in</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-[#0066FF] shrink-0" />
              <span>+91 1800-555-0199 (Mon–Sat, 9 AM – 8 PM IST)</span>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-[#0066FF] shrink-0" />
              <span>100 Feet Road, Indiranagar, Bengaluru, Karnataka 560038</span>
            </div>
          </div>
        </div>

        <div className="bg-white border border-[#E2E8F0] rounded-xl p-7 shadow-[0_1px_3px_rgba(15,23,42,0.06)]">
          {submitted ? (
            <div className="text-center py-10">
              <CheckCircle2 className="w-12 h-12 text-[#10B981] mx-auto mb-3" />
              <h2 className="text-[1.35rem] font-bold text-[#070B12] mb-2">
                Message Sent
              </h2>
              <p className="text-[#475569] mb-5">
                Thank you, {name}. Our support desk will respond to {email} within one business day.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setMessage('');
                }}
                className="py-2.5 px-5 rounded-lg font-semibold bg-[#0066FF] text-white cursor-pointer"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <h2 className="text-[1.25rem] font-bold text-[#070B12] mb-4">
                Send a Support Inquiry
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label htmlFor="contactName" className="block text-[0.88rem] font-semibold mb-1.5 text-[#070B12]">
                    Your Name
                  </label>
                  <input
                    id="contactName"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Arjun Mehta"
                    className="w-full py-2.5 px-3.5 border border-[#E2E8F0] rounded-lg text-[0.94rem] focus:outline-none focus:border-[#0066FF]"
                  />
                </div>
                <div>
                  <label htmlFor="contactEmail" className="block text-[0.88rem] font-semibold mb-1.5 text-[#070B12]">
                    Email Address
                  </label>
                  <input
                    id="contactEmail"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="arjun@example.in"
                    className="w-full py-2.5 px-3.5 border border-[#E2E8F0] rounded-lg text-[0.94rem] focus:outline-none focus:border-[#0066FF]"
                  />
                </div>
              </div>

              <div className="mb-5">
                <label htmlFor="contactMsg" className="block text-[0.88rem] font-semibold mb-1.5 text-[#070B12]">
                  How can we help?
                </label>
                <textarea
                  id="contactMsg"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your order number or product question..."
                  className="w-full py-2.5 px-3.5 border border-[#E2E8F0] rounded-lg text-[0.94rem] focus:outline-none focus:border-[#0066FF]"
                />
              </div>

              <button
                type="submit"
                className="py-3 px-6 rounded-lg font-semibold bg-[linear-gradient(135deg,#0284C7_0%,#0055FF_100%)] hover:brightness-110 text-white cursor-pointer"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
