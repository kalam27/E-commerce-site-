import {
  Cpu,
  Headphones,
  Home as HomeIcon,
  Laptop,
  Shirt,
  Smartphone,
  Watch,
} from 'lucide-react';
import { CATEGORIES, PRODUCTS, getDiscountPercentage } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { CategorySlug } from '../types/store';
import { ProductCard } from '../components/ProductCard';

const CATEGORY_ICONS: Record<CategorySlug, React.ReactNode> = {
  accessories: <Watch className="w-6 h-6" />,
  electronics: <Headphones className="w-6 h-6" />,
  fashion: <Shirt className="w-6 h-6" />,
  'home-appliances': <HomeIcon className="w-6 h-6" />,
  laptops: <Laptop className="w-6 h-6" />,
  'mobile-phones': <Smartphone className="w-6 h-6" />,
};

export function HomeView() {
  const { navigate } = useStore();
  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 8);

  const offeredProducts = [...PRODUCTS]
    .filter((p) => p.originalPrice && p.originalPrice > p.price)
    .sort(
      (a, b) =>
        getDiscountPercentage(b.price, b.originalPrice) -
        getDiscountPercentage(a.price, a.originalPrice)
    )
    .slice(0, 8);

  const getCategoryCount = (slug: CategorySlug) =>
    PRODUCTS.filter((p) => p.category === slug).length;

  return (
    <div>
      {/* Offered Products (Top Hero Position) */}
      <section className="py-10 bg-white border-b border-[#E2E8F0]">
        <div className="max-w-[1240px] mx-auto px-5">
          <div className="flex items-end justify-between gap-4 mb-7 flex-wrap">
            <div>
              <p className="text-[0.8rem] font-bold uppercase tracking-[0.06em] text-[#0284C7] mb-1">
                Top Deals &amp; Markdowns
              </p>
              <h1 className="text-[1.85rem] md:text-[2.1rem] font-extrabold tracking-[-0.025em] text-[#070B12]">
                Offered Products
              </h1>
              <p className="text-[#475569] text-[0.95rem] mt-1">
                Save up to 31% across Electronics, Home &amp; Living, Fashion, Laptops &amp; Mobiles · Free shipping over ₹999
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate({ page: 'products', offersOnly: true })}
              className="inline-flex items-center justify-center py-2.5 px-5 rounded-lg font-semibold text-[0.92rem] bg-[linear-gradient(135deg,#0284C7_0%,#0055FF_100%)] hover:brightness-110 text-white transition-all hover:-translate-y-px cursor-pointer whitespace-nowrap shrink-0 shadow-[0_4px_14px_rgba(0,102,255,0.25)]"
            >
              View All Offers →
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[22px]">
            {offeredProducts.map((item) => (
              <ProductCard key={`offer-${item.id}`} product={item} />
            ))}
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-12">
        <div className="max-w-[1240px] mx-auto px-5">
          <div className="flex items-end justify-between gap-4 mb-7 flex-wrap">
            <div>
              <h2 className="text-[1.6rem] font-extrabold tracking-[-0.02em] text-[#070B12]">
                Shop by Category
              </h2>
              <p className="text-[#475569] text-[0.95rem] mt-1">
                Explore curated departments across electronics, home living, laptops, and fashion
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate({ page: 'products' })}
              className="text-[#0066FF] font-semibold text-[0.92rem] hover:underline cursor-pointer"
            >
              Browse Full Catalog →
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => navigate({ page: 'products', category: cat.slug })}
                className="bg-white border border-[#E2E8F0] rounded-xl py-5 px-3.5 text-center transition-all duration-200 shadow-[0_1px_3px_rgba(7,11,18,0.06)] hover:-translate-y-1 hover:border-[#0066FF] hover:shadow-[0_8px_24px_rgba(0,102,255,0.12)] cursor-pointer"
              >
                <div className="w-[52px] h-[52px] mx-auto mb-3 rounded-[14px] bg-[#F0F9FF] border border-[#BAE6FD]/60 text-[#0066FF] flex items-center justify-center">
                  {CATEGORY_ICONS[cat.slug] || <Cpu className="w-6 h-6" />}
                </div>
                <h3 className="text-[0.95rem] font-bold mb-1 text-[#070B12]">
                  {cat.name}
                </h3>
                <span className="text-[0.8rem] text-[#64748B] tabular-nums">
                  {getCategoryCount(cat.slug)}{' '}
                  {getCategoryCount(cat.slug) === 1 ? 'product' : 'products'}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-12 bg-white border-t border-[#E2E8F0]">
        <div className="max-w-[1240px] mx-auto px-5">
          <div className="flex items-end justify-between gap-4 mb-7 flex-wrap">
            <div>
              <h2 className="text-[1.6rem] font-extrabold tracking-[-0.02em] text-[#070B12]">
                Featured Flagships
              </h2>
              <p className="text-[#475569] text-[0.95rem] mt-1">
                Top-rated electronics, furniture, footwear, and workstations ready for dispatch
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate({ page: 'products' })}
              className="text-[#0066FF] font-semibold text-[0.92rem] hover:underline cursor-pointer"
            >
              View All Products →
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[22px]">
            {featuredProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
