import React, { useEffect, useMemo, useState } from 'react';
import {
  Box,
  Check,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  ShieldCheck,
  Star,
  ThumbsUp,
  Truck,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { PRODUCTS, formatCurrency, getDiscountPercentage } from '../data/catalog';
import {
  getInitialReviewsForProduct,
  getProductExtendedDetails,
} from '../data/productDetails';
import { useStore } from '../context/StoreContext';
import { ProductReview } from '../types/store';
import { ProductCard } from '../components/ProductCard';
import { ResilientImage } from '../components/ResilientImage';

interface ProductDetailViewProps {
  slug: string;
}

const REVIEWS_STORAGE_KEY = 'novamart_custom_reviews_v1';

export function ProductDetailView({ slug }: ProductDetailViewProps) {
  const { getProductBySlug, navigate, addToCart, showToast, user } = useStore();
  const product = getProductBySlug(slug) || PRODUCTS[0];

  const details = useMemo(() => getProductExtendedDetails(product), [product]);
  const [activeAngleIdx, setActiveAngleIdx] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [selectedVariant, setSelectedVariant] = useState(details.variants.options[0]);
  const [quantity, setQuantity] = useState(1);

  // Reviews state (persisted per product in localStorage)
  const [customReviews, setCustomReviews] = useState<ProductReview[]>(() => {
    try {
      const saved = localStorage.getItem(REVIEWS_STORAGE_KEY);
      if (saved) return JSON.parse(saved) as ProductReview[];
    } catch {
      // Ignore storage errors
    }
    return [];
  });
  const [helpfulVotes, setHelpfulVotes] = useState<Record<string, boolean>>({});
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewAuthor, setReviewAuthor] = useState(user?.name || '');
  const [reviewCity, setReviewCity] = useState('Bengaluru');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewComment, setReviewComment] = useState('');

  useEffect(() => {
    setActiveAngleIdx(0);
    setIsZoomed(false);
    setQuantity(1);
    setSelectedVariant(details.variants.options[0]);
    setShowReviewForm(false);
  }, [slug, details]);

  useEffect(() => {
    try {
      localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(customReviews));
    } catch {
      // Ignore storage errors
    }
  }, [customReviews]);

  const productReviews = useMemo(() => {
    const userSubmitted = customReviews.filter((r) => r.productId === product.id);
    const defaults = getInitialReviewsForProduct(product);
    return [...userSubmitted, ...defaults];
  }, [customReviews, product]);

  const totalReviewCount = product.reviewCount + customReviews.filter((r) => r.productId === product.id).length;

  const ratingBreakdown = useMemo(() => {
    const baseFive = Math.round(product.rating >= 4.8 ? 78 : 68);
    const baseFour = Math.round(product.rating >= 4.8 ? 16 : 22);
    const baseThree = 4;
    const baseTwo = 1;
    const baseOne = 1;
    return [
      { stars: 5, pct: baseFive },
      { stars: 4, pct: baseFour },
      { stars: 3, pct: baseThree },
      { stars: 2, pct: baseTwo },
      { stars: 1, pct: baseOne },
    ];
  }, [product.rating]);

  const discountPct = getDiscountPercentage(product.price, product.originalPrice);
  const savingsAmount =
    product.originalPrice && product.originalPrice > product.price
      ? product.originalPrice - product.price
      : 0;

  const relatedProducts = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 4);

  const fallbackRelated =
    relatedProducts.length > 0
      ? relatedProducts
      : PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  const activeAngle = details.gallery[activeAngleIdx] || details.gallery[0];

  const handleQtyChange = (next: number) => {
    if (Number.isNaN(next)) return;
    setQuantity(Math.min(product.stock, Math.max(1, next)));
  };

  const handleCycleAngle = (dir: -1 | 1) => {
    setIsZoomed(false);
    setActiveAngleIdx((prev) => (prev + dir + details.gallery.length) % details.gallery.length);
  };

  const handleToggleHelpful = (reviewId: string) => {
    setHelpfulVotes((prev) => ({ ...prev, [reviewId]: !prev[reviewId] }));
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewAuthor.trim() || !reviewTitle.trim() || !reviewComment.trim()) return;

    const newReview: ProductReview = {
      id: `rev-user-${Date.now()}`,
      productId: product.id,
      author: reviewAuthor.trim(),
      city: reviewCity.trim() || 'India',
      rating: reviewRating,
      title: reviewTitle.trim(),
      comment: reviewComment.trim(),
      createdAt: new Date().toISOString().slice(0, 10),
      verified: true,
      helpfulCount: 0,
    };

    setCustomReviews((prev) => [newReview, ...prev]);
    setReviewTitle('');
    setReviewComment('');
    setShowReviewForm(false);
    showToast('Thank you! Your review has been published.');
  };

  const scrollToReviews = () => {
    const el = document.getElementById('reviews-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="max-w-[1240px] mx-auto px-5">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-2 text-[0.86rem] text-[#64748B] pt-5 pb-2.5 flex-wrap"
      >
        <button
          type="button"
          onClick={() => navigate({ page: 'home' })}
          className="hover:text-[#0066FF] transition-colors cursor-pointer"
        >
          Home
        </button>
        <span aria-hidden="true">/</span>
        <button
          type="button"
          onClick={() => navigate({ page: 'products', category: product.category })}
          className="hover:text-[#0066FF] transition-colors cursor-pointer"
        >
          {product.categoryName}
        </button>
        <span aria-hidden="true">/</span>
        <span className="text-[#070B12] font-semibold">{product.name}</span>
      </nav>

      {/* Main Product Detail Card */}
      <section className="bg-white border border-[#E2E8F0] rounded-2xl p-6 md:p-8 grid grid-cols-1 lg:grid-cols-[1fr_1.15fr] gap-8 md:gap-10 shadow-[0_1px_3px_rgba(15,23,42,0.06)] mb-8">
        {/* Left: Multi-Angle Product Image Gallery */}
        <div>
          <div className="relative bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-6 flex items-center justify-center h-[360px] sm:h-[440px] overflow-hidden">
            {discountPct > 0 && (
              <span className="absolute top-4 left-4 z-20 bg-[linear-gradient(135deg,#0284C7_0%,#0055FF_100%)] text-white text-[0.82rem] font-extrabold py-1 px-3 rounded-full tabular-nums shadow-sm">
                {discountPct}% OFF
              </span>
            )}

            {/* Angle Indicator & Zoom Toggle */}
            <div className="absolute top-4 right-4 z-20 flex items-center gap-2">
              <span className="bg-white/90 backdrop-blur-sm border border-[#E2E8F0] text-[#475569] text-[0.76rem] font-semibold py-1 px-2.5 rounded-md tabular-nums">
                {activeAngleIdx + 1} / {details.gallery.length} · {activeAngle.label}
              </span>
              <button
                type="button"
                onClick={() => setIsZoomed((prev) => !prev)}
                aria-label={isZoomed ? 'Reset zoom' : 'Zoom in on product image'}
                className="bg-white/90 hover:bg-white border border-[#E2E8F0] text-[#070B12] p-1.5 rounded-md cursor-pointer transition-colors"
              >
                {isZoomed ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
              </button>
            </div>

            {/* Prev / Next Angle Controls */}
            <button
              type="button"
              onClick={() => handleCycleAngle(-1)}
              aria-label="Previous product angle"
              className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/90 hover:bg-white border border-[#E2E8F0] text-[#070B12] flex items-center justify-center shadow-sm cursor-pointer transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => handleCycleAngle(1)}
              aria-label="Next product angle"
              className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/90 hover:bg-white border border-[#E2E8F0] text-[#070B12] flex items-center justify-center shadow-sm cursor-pointer transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            <ResilientImage
              src={activeAngle.url}
              alt={`${product.name} — ${activeAngle.label}`}
              className={`max-h-[380px] w-auto object-contain transition-transform duration-300 ${
                isZoomed ? 'scale-[1.45]' : activeAngle.cropClass || ''
              }`}
            />
          </div>

          {/* 4-Angle Thumbnail Selector */}
          <div className="grid grid-cols-4 gap-2.5 mt-3">
            {details.gallery.map((angle, idx) => {
              const isActive = idx === activeAngleIdx;
              return (
                <button
                  key={`${angle.label}-${idx}`}
                  type="button"
                  onClick={() => {
                    setActiveAngleIdx(idx);
                    setIsZoomed(false);
                  }}
                  aria-label={`View ${angle.label}`}
                  className={`rounded-xl p-2 bg-[#F8FAFC] transition-all cursor-pointer text-left flex flex-col items-center gap-1.5 ${
                    isActive
                      ? 'border-2 border-[#0066FF] bg-white shadow-sm'
                      : 'border border-[#E2E8F0] hover:border-[#94A3B8]'
                  }`}
                >
                  <div className="w-full h-16 overflow-hidden rounded-lg bg-white flex items-center justify-center p-1">
                    <ResilientImage
                      src={angle.url}
                      alt={`${product.name} thumbnail ${angle.label}`}
                      className={`w-full h-full object-contain ${angle.cropClass || ''}`}
                    />
                  </div>
                  <span
                    className={`text-[0.72rem] leading-tight text-center line-clamp-1 ${
                      isActive ? 'font-bold text-[#0066FF]' : 'font-medium text-[#475569]'
                    }`}
                  >
                    {angle.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Product Details & Contiguous Purchase Module */}
        <div>
          <span className="text-[0.75rem] font-bold uppercase tracking-[0.04em] text-[#0066FF] inline-block">
            {product.categoryName}
          </span>

          <h1 className="text-[1.85rem] font-extrabold leading-[1.25] text-[#070B12] mt-2 mb-3">
            {product.name}
          </h1>

          <div className="inline-flex items-center gap-2.5 text-[0.85rem] mb-1">
            <span className="bg-[#10B981] text-white font-bold py-0.5 px-2 rounded-md text-[0.78rem] tabular-nums">
              ★ {product.rating.toFixed(1)}
            </span>
            <button
              type="button"
              onClick={scrollToReviews}
              className="text-[#0066FF] hover:underline font-medium cursor-pointer tabular-nums"
            >
              {totalReviewCount} verified customer reviews
            </button>
          </div>

          {/* Price Box */}
          <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl py-4 px-5 my-[18px]">
            <div className="flex items-baseline gap-3 flex-wrap">
              <span className="text-[2rem] font-extrabold text-[#070B12] tabular-nums">
                {formatCurrency(product.price)}
              </span>

              {product.originalPrice && product.originalPrice > product.price && (
                <>
                  <span className="text-[1.1rem] text-[#64748B] line-through tabular-nums">
                    {formatCurrency(product.originalPrice)}
                  </span>
                  <span className="text-[#10B981] font-bold text-[0.95rem] tabular-nums">
                    Save {discountPct}% ({formatCurrency(savingsAmount)})
                  </span>
                </>
              )}
            </div>

            <div className="flex items-center gap-3 flex-wrap mt-2">
              {product.stock > 0 ? (
                <span className="inline-block py-1 px-2.5 rounded-md text-[0.82rem] font-bold bg-[#ECFDF5] text-[#065F46] tabular-nums">
                  In Stock ({product.stock} available)
                </span>
              ) : (
                <span className="inline-block py-1 px-2.5 rounded-md text-[0.82rem] font-bold bg-[#FEF2F2] text-[#991B1B]">
                  Currently Out of Stock
                </span>
              )}
              <span className="text-[0.8rem] text-[#64748B]">
                Inclusive of all taxes · GST invoice available
              </span>
            </div>
          </div>

          <p className="text-[#475569] mb-4 leading-relaxed">
            {product.fullDescription}
          </p>

          {/* Variant / Size / Finish Selector */}
          <div className="mb-5">
            <div className="text-[0.88rem] font-semibold text-[#070B12] mb-2">
              {details.variants.label}:{' '}
              <span className="text-[#0066FF]">{selectedVariant}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {details.variants.options.map((option) => {
                const active = selectedVariant === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setSelectedVariant(option)}
                    className={`py-1.5 px-3.5 rounded-lg text-[0.84rem] font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#070B12] text-white border-[#070B12]'
                        : 'bg-white text-[#070B12] border-[#E2E8F0] hover:border-[#0066FF]'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity & Actions */}
          <div className="flex items-center gap-3.5 mb-4">
            <label htmlFor="detailQtyInput" className="font-semibold text-[0.92rem] text-[#070B12]">
              Quantity:
            </label>
            <div className="inline-flex items-center border border-[#E2E8F0] rounded-lg overflow-hidden bg-white">
              <button
                type="button"
                onClick={() => handleQtyChange(quantity - 1)}
                aria-label="Decrease quantity"
                className="w-[38px] h-[40px] border-none bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[1.1rem] font-bold cursor-pointer transition-colors"
              >
                −
              </button>
              <input
                type="number"
                id="detailQtyInput"
                value={quantity}
                min={1}
                max={product.stock}
                onChange={(e) => handleQtyChange(parseInt(e.target.value, 10))}
                className="w-[54px] h-[40px] border-none text-center font-bold text-[0.96rem] outline-none tabular-nums"
              />
              <button
                type="button"
                onClick={() => handleQtyChange(quantity + 1)}
                aria-label="Increase quantity"
                className="w-[38px] h-[40px] border-none bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[1.1rem] font-bold cursor-pointer transition-colors"
              >
                +
              </button>
            </div>
          </div>

          <div className="flex gap-3 my-5 flex-wrap">
            <button
              type="button"
              disabled={product.stock === 0}
              onClick={() => addToCart(product.id, quantity, false)}
              className="inline-flex items-center justify-center gap-2 py-3.5 px-[26px] rounded-lg font-semibold text-[1rem] bg-[linear-gradient(135deg,#0284C7_0%,#0055FF_100%)] hover:brightness-110 text-white transition-all hover:-translate-y-px cursor-pointer whitespace-nowrap disabled:opacity-50 shadow-[0_4px_14px_rgba(0,102,255,0.25)]"
            >
              Add to Cart
            </button>
            <button
              type="button"
              disabled={product.stock === 0}
              onClick={() => addToCart(product.id, quantity, true)}
              className="inline-flex items-center justify-center gap-2 py-3.5 px-[26px] rounded-lg font-semibold text-[1rem] bg-[#0066FF] hover:bg-[#1D4ED8] text-white transition-all hover:-translate-y-px cursor-pointer whitespace-nowrap disabled:opacity-50"
            >
              Buy Now
            </button>
          </div>

          {/* Trust & Fulfilment Row */}
          <div className="flex flex-wrap gap-5 pt-2 pb-4 border-b border-[#E2E8F0] text-[0.84rem] text-[#475569]">
            <span className="inline-flex items-center gap-1.5">
              <Truck className="w-4 h-4 text-[#0066FF]" />
              Free Express Delivery over ₹999
            </span>
            <span className="inline-flex items-center gap-1.5">
              <RotateCcw className="w-4 h-4 text-[#10B981]" />
              7-Day Easy Returns
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#0284C7]" />
              UPI &amp; Cash on Delivery
            </span>
          </div>

          {/* Key Highlights */}
          <div className="mt-5">
            <h2 className="text-[1rem] font-bold text-[#070B12] mb-2.5">
              Key Product Highlights
            </h2>
            <ul className="flex flex-col gap-2 text-[0.9rem] text-[#475569]">
              {details.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#10B981] shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Complete Specifications & In-The-Box Details */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Technical Specifications Table */}
        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-[0_1px_3px_rgba(15,23,42,0.06)]">
          <h2 className="text-[1.2rem] font-extrabold text-[#070B12] mb-3">
            Complete Specifications
          </h2>
          <table className="w-full border-collapse text-[0.9rem]">
            <tbody>
              {product.specs.map((spec) => (
                <tr key={spec.label} className="border-b border-[#E2E8F0] last:border-b-0">
                  <th className="w-[40%] py-3 px-3.5 text-left text-[#475569] font-semibold bg-[#F8FAFC]">
                    {spec.label}
                  </th>
                  <td className="py-3 px-3.5 text-left text-[#070B12]">
                    {spec.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Box Contents & Warranty Coverage */}
        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-[0_1px_3px_rgba(15,23,42,0.06)] flex flex-col justify-between">
          <div>
            <h2 className="text-[1.2rem] font-extrabold text-[#070B12] mb-3">
              What&apos;s Included &amp; Warranty
            </h2>
            <ul className="flex flex-col gap-2.5 mb-6 text-[0.92rem] text-[#475569]">
              {details.inTheBox.map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <Box className="w-4 h-4 text-[#0066FF] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-4">
            <div className="text-[0.86rem] font-bold text-[#070B12] mb-1">
              Warranty &amp; Support Coverage
            </div>
            <p className="text-[0.88rem] text-[#475569]">{details.warrantyText}</p>
          </div>
        </div>
      </section>

      {/* Customer Reviews & Ratings Section */}
      <section
        id="reviews-section"
        className="bg-white border border-[#E2E8F0] rounded-2xl p-6 md:p-8 shadow-[0_1px_3px_rgba(15,23,42,0.06)] mb-10"
      >
        <div className="flex items-end justify-between gap-4 pb-6 mb-6 border-b border-[#E2E8F0] flex-wrap">
          <div>
            <h2 className="text-[1.5rem] font-extrabold text-[#070B12]">
              Customer Reviews &amp; Ratings
            </h2>
            <p className="text-[0.92rem] text-[#475569] mt-1">
              Verified buyer feedback for {product.name}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowReviewForm((prev) => !prev)}
            className="py-2.5 px-5 rounded-lg font-semibold text-[0.9rem] bg-[#0066FF] hover:bg-[#1D4ED8] text-white transition-colors cursor-pointer"
          >
            {showReviewForm ? 'Cancel Review' : 'Write a Customer Review'}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-8 items-start">
          {/* Rating Breakdown Summary */}
          <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-5">
            <div className="flex items-baseline gap-2 mb-1">
              <span className="text-[2.5rem] font-extrabold text-[#070B12] tabular-nums leading-none">
                {product.rating.toFixed(1)}
              </span>
              <span className="text-[1rem] text-[#64748B] font-semibold">out of 5</span>
            </div>

            <div className="flex items-center gap-1 mb-2" aria-label={`Rated ${product.rating} out of 5`}>
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`w-4 h-4 ${
                    star <= Math.round(product.rating)
                      ? 'fill-[#F59E0B] text-[#F59E0B]'
                      : 'text-[#CBD5E1]'
                  }`}
                />
              ))}
            </div>

            <div className="text-[0.86rem] text-[#475569] mb-5 tabular-nums">
              Based on {totalReviewCount} verified customer reviews
            </div>

            <div className="flex flex-col gap-2">
              {ratingBreakdown.map((row) => (
                <div key={row.stars} className="flex items-center gap-2.5 text-[0.82rem]">
                  <span className="w-8 font-semibold text-[#475569] tabular-nums">
                    {row.stars} ★
                  </span>
                  <div className="flex-1 h-2 bg-[#E2E8F0] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#F59E0B] rounded-full"
                      style={{ width: `${row.pct}%` }}
                    />
                  </div>
                  <span className="w-9 text-right text-[#64748B] tabular-nums">
                    {row.pct}%
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Review Composer + Reviews Feed */}
          <div>
            {showReviewForm && (
              <form
                onSubmit={handleReviewSubmit}
                className="bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl p-5 mb-6"
              >
                <h3 className="text-[1.05rem] font-bold text-[#070B12] mb-3.5">
                  Share Your Experience
                </h3>

                <div className="mb-3.5">
                  <span className="block text-[0.84rem] font-semibold text-[#070B12] mb-1.5">
                    Your Rating
                  </span>
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setReviewRating(num)}
                        aria-label={`Rate ${num} stars`}
                        className="p-1 cursor-pointer"
                      >
                        <Star
                          className={`w-6 h-6 ${
                            num <= reviewRating
                              ? 'fill-[#F59E0B] text-[#F59E0B]'
                              : 'text-[#CBD5E1]'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                  <div>
                    <label htmlFor="revName" className="block text-[0.84rem] font-semibold mb-1 text-[#070B12]">
                      Your Name
                    </label>
                    <input
                      id="revName"
                      type="text"
                      required
                      value={reviewAuthor}
                      onChange={(e) => setReviewAuthor(e.target.value)}
                      placeholder="Arjun Mehta"
                      className="w-full py-2 px-3 bg-white border border-[#E2E8F0] rounded-lg text-[0.9rem]"
                    />
                  </div>
                  <div>
                    <label htmlFor="revCity" className="block text-[0.84rem] font-semibold mb-1 text-[#070B12]">
                      City
                    </label>
                    <input
                      id="revCity"
                      type="text"
                      value={reviewCity}
                      onChange={(e) => setReviewCity(e.target.value)}
                      placeholder="Bengaluru"
                      className="w-full py-2 px-3 bg-white border border-[#E2E8F0] rounded-lg text-[0.9rem]"
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label htmlFor="revTitle" className="block text-[0.84rem] font-semibold mb-1 text-[#070B12]">
                    Review Headline
                  </label>
                  <input
                    id="revTitle"
                    type="text"
                    required
                    value={reviewTitle}
                    onChange={(e) => setReviewTitle(e.target.value)}
                    placeholder="Summarize your impression..."
                    className="w-full py-2 px-3 bg-white border border-[#E2E8F0] rounded-lg text-[0.9rem]"
                  />
                </div>

                <div className="mb-4">
                  <label htmlFor="revBody" className="block text-[0.84rem] font-semibold mb-1 text-[#070B12]">
                    Detailed Review
                  </label>
                  <textarea
                    id="revBody"
                    rows={3}
                    required
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    placeholder="What did you like about build quality, performance, or value?"
                    className="w-full py-2 px-3 bg-white border border-[#E2E8F0] rounded-lg text-[0.9rem]"
                  />
                </div>

                <button
                  type="submit"
                  className="py-2.5 px-5 rounded-lg font-semibold text-[0.9rem] bg-[linear-gradient(135deg,#0284C7_0%,#0055FF_100%)] hover:brightness-110 text-white cursor-pointer"
                >
                  Submit Review
                </button>
              </form>
            )}

            <div className="flex flex-col divide-y divide-[#E2E8F0]">
              {productReviews.map((review) => {
                const voted = Boolean(helpfulVotes[review.id]);
                const count = review.helpfulCount + (voted ? 1 : 0);
                return (
                  <article key={review.id} className="py-5 first:pt-0 last:pb-0">
                    <div className="flex items-center justify-between gap-2 flex-wrap mb-1.5">
                      <div className="flex items-center gap-2 text-[0.84rem]">
                        <span className="bg-[#10B981] text-white font-bold py-0.5 px-2 rounded text-[0.75rem] tabular-nums">
                          ★ {review.rating.toFixed(1)}
                        </span>
                        <span className="font-bold text-[#070B12]">{review.author}</span>
                        <span aria-hidden="true" className="text-[#94A3B8]">·</span>
                        <span className="text-[#64748B]">{review.city}</span>
                        {review.verified && (
                          <>
                            <span aria-hidden="true" className="text-[#94A3B8]">·</span>
                            <span className="text-[#065F46] font-medium">Verified Purchase</span>
                          </>
                        )}
                      </div>
                      <span className="text-[0.8rem] text-[#64748B] tabular-nums">
                        {new Date(review.createdAt).toLocaleDateString('en-IN', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </span>
                    </div>

                    <h3 className="text-[1rem] font-bold text-[#070B12] mb-1">
                      {review.title}
                    </h3>
                    <p className="text-[0.92rem] text-[#475569] leading-relaxed mb-3">
                      {review.comment}
                    </p>

                    <button
                      type="button"
                      onClick={() => handleToggleHelpful(review.id)}
                      className={`inline-flex items-center gap-1.5 text-[0.82rem] font-semibold py-1 px-2.5 rounded-md border transition-colors cursor-pointer tabular-nums ${
                        voted
                          ? 'bg-[#EFF6FF] text-[#0066FF] border-[#BFDBFE]'
                          : 'bg-white text-[#475569] border-[#E2E8F0] hover:border-[#CBD5E1]'
                      }`}
                    >
                      <ThumbsUp className="w-3.5 h-3.5" />
                      <span>Helpful ({count})</span>
                    </button>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="pt-2.5 pb-12">
        <div className="flex items-end justify-between gap-4 mb-7 flex-wrap">
          <div>
            <h2 className="text-[1.6rem] font-extrabold tracking-[-0.02em] text-[#070B12]">
              Related Products
            </h2>
            <p className="text-[#475569] text-[0.95rem] mt-1">
              More from {product.categoryName}
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate({ page: 'products', category: product.category })}
            className="text-[#0066FF] font-semibold text-[0.92rem] hover:underline cursor-pointer"
          >
            View all {product.categoryName} →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[22px]">
          {fallbackRelated.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
