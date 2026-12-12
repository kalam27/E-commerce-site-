import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { CATEGORIES, PRODUCTS, searchProducts } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { CategorySlug } from '../types/store';
import { ProductCard } from '../components/ProductCard';

interface CatalogViewProps {
  category?: CategorySlug;
  query?: string;
  offersOnly?: boolean;
}

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating-desc';
type PriceBucket = 'all' | 'under-10k' | '10k-50k' | 'over-50k';

export function CatalogView({ category, query, offersOnly }: CatalogViewProps) {
  const { navigate } = useStore();
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [priceBucket, setPriceBucket] = useState<PriceBucket>('all');

  const trimmedQuery = query?.trim() || '';
  const isSearchMode = trimmedQuery.length > 0;
  const activeCategoryInfo = CATEGORIES.find((c) => c.slug === category);

  const filteredProducts = useMemo(() => {
    let list = trimmedQuery ? searchProducts(trimmedQuery, PRODUCTS) : [...PRODUCTS];

    if (category && !isSearchMode) {
      list = list.filter((p) => p.category === category);
    }
    if (offersOnly) {
      list = list.filter((p) => p.originalPrice && p.originalPrice > p.price);
    }
    if (!isSearchMode) {
      if (priceBucket === 'under-10k') {
        list = list.filter((p) => p.price < 10000);
      } else if (priceBucket === '10k-50k') {
        list = list.filter((p) => p.price >= 10000 && p.price <= 50000);
      } else if (priceBucket === 'over-50k') {
        list = list.filter((p) => p.price > 50000);
      }
    }

    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating-desc') {
      list.sort((a, b) => b.rating - a.rating);
    }

    return list;
  }, [category, isSearchMode, offersOnly, trimmedQuery, priceBucket, sortBy]);

  const pageHeading = isSearchMode
    ? `Search Results for "${trimmedQuery}"`
    : offersOnly
    ? 'Special Offers'
    : activeCategoryInfo
    ? activeCategoryInfo.name
    : 'All Products';

  return (
    <div className="max-w-[1240px] mx-auto px-5">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-2 text-[0.86rem] text-[#64748B] pt-5 pb-1 flex-wrap"
      >
        <button
          type="button"
          onClick={() => navigate({ page: 'home' })}
          className="hover:text-[#0066FF] cursor-pointer"
        >
          Home
        </button>
        <span aria-hidden="true">/</span>
        <span className="text-[#070B12] font-semibold">{pageHeading}</span>
      </nav>

      <div
        className={
          isSearchMode
            ? 'pt-5 pb-14'
            : 'grid grid-cols-1 md:grid-cols-[260px_1fr] gap-7 items-start pt-5 pb-14'
        }
      >
        {/* Filter Sidebar — hidden when searching by product name so only products display */}
        {!isSearchMode && (
          <aside className="bg-white border border-[#E2E8F0] rounded-xl p-5 shadow-[0_1px_3px_rgba(15,23,42,0.06)]">
            <h3 className="text-[1rem] font-bold mb-3.5 pb-2.5 border-b border-[#E2E8F0] text-[#070B12]">
              Categories
            </h3>

            <ul className="list-none flex flex-col gap-1.5 mb-6">
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'products', offersOnly })}
                  className={`w-full flex items-center justify-between py-2 px-3 rounded-lg text-[0.9rem] transition-all cursor-pointer ${
                    !category
                      ? 'bg-[#F0F9FF] text-[#0066FF] font-semibold'
                      : 'text-[#475569] hover:bg-[#F0F9FF] hover:text-[#0066FF]'
                  }`}
                >
                  <span>All Categories</span>
                  <span className="text-[0.78rem] tabular-nums">{PRODUCTS.length}</span>
                </button>
              </li>
              {CATEGORIES.map((cat) => {
                const count = PRODUCTS.filter((p) => p.category === cat.slug).length;
                const isActive = category === cat.slug;
                return (
                  <li key={cat.slug}>
                    <button
                      type="button"
                      onClick={() =>
                        navigate({ page: 'products', category: cat.slug, offersOnly })
                      }
                      className={`w-full flex items-center justify-between py-2 px-3 rounded-lg text-[0.9rem] transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#F0F9FF] text-[#0066FF] font-semibold'
                          : 'text-[#475569] hover:bg-[#F0F9FF] hover:text-[#0066FF]'
                      }`}
                    >
                      <span>{cat.name}</span>
                      <span className="text-[0.78rem] tabular-nums">{count}</span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <h3 className="text-[1rem] font-bold mb-3.5 pb-2.5 border-b border-[#E2E8F0] text-[#070B12]">
              Price Range (INR)
            </h3>
            <div className="flex flex-col gap-1.5 mb-6">
              {[
                { id: 'all', label: 'Any Price' },
                { id: 'under-10k', label: 'Under ₹10,000' },
                { id: '10k-50k', label: '₹10,000 – ₹50,000' },
                { id: 'over-50k', label: 'Over ₹50,000' },
              ].map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setPriceBucket(option.id as PriceBucket)}
                  className={`w-full text-left py-2 px-3 rounded-lg text-[0.9rem] transition-all cursor-pointer ${
                    priceBucket === option.id
                      ? 'bg-[#F0F9FF] text-[#0066FF] font-semibold'
                      : 'text-[#475569] hover:bg-[#F0F9FF] hover:text-[#0066FF]'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>

            <label className="flex items-center gap-2.5 text-[0.9rem] font-semibold text-[#070B12] cursor-pointer pt-2 border-t border-[#E2E8F0]">
              <input
                type="checkbox"
                checked={Boolean(offersOnly)}
                onChange={(e) =>
                  navigate({
                    page: 'products',
                    category,
                    offersOnly: e.target.checked || undefined,
                  })
                }
                className="w-4 h-4 accent-[#0066FF]"
              />
              <span>Special Offers Only</span>
            </label>
          </aside>
        )}

        {/* Catalog Main Grid */}
        <div>
          <div className="bg-white border border-[#E2E8F0] rounded-xl py-3.5 px-[18px] mb-[22px] flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-3 flex-wrap">
              {isSearchMode && <Search className="w-5 h-5 text-[#0284C7]" />}
              <h1 className="text-[1.15rem] font-extrabold text-[#070B12]">
                {pageHeading}
              </h1>
              <span className="text-[0.86rem] text-[#64748B] tabular-nums">
                ({filteredProducts.length}{' '}
                {filteredProducts.length === 1 ? 'product' : 'products'})
              </span>
              {isSearchMode && (
                <button
                  type="button"
                  onClick={() => {
                    setPriceBucket('all');
                    navigate({ page: 'products' });
                  }}
                  className="inline-flex items-center gap-1 text-[0.82rem] font-semibold text-[#0066FF] hover:underline cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                  Clear search
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="catalogSort" className="text-[0.86rem] text-[#475569] font-medium">
                Sort by:
              </label>
              <select
                id="catalogSort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="py-2 px-3 border border-[#E2E8F0] rounded-lg text-[0.9rem] bg-white text-[#070B12] cursor-pointer"
              >
                <option value="featured">{isSearchMode ? 'Best Match' : 'Featured'}</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating-desc">Top Rated</option>
              </select>
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="text-center py-14 px-6 bg-white border border-[#E2E8F0] rounded-2xl">
              <h2 className="text-[1.4rem] font-bold mb-2 text-[#070B12]">
                No matching products found
              </h2>
              <p className="text-[#475569] mb-5">
                {isSearchMode
                  ? `No products matched "${trimmedQuery}". Try another product name or browse all products.`
                  : 'Try clearing your search filter or switching to another price range.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setPriceBucket('all');
                  navigate({ page: 'products' });
                }}
                className="inline-flex items-center justify-center py-2.5 px-5 rounded-lg font-semibold text-[0.94rem] bg-[linear-gradient(135deg,#0284C7_0%,#0055FF_100%)] hover:brightness-110 text-white cursor-pointer"
              >
                Browse All Products
              </button>
            </div>
          ) : (
            <div
              className={
                isSearchMode
                  ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[22px]'
                  : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[22px]'
              }
            >
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
