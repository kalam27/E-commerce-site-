import { formatCurrency, getDiscountPercentage } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { Product } from '../types/store';
import { ResilientImage } from './ResilientImage';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { navigate, addToCart } = useStore();
  const discountPct = getDiscountPercentage(product.price, product.originalPrice);

  const openDetail = () => {
    navigate({ page: 'product', slug: product.slug });
  };

  return (
    <article className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden flex flex-col transition-all duration-200 shadow-[0_1px_3px_rgba(15,23,42,0.06)] hover:-translate-y-[5px] hover:shadow-[0_16px_40px_rgba(15,23,42,0.12)] hover:border-[#CBD5E1] group relative">
      <button
        type="button"
        onClick={openDetail}
        aria-label={`View ${product.name}`}
        className="relative bg-[#F8FAFC] p-4 aspect-square flex items-center justify-center overflow-hidden cursor-pointer w-full border-none"
      >
        {discountPct > 0 && (
          <span className="absolute top-3 left-3 z-10 bg-[linear-gradient(135deg,#0284C7_0%,#0055FF_100%)] text-white text-[0.74rem] font-extrabold py-1 px-2.5 rounded-full tabular-nums shadow-sm">
            {discountPct}% OFF
          </span>
        )}
        <ResilientImage
          src={product.imageUrl}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.04]"
        />
      </button>

      <div className="p-4 flex flex-col flex-1">
        <div className="text-[0.75rem] font-bold uppercase tracking-[0.04em] text-[#0284C7] mb-1.5">
          {product.categoryName}
        </div>

        <button
          type="button"
          onClick={openDetail}
          className="text-left text-[1rem] font-bold text-[#070B12] hover:text-[#0066FF] mb-1.5 leading-[1.35] line-clamp-2 cursor-pointer transition-colors"
        >
          {product.name}
        </button>

        <p className="text-[0.84rem] text-[#475569] mb-2.5 line-clamp-2">
          {product.shortDescription}
        </p>

        <div className="inline-flex items-center gap-1.5 text-[0.82rem] mb-2.5">
          <span className="bg-[#10B981] text-white font-bold py-0.5 px-[7px] rounded-md text-[0.76rem] tabular-nums">
            ★ {product.rating.toFixed(1)}
          </span>
          <span className="text-[#64748B] tabular-nums">({product.reviewCount})</span>
        </div>

        <div className="flex items-baseline gap-2 mb-3.5 mt-auto">
          <span className="text-[1.22rem] font-extrabold text-[#070B12] tabular-nums">
            {formatCurrency(product.price)}
          </span>
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="text-[0.88rem] text-[#64748B] line-through tabular-nums">
              {formatCurrency(product.originalPrice)}
            </span>
          )}
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => addToCart(product.id, 1)}
            disabled={product.stock === 0}
            className="bg-[linear-gradient(135deg,#0284C7_0%,#0055FF_100%)] hover:brightness-110 disabled:opacity-50 text-white font-semibold text-[0.84rem] py-[7px] px-3 rounded-lg transition-all hover:-translate-y-px cursor-pointer whitespace-nowrap"
          >
            Add to Cart
          </button>
          <button
            type="button"
            onClick={openDetail}
            className="bg-white text-[#070B12] border border-[#E2E8F0] hover:border-[#0066FF] hover:text-[#0066FF] hover:bg-[#F0F9FF] font-semibold text-[0.84rem] py-[7px] px-3 rounded-lg transition-all cursor-pointer whitespace-nowrap"
          >
            View Details
          </button>
        </div>
      </div>
    </article>
  );
}
