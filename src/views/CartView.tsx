import { Trash2, ShoppingBag } from 'lucide-react';
import { formatCurrency } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { ResilientImage } from '../components/ResilientImage';

export function CartView() {
  const {
    cart,
    cartSubtotal,
    shippingFee,
    estimatedTax,
    cartTotal,
    getProductById,
    updateCartQty,
    removeFromCart,
    navigate,
  } = useStore();

  const amountForFreeShipping = Math.max(0, 999 - cartSubtotal);

  return (
    <div className="max-w-[1240px] mx-auto px-5">
      <div className="pt-7 pb-[18px]">
        <h1 className="text-[1.75rem] font-extrabold text-[#070B12]">
          Shopping Cart
        </h1>
      </div>

      {cart.length === 0 ? (
        <div className="text-center py-14 px-6 bg-white border border-[#E2E8F0] rounded-2xl mb-14">
          <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-[#EFF6FF] text-[#0066FF] flex items-center justify-center">
            <ShoppingBag className="w-7 h-7" />
          </div>
          <h2 className="text-[1.4rem] font-bold mb-2 text-[#070B12]">
            Your shopping cart is empty
          </h2>
          <p className="text-[#475569] mb-5">
            Explore our electronics, home furniture, laptops, mobiles, shoes, and bags to get started.
          </p>
          <button
            type="button"
            onClick={() => navigate({ page: 'products' })}
            className="inline-flex items-center justify-center py-3 px-6 rounded-lg font-semibold text-[0.95rem] bg-[linear-gradient(135deg,#0284C7_0%,#0055FF_100%)] hover:brightness-110 text-white cursor-pointer shadow-[0_4px_14px_rgba(0,102,255,0.25)]"
          >
            Browse Products
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-7 items-start pb-14">
          {/* Cart Items Panel */}
          <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 shadow-[0_1px_3px_rgba(15,23,42,0.06)]">
            {cart.map((item) => {
              const product = getProductById(item.productId);
              if (!product) return null;

              return (
                <div
                  key={item.productId}
                  className="grid grid-cols-[76px_1fr] md:grid-cols-[96px_1fr_auto] gap-[18px] items-center py-[18px] border-b border-[#E2E8F0] last:border-b-0"
                >
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'product', slug: product.slug })}
                    className="w-[76px] h-[76px] md:w-24 md:h-24 bg-[#F8FAFC] border border-[#E2E8F0] rounded-[10px] p-2 flex items-center justify-center cursor-pointer"
                  >
                    <ResilientImage
                      src={product.imageUrl}
                      alt={product.name}
                      className="w-full h-full object-contain"
                    />
                  </button>

                  <div>
                    <div className="text-[0.75rem] font-bold uppercase tracking-[0.04em] text-[#0066FF] mb-1">
                      {product.categoryName}
                    </div>
                    <button
                      type="button"
                      onClick={() => navigate({ page: 'product', slug: product.slug })}
                      className="text-left font-bold text-[1.02rem] text-[#070B12] hover:text-[#0066FF] cursor-pointer transition-colors"
                    >
                      {product.name}
                    </button>
                    <div className="text-[0.9rem] text-[#475569] mt-1 tabular-nums">
                      Unit price: {formatCurrency(product.price)}
                    </div>
                  </div>

                  <div className="col-span-2 md:col-span-1 flex items-center justify-between md:justify-end gap-4">
                    <div className="inline-flex items-center border border-[#E2E8F0] rounded-lg overflow-hidden bg-white">
                      <button
                        type="button"
                        onClick={() => updateCartQty(product.id, item.quantity - 1)}
                        aria-label={`Decrease ${product.name} quantity`}
                        className="w-8 h-9 border-none bg-[#F1F5F9] hover:bg-[#E2E8F0] font-bold cursor-pointer"
                      >
                        −
                      </button>
                      <span className="w-10 text-center font-bold text-[0.9rem] tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateCartQty(product.id, item.quantity + 1)}
                        aria-label={`Increase ${product.name} quantity`}
                        className="w-8 h-9 border-none bg-[#F1F5F9] hover:bg-[#E2E8F0] font-bold cursor-pointer"
                      >
                        +
                      </button>
                    </div>

                    <div className="font-extrabold text-[1.05rem] text-[#070B12] min-w-[92px] text-right tabular-nums">
                      {formatCurrency(product.price * item.quantity)}
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromCart(product.id)}
                      aria-label={`Remove ${product.name}`}
                      className="p-2 rounded-lg text-[#EF4444] hover:bg-[#FEF2F2] border border-transparent hover:border-[#FECACA] transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Summary Panel */}
          <aside className="bg-white border border-[#E2E8F0] rounded-xl p-6 shadow-[0_1px_3px_rgba(15,23,42,0.06)]">
            <h2 className="text-[1.2rem] font-extrabold text-[#070B12] mb-4">
              Order Summary
            </h2>

            {amountForFreeShipping > 0 ? (
              <div className="bg-[#EFF6FF] border border-[#BFDBFE] text-[#1E40AF] text-[0.86rem] rounded-lg py-2.5 px-3.5 mb-4">
                Add <strong className="tabular-nums">{formatCurrency(amountForFreeShipping)}</strong> more to qualify for Free Express Shipping.
              </div>
            ) : (
              <div className="bg-[#ECFDF5] border border-[#A7F3D0] text-[#065F46] text-[0.86rem] font-medium rounded-lg py-2.5 px-3.5 mb-4">
                Your order qualifies for Free Express Shipping across India!
              </div>
            )}

            <div className="flex justify-between py-2.5 text-[0.95rem] text-[#475569]">
              <span>Subtotal</span>
              <span className="font-semibold text-[#070B12] tabular-nums">
                {formatCurrency(cartSubtotal)}
              </span>
            </div>

            <div className="flex justify-between py-2.5 text-[0.95rem] text-[#475569]">
              <span>Express Shipping</span>
              <span className="font-semibold text-[#070B12] tabular-nums">
                {shippingFee === 0 ? 'FREE' : formatCurrency(shippingFee)}
              </span>
            </div>

            <div className="flex justify-between py-2.5 text-[0.95rem] text-[#475569]">
              <span>GST (18%)</span>
              <span className="font-semibold text-[#070B12] tabular-nums">
                {formatCurrency(estimatedTax)}
              </span>
            </div>

            <div className="flex justify-between border-t-2 border-[#E2E8F0] mt-2.5 pt-3.5 text-[1.2rem] font-extrabold text-[#070B12]">
              <span>Total</span>
              <span className="tabular-nums">{formatCurrency(cartTotal)}</span>
            </div>

            <div className="flex flex-col gap-2.5 mt-5">
              <button
                type="button"
                onClick={() => navigate({ page: 'checkout' })}
                className="w-full py-3.5 px-5 rounded-lg font-semibold text-[1rem] bg-[linear-gradient(135deg,#0284C7_0%,#0055FF_100%)] hover:brightness-110 text-white transition-all cursor-pointer shadow-[0_4px_14px_rgba(0,102,255,0.25)]"
              >
                Proceed to Checkout
              </button>
              <button
                type="button"
                onClick={() => navigate({ page: 'products' })}
                className="w-full py-2.5 px-5 rounded-lg font-semibold text-[0.92rem] bg-white text-[#070B12] border border-[#E2E8F0] hover:border-[#0066FF] hover:text-[#0066FF] hover:bg-[#EFF6FF] transition-all cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
