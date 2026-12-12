import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronDown,
  LogOut,
  Menu,
  PackageCheck,
  Search,
  ShoppingCart,
  Star,
  User,
  X,
} from 'lucide-react';
import {
  CATEGORIES,
  formatCurrency,
  getDiscountPercentage,
  searchProducts,
} from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { CategorySlug } from '../types/store';
import { HarobaLogo } from './HarobaLogo';
import { ResilientImage } from './ResilientImage';

export function Header() {
  const { route, navigate, cartCount, user, logout } = useStore();
  const [searchValue, setSearchValue] = useState(
    route.page === 'products' && route.query ? route.query : ''
  );
  const [searchFocused, setSearchFocused] = useState(false);
  const [menuOpen, setMenuOpen] = useState(true);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (route.page === 'products') {
      setSearchValue(route.query || '');
    } else if (route.page === 'home') {
      setSearchValue('');
    }
  }, [route]);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target as Node)
      ) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const liveMatches = useMemo(() => {
    const trimmed = searchValue.trim();
    if (!trimmed) return [];
    return searchProducts(trimmed);
  }, [searchValue]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchValue.trim();
    setSearchFocused(false);
    setMobileDrawerOpen(false);
    navigate({ page: 'products', query: trimmed || undefined });
  };

  const handleCategoryClick = (slug?: CategorySlug) => {
    setDropdownOpen(false);
    setMobileDrawerOpen(false);
    navigate({ page: 'products', category: slug });
  };

  const handleMenuToggle = () => {
    if (window.innerWidth < 768) {
      setMobileDrawerOpen((prev) => !prev);
    } else {
      setMenuOpen((prev) => !prev);
    }
  };

  const isNavActive = (key: string) => {
    if (key === 'home') return route.page === 'home';
    if (key === 'products') return route.page === 'products' && !route.offersOnly && !route.category;
    if (key === 'offers') return route.page === 'products' && Boolean(route.offersOnly);
    if (key === 'about') return route.page === 'about';
    if (key === 'contact') return route.page === 'contact';
    return false;
  };

  const showSuggestions = searchFocused && searchValue.trim().length > 0;

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-[linear-gradient(90deg,#05080F_0%,#0369A1_50%,#05080F_100%)] text-[#E2E8F0] text-[0.82rem] text-center py-[7px] px-4 tracking-[0.01em] border-b border-[#38BDF8]/15">
        Free Express Shipping across India on orders over{' '}
        <strong className="text-[#38BDF8] font-bold">₹999</strong>
        {' • '}
        UPI, Cash on Delivery &amp; Easy 7-Day Returns
      </div>

      {/* Main Sticky Header */}
      <header className="bg-[#070B12] text-white sticky top-0 z-50 shadow-[0_4px_20px_rgba(7,11,18,0.32)] border-b border-white/8">
        <div className="max-w-[1240px] mx-auto px-5">
          <div className="flex flex-wrap md:flex-nowrap items-center justify-between gap-4 md:gap-5 py-3.5">
            {/* Custom Brand Logo */}
            <button
              type="button"
              onClick={() => navigate({ page: 'home' })}
              className="cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8] rounded-lg"
            >
              <HarobaLogo />
            </button>

            {/* Search Bar + Instant Product Results Dropdown */}
            <div
              ref={searchContainerRef}
              className="order-3 md:order-2 relative flex-1 basis-full md:basis-auto max-w-full md:max-w-[540px]"
            >
              <form
                onSubmit={handleSearchSubmit}
                role="search"
                className="flex items-center bg-white rounded-[10px] overflow-hidden border-2 border-transparent focus-within:border-[#00B4FF] transition-colors"
              >
                <input
                  type="search"
                  value={searchValue}
                  onFocus={() => setSearchFocused(true)}
                  onKeyDown={(e) => {
                    if (e.key === 'Escape') setSearchFocused(false);
                  }}
                  onChange={(e) => {
                    setSearchValue(e.target.value);
                    setSearchFocused(true);
                  }}
                  placeholder="Search products (e.g. Sofa, AeroBook, Headphones, Shoes)..."
                  aria-label="Search products"
                  className="flex-1 border-none outline-none py-2.5 px-3.5 text-[0.94rem] text-[#070B12] bg-transparent placeholder:text-slate-400"
                />
                <button
                  type="submit"
                  className="bg-[linear-gradient(135deg,#0284C7_0%,#0055FF_100%)] hover:brightness-110 text-white border-none py-2.5 px-[18px] font-semibold text-[0.9rem] cursor-pointer inline-flex items-center gap-1.5 transition-all whitespace-nowrap shrink-0"
                >
                  <Search className="w-4 h-4" strokeWidth={2.5} />
                  <span>Search</span>
                </button>
              </form>

              {showSuggestions && (
                <div className="absolute left-0 right-0 top-[calc(100%+6px)] bg-white text-[#070B12] rounded-xl shadow-[0_18px_40px_rgba(7,11,18,0.22)] border border-[#E2E8F0] overflow-hidden z-50">
                  {liveMatches.length === 0 ? (
                    <div className="px-4 py-4 text-[0.88rem] text-[#64748B] text-center">
                      No products matched &ldquo;{searchValue.trim()}&rdquo;.
                    </div>
                  ) : (
                    <>
                      <div className="px-3.5 py-2 bg-[#F4F8FC] border-b border-[#E2E8F0] flex items-center justify-between text-[0.76rem] font-bold uppercase tracking-[0.04em] text-[#64748B]">
                        <span>Matching Products</span>
                        <span className="tabular-nums">{liveMatches.length} found</span>
                      </div>
                      <ul className="divide-y divide-[#F1F5F9] max-h-[340px] overflow-y-auto">
                        {liveMatches.slice(0, 6).map((item) => {
                          const discount = getDiscountPercentage(item.price, item.originalPrice);
                          return (
                            <li key={item.id}>
                              <button
                                type="button"
                                onClick={() => {
                                  setSearchFocused(false);
                                  setMobileDrawerOpen(false);
                                  navigate({ page: 'product', slug: item.slug });
                                }}
                                className="w-full flex items-center gap-3 px-3.5 py-2.5 hover:bg-[#F0F9FF] transition-colors text-left cursor-pointer"
                              >
                                <div className="w-11 h-11 rounded-lg bg-[#F4F8FC] overflow-hidden shrink-0 border border-[#E2E8F0]">
                                  <ResilientImage
                                    src={item.imageUrl}
                                    alt={item.name}
                                    className="w-full h-full object-cover"
                                  />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <div className="text-[0.88rem] font-semibold text-[#070B12] truncate">
                                    {item.name}
                                  </div>
                                  <div className="flex items-center gap-2 text-[0.78rem] text-[#64748B]">
                                    <span className="inline-flex items-center gap-0.5 text-[#0284C7] font-semibold tabular-nums">
                                      <Star className="w-3 h-3 fill-[#00B4FF] text-[#00B4FF]" />
                                      {item.rating.toFixed(1)}
                                    </span>
                                    {discount > 0 && (
                                      <span className="font-bold text-[#0066FF]">
                                        {discount}% OFF
                                      </span>
                                    )}
                                  </div>
                                </div>
                                <div className="text-[0.9rem] font-extrabold text-[#070B12] tabular-nums shrink-0">
                                  {formatCurrency(item.price)}
                                </div>
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                      <button
                        type="button"
                        onClick={() => {
                          setSearchFocused(false);
                          setMobileDrawerOpen(false);
                          navigate({ page: 'products', query: searchValue.trim() });
                        }}
                        className="w-full py-2.5 px-4 bg-[#F0F9FF] hover:bg-[#E0F2FE] text-[#0066FF] text-[0.84rem] font-bold text-center border-t border-[#E2E8F0] transition-colors cursor-pointer"
                      >
                        Show all {liveMatches.length} matching products on page →
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>

            {/* Header Actions — Menu & Cart Icons Interchanged (Menu before Cart) */}
            <div className="order-2 md:order-3 flex items-center gap-2.5 md:gap-3 shrink-0">
              {user ? (
                <>
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'orders' })}
                    className="hidden sm:inline-flex items-center gap-1.5 py-2 px-3.5 rounded-lg text-[0.88rem] font-semibold text-[#E2E8F0] border border-white/20 hover:bg-white/10 hover:text-white transition-all cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <User className="w-4 h-4" />
                    <span className="max-w-[110px] truncate">{user.name}</span>
                  </button>
                  <button
                    type="button"
                    onClick={logout}
                    title="Sign out"
                    aria-label="Sign out"
                    className="hidden sm:inline-flex items-center gap-1.5 py-2 px-3 rounded-lg text-[0.88rem] font-semibold text-[#CBD5E1] border border-white/15 hover:bg-white/10 hover:text-white transition-all cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'login' })}
                    className="hidden sm:inline-flex items-center gap-1.5 py-2 px-3.5 rounded-lg text-[0.88rem] font-semibold text-[#E2E8F0] border border-white/22 hover:bg-white/10 hover:text-white transition-all cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Login
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'register' })}
                    className="hidden sm:inline-flex items-center gap-1.5 py-2 px-3.5 rounded-lg text-[0.88rem] font-semibold bg-[linear-gradient(135deg,#0284C7_0%,#0055FF_100%)] hover:brightness-110 text-white transition-all cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Register
                  </button>
                </>
              )}

              {/* Interchanged Position: Menu Icon Button placed before Cart */}
              <button
                type="button"
                onClick={handleMenuToggle}
                aria-label="Toggle Navigation Menu"
                aria-expanded={menuOpen || mobileDrawerOpen}
                className="inline-flex items-center justify-center gap-1.5 bg-[#111827] hover:bg-[#1F2937] border border-white/15 text-white py-2 px-2.5 rounded-lg cursor-pointer transition-colors shrink-0"
              >
                {mobileDrawerOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
                <span className="hidden lg:inline text-[0.86rem] font-semibold">Menu</span>
              </button>

              {/* Interchanged Position: Cart Button at Far Right */}
              <button
                type="button"
                onClick={() => navigate({ page: 'cart' })}
                aria-label={`Shopping Cart with ${cartCount} items`}
                className="relative inline-flex items-center gap-2 py-2 px-3.5 bg-[#111827] hover:bg-[#1F2937] border border-white/15 rounded-lg text-white font-semibold text-[0.9rem] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <ShoppingCart className="w-[18px] h-[18px]" strokeWidth={2.2} />
                <span>Cart</span>
                <span className="bg-[linear-gradient(135deg,#00B4FF_0%,#0066FF_100%)] text-white text-[0.74rem] font-bold min-w-[22px] h-[22px] px-1.5 rounded-full inline-flex items-center justify-center tabular-nums">
                  {cartCount}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Secondary Navigation Bar */}
        <nav
          aria-label="Primary Navigation"
          className={`bg-[#0E1525] border-t border-white/8 ${
            mobileDrawerOpen ? 'block' : 'hidden'
          } ${menuOpen ? 'md:block' : 'md:hidden'}`}
        >
          <div className="max-w-[1240px] mx-auto px-5 py-2 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            <ul className="flex flex-col md:flex-row md:items-center gap-1.5 list-none">
              <li>
                <button
                  type="button"
                  onClick={() => {
                    navigate({ page: 'home' });
                    setMobileDrawerOpen(false);
                  }}
                  className={`w-full md:w-auto text-left inline-block py-1.5 px-3 text-[0.88rem] font-medium rounded-md transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                    isNavActive('home')
                      ? 'text-white bg-white/10'
                      : 'text-[#CBD5E1] hover:text-white hover:bg-white/10'
                  }`}
                >
                  Home
                </button>
              </li>

              <li>
                <button
                  type="button"
                  onClick={() => {
                    navigate({ page: 'products' });
                    setMobileDrawerOpen(false);
                  }}
                  className={`w-full md:w-auto text-left inline-block py-1.5 px-3 text-[0.88rem] font-medium rounded-md transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                    isNavActive('products')
                      ? 'text-white bg-white/10'
                      : 'text-[#CBD5E1] hover:text-white hover:bg-white/10'
                  }`}
                >
                  Products
                </button>
              </li>

              {/* Categories Dropdown */}
              <li
                className="relative"
                onMouseEnter={() => setDropdownOpen(true)}
                onMouseLeave={() => setDropdownOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => setDropdownOpen((prev) => !prev)}
                  aria-expanded={dropdownOpen}
                  className="w-full md:w-auto text-left inline-flex items-center justify-between md:justify-start gap-1 py-1.5 px-3 text-[0.88rem] font-medium text-[#CBD5E1] hover:text-white hover:bg-white/10 rounded-md transition-all cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Categories</span>
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>

                {dropdownOpen && (
                  <div className="md:absolute md:top-full md:left-0 md:min-w-[220px] bg-white text-[#070B12] rounded-xl shadow-[0_16px_40px_rgba(7,11,18,0.14)] border border-[#E2E8F0] p-2 z-50 mt-1 md:mt-0">
                    <button
                      type="button"
                      onClick={() => handleCategoryClick(undefined)}
                      className="w-full text-left block py-2 px-3 text-[#070B12] hover:bg-[#F0F9FF] hover:text-[#0066FF] rounded-md text-[0.88rem] font-medium transition-colors cursor-pointer"
                    >
                      All Categories
                    </button>
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat.slug}
                        type="button"
                        onClick={() => handleCategoryClick(cat.slug)}
                        className="w-full text-left block py-2 px-3 text-[#070B12] hover:bg-[#F0F9FF] hover:text-[#0066FF] rounded-md text-[0.88rem] transition-colors cursor-pointer"
                      >
                        {cat.name}
                      </button>
                    ))}
                  </div>
                )}
              </li>

              <li>
                <button
                  type="button"
                  onClick={() => {
                    navigate({ page: 'products', offersOnly: true });
                    setMobileDrawerOpen(false);
                  }}
                  className={`w-full md:w-auto text-left inline-block py-1.5 px-3 text-[0.88rem] font-medium rounded-md transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                    isNavActive('offers')
                      ? 'text-white bg-white/10'
                      : 'text-[#CBD5E1] hover:text-white hover:bg-white/10'
                  }`}
                >
                  Special Offers
                </button>
              </li>

              <li>
                <button
                  type="button"
                  onClick={() => {
                    navigate({ page: 'about' });
                    setMobileDrawerOpen(false);
                  }}
                  className={`w-full md:w-auto text-left inline-block py-1.5 px-3 text-[0.88rem] font-medium rounded-md transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                    isNavActive('about')
                      ? 'text-white bg-white/10'
                      : 'text-[#CBD5E1] hover:text-white hover:bg-white/10'
                  }`}
                >
                  About
                </button>
              </li>

              <li>
                <button
                  type="button"
                  onClick={() => {
                    navigate({ page: 'contact' });
                    setMobileDrawerOpen(false);
                  }}
                  className={`w-full md:w-auto text-left inline-block py-1.5 px-3 text-[0.88rem] font-medium rounded-md transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                    isNavActive('contact')
                      ? 'text-white bg-white/10'
                      : 'text-[#CBD5E1] hover:text-white hover:bg-white/10'
                  }`}
                >
                  Contact
                </button>
              </li>

              {/* Mobile-only account links */}
              <li className="sm:hidden pt-2 mt-2 border-t border-white/10 flex items-center gap-2">
                {user ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        navigate({ page: 'orders' });
                        setMobileDrawerOpen(false);
                      }}
                      className="flex-1 py-2 px-3 rounded-lg text-[0.86rem] font-semibold bg-white/10 text-white text-center cursor-pointer"
                    >
                      {user.name} (Orders)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        logout();
                        setMobileDrawerOpen(false);
                      }}
                      className="py-2 px-3 rounded-lg text-[0.86rem] font-semibold border border-white/20 text-white cursor-pointer"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        navigate({ page: 'login' });
                        setMobileDrawerOpen(false);
                      }}
                      className="flex-1 py-2 px-3 rounded-lg text-[0.86rem] font-semibold border border-white/20 text-white text-center cursor-pointer"
                    >
                      Login
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        navigate({ page: 'register' });
                        setMobileDrawerOpen(false);
                      }}
                      className="flex-1 py-2 px-3 rounded-lg text-[0.86rem] font-semibold bg-[linear-gradient(135deg,#0284C7_0%,#0055FF_100%)] text-white text-center cursor-pointer"
                    >
                      Register
                    </button>
                  </>
                )}
              </li>
            </ul>

            <button
              type="button"
              onClick={() => {
                navigate({ page: 'orders' });
                setMobileDrawerOpen(false);
              }}
              className="hidden md:inline-flex items-center gap-1.5 text-[0.84rem] font-medium text-[#CBD5E1] hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <PackageCheck className="w-4 h-4 text-[#38BDF8]" />
              <span>Track Orders</span>
            </button>
          </div>
        </nav>
      </header>
    </>
  );
}
