import { CATEGORIES } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { HarobaLogo } from './HarobaLogo';

export function Footer() {
  const { navigate } = useStore();

  return (
    <footer className="bg-[#070B12] text-[#CBD5E1] pt-12 pb-6 mt-auto border-t border-[#38BDF8]/15">
      <div className="max-w-[1240px] mx-auto px-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr] gap-8 pb-8 border-b border-white/10">
          {/* Brand Column */}
          <div>
            <button
              type="button"
              onClick={() => navigate({ page: 'home' })}
              className="mb-3 cursor-pointer inline-flex"
            >
              <HarobaLogo />
            </button>
            <p className="text-[0.9rem] text-[#94A3B8] mt-2 leading-relaxed">
              Your one-stop destination in India for flagship electronics, solid
              wood furniture, workstations, mobile phones, footwear, bags, and everyday fashion.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white text-[1rem] font-bold mb-3.5">Quick Links</h4>
            <ul className="list-none flex flex-col gap-2 text-[0.9rem]">
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'home' })}
                  className="hover:text-[#38BDF8] transition-colors cursor-pointer text-left"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'products' })}
                  className="hover:text-[#38BDF8] transition-colors cursor-pointer text-left"
                >
                  All Products
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'products', offersOnly: true })}
                  className="hover:text-[#38BDF8] transition-colors cursor-pointer text-left"
                >
                  Special Offers
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'about' })}
                  className="hover:text-[#38BDF8] transition-colors cursor-pointer text-left"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'contact' })}
                  className="hover:text-[#38BDF8] transition-colors cursor-pointer text-left"
                >
                  Contact Support
                </button>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-white text-[1rem] font-bold mb-3.5">Categories</h4>
            <ul className="list-none flex flex-col gap-2 text-[0.9rem]">
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'products', category: cat.slug })}
                    className="hover:text-[#38BDF8] transition-colors cursor-pointer text-left"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h4 className="text-white text-[1rem] font-bold mb-3.5">Customer Care</h4>
            <ul className="list-none flex flex-col gap-2 text-[0.9rem]">
              <li>Email: support@haroba.in</li>
              <li>Phone: +91 1800-555-0199</li>
              <li>Hours: Mon–Sat, 9 AM – 8 PM IST</li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'orders' })}
                  className="hover:text-[#38BDF8] transition-colors cursor-pointer text-left"
                >
                  Track Your Order
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'cart' })}
                  className="hover:text-[#38BDF8] transition-colors cursor-pointer text-left"
                >
                  Shopping Cart
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-5 flex flex-wrap justify-between items-center gap-3 text-[0.85rem] text-[#94A3B8]">
          <span>© 2026 HAROBA India E-Commerce. All rights reserved.</span>
          <span>Secure Checkout • UPI &amp; Cash on Delivery Available</span>
        </div>
      </div>
    </footer>
  );
}
