import React, { useState, useMemo, useEffect, useCallback, useRef } from 'react';
import { t } from './i18n';
import { categories, brands } from './data/products';
import { useApp } from './store/AppContext';
import { getCuratedProductImage } from './data/productImages';
import AboutSection from './components/AboutSection';
import SupportModal from './components/SupportModal';
import AdminPanel from './components/AdminPanel';

/* ═════════════════════════════════════════════════════
   SVG ICONS
   ═════════════════════════════════════════════════════ */
const SearchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);
const CartIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
  </svg>
);
const ChevronRight = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="9 18 15 12 9 6" /></svg>
);
const StarIcon = ({ filled = true, half = false }) => {
  if (half) return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#FFD700" strokeWidth="1.5">
      <defs><linearGradient id="halfStar"><stop offset="50%" stopColor="#FFD700" /><stop offset="50%" stopColor="transparent" /></linearGradient></defs>
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" fill="url(#halfStar)" stroke="#FFD700" strokeWidth="1.5" />
    </svg>
  );
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill={filled ? "#FFD700" : "none"} stroke="#FFD700" strokeWidth="1.5">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
};
const MenuIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" /></svg>
);
const CloseIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
);
const PhoneIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
);
const MailIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
);
const YoutubeIcon = () => (<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" /></svg>);
const TwitterIcon = () => (<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>);
const LinkedInIcon = () => (<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>);
const FreeShippingIcon = () => (
  <svg width="36" height="36" viewBox="0 0 64 64" fill="none">
    <rect x="2" y="14" width="40" height="28" rx="4" stroke="currentColor" strokeWidth="2.5" fill="none" />
    <path d="M42 26h8l8 8v8h-6" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="14" cy="46" r="6" stroke="currentColor" strokeWidth="2.5" fill="none" />
    <circle cx="40" cy="46" r="6" stroke="currentColor" strokeWidth="2.5" fill="none" />
    <path d="M14 46h26" stroke="currentColor" strokeWidth="2.5" />
    <path d="M34 26v-8H4" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M28 34l4 4 8-10" stroke="#00CED1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const EasyReturnsIcon = () => (
  <svg width="36" height="36" viewBox="0 0 64 64" fill="none">
    <path d="M8 36c0-13.255 10.745-24 24-24s24 10.745 24 24-10.745 24-24 24" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    <path d="M8 36h16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M18 28l-6 8 6 8" stroke="#00CED1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M46 34l-6 6-6-6" stroke="#00CED1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M40 40v-8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);
const QualifiedSupportIcon = () => (
  <svg width="36" height="36" viewBox="0 0 64 64" fill="none">
    <circle cx="32" cy="32" r="26" stroke="currentColor" strokeWidth="2.5" fill="none" />
    <path d="M24 42V26l8-4 8 4v16" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M24 34h16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    <circle cx="32" cy="28" r="3" fill="#00CED1" />
    <path d="M28 38l4-2 4 2" stroke="#00CED1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const GridIcon = () => (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /></svg>);
const TrashIcon = () => (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polyline points="3 6 5 6 21 6" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /></svg>);
const AdminIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="7" height="7" />
  </svg>
);

/* ═════════════════════════════════════════════════════
   STAR RATING
   ═════════════════════════════════════════════════════ */
const StarRating = ({ rating }) => (
  <div className="flex gap-0.5">
    {[1, 2, 3, 4, 5].map(s => (
      <StarIcon key={s} filled={s <= Math.floor(rating)} half={s === Math.ceil(rating) && rating % 1 !== 0} />
    ))}
  </div>
);

/* ═════════════════════════════════════════════════════
   PRODUCT CARD
   ═════════════════════════════════════════════════════ */
const ProductCard = ({ product, lang, onAddToCart }) => {
  const [imgError, setImgError] = useState(false);
  const discount = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0;
  const curatedImage = getCuratedProductImage(product);

  return (
    <div className="group bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col">
      {/* Image */}
      <div className="relative bg-gradient-to-br from-gray-50 to-gray-100 p-4 flex items-center justify-center h-44 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-white/40 to-transparent pointer-events-none z-10" />
        {!imgError ? (
          <img
            src={curatedImage}
            alt={product.name[lang]}
            className="max-h-36 max-w-full object-contain transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="text-5xl opacity-30 select-none">
              {product.category === 'iphone' ? '📱' : product.category === 'samsung' ? '📱' : product.category === 'redmi' ? '📱' : product.category === 'honor' ? '📱' : product.category === 'airpods' ? '🎧' : product.category === 'speakers' ? '🔊' : '🖱️'}
            </div>
          </div>
        )}
        {discount > 0 && (
          <div className="absolute top-3 right-3 bg-gradient-to-r from-red-500 to-rose-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-full z-20 shadow-lg">
            -{discount}%
          </div>
        )}
        {product.rating >= 5 && (
          <div className="absolute top-3 left-3 bg-yellow-400 text-yellow-900 text-[10px] font-bold px-2 py-0.5 rounded-full z-20 shadow-lg flex items-center gap-1">
            <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
            TOP
          </div>
        )}
      </div>
      {/* Info */}
      <div className="p-3.5 flex flex-col flex-1">
        <div className="text-[10px] font-semibold uppercase tracking-wider text-gray-400 mb-1">
          {brands.find(b => b.id === product.brand)?.name || product.brand}
        </div>
        <h4 className="font-bold text-sm text-[#003366] mb-1 leading-tight line-clamp-2">{product.name[lang]}</h4>
        <p className="text-[11px] text-gray-400 mb-2 flex-1">{product.specs[lang]}</p>
        <StarRating rating={product.rating} />
        <div className="flex items-center gap-2 mt-2 mb-3">
          <span className="text-lg font-extrabold text-[#00CED1]">${product.price}</span>
          {product.oldPrice && <span className="text-xs text-gray-400 line-through">${product.oldPrice}</span>}
        </div>
        <button
          type="button"
          onClick={() => onAddToCart(product)}
          className="w-full bg-[#00CED1] hover:bg-[#00B8BF] text-white text-xs font-bold py-2.5 rounded-xl transition-all duration-200 active:scale-95 shadow-md shadow-[#00CED1]/20 flex items-center justify-center gap-1.5"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" /><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" /></svg>
          {t(lang, 'product.add')}
        </button>
      </div>
    </div>
  );
};

/* ═════════════════════════════════════════════════════
   LANGUAGE SWITCHER
   ═════════════════════════════════════════════════════ */
const languages = [
  { code: 'en', flag: '🇬🇧', label: 'English' },
  { code: 'ru', flag: '🇷🇺', label: 'Русский' },
  { code: 'uz', flag: '🇺🇿', label: "O'zbek" },
];

const LanguageSwitcher = ({ lang, setLang, isOpen, setIsOpen }) => {
  const current = languages.find(l => l.code === lang);
  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-gray-50 hover:bg-gray-100 border border-gray-200 transition-all text-xs"
      >
        <span className="text-base">{current?.flag}</span>
        <span className="font-medium text-gray-700 hidden sm:inline">{current?.label}</span>
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className={`transition-transform ${isOpen ? 'rotate-180' : ''}`}><polyline points="6 9 12 15 18 9" /></svg>
      </button>
      {isOpen && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setIsOpen(false)} />
          <div className="absolute top-full right-0 mt-1 bg-white rounded-xl shadow-2xl border border-gray-100 py-1.5 z-20 min-w-[130px] overflow-hidden">
            {languages.map(l => (
              <button
                key={l.code}
                type="button"
                onClick={() => { setLang(l.code); setIsOpen(false); }}
                className={`w-full flex items-center gap-2.5 px-3.5 py-2 text-xs transition-all hover:bg-gray-50 ${lang === l.code ? 'text-[#00CED1] font-bold bg-[#00CED1]/5' : 'text-gray-700'}`}
              >
                <span className="text-base">{l.flag}</span>
                <span>{l.label}</span>
                {lang === l.code && (
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#00CED1" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="ml-auto"><polyline points="20 6 9 17 4 12" /></svg>
                )}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

/* ═════════════════════════════════════════════════════
   CIRCUIT BACKGROUND
   ═════════════════════════════════════════════════════ */
const CircuitBackground = () => (
  <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
    <svg className="absolute w-full h-full opacity-20" viewBox="0 0 800 1200" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="cg1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00CED1" stopOpacity="0.6" />
          <stop offset="50%" stopColor="#4169E1" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#00CED1" stopOpacity="0.2" />
        </linearGradient>
        <linearGradient id="cg2" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#4169E1" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#00CED1" stopOpacity="0.3" />
        </linearGradient>
        <filter id="ng"><feGaussianBlur stdDeviation="3" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
      </defs>
      <line x1="-50" y1="80" x2="300" y2="80" stroke="url(#cg1)" strokeWidth="1.5" filter="url(#ng)" className="circuit-line" />
      <line x1="200" y1="80" x2="200" y2="160" stroke="url(#cg2)" strokeWidth="1.5" filter="url(#ng)" className="circuit-line" />
      <line x1="200" y1="160" x2="500" y2="160" stroke="url(#cg1)" strokeWidth="1.5" filter="url(#ng)" className="circuit-line" />
      <line x1="600" y1="60" x2="850" y2="60" stroke="url(#cg2)" strokeWidth="1.2" filter="url(#ng)" className="circuit-line" />
      <line x1="700" y1="60" x2="700" y2="180" stroke="url(#cg1)" strokeWidth="1.5" filter="url(#ng)" className="circuit-line" />
      <line x1="50" y1="350" x2="350" y2="350" stroke="url(#cg2)" strokeWidth="1.2" filter="url(#ng)" className="circuit-line" />
      <line x1="350" y1="350" x2="350" y2="480" stroke="url(#cg1)" strokeWidth="1.5" filter="url(#ng)" className="circuit-line" />
      <line x1="350" y1="480" x2="650" y2="480" stroke="url(#cg2)" strokeWidth="1" filter="url(#ng)" className="circuit-line" />
      <line x1="550" y1="320" x2="800" y2="320" stroke="url(#cg1)" strokeWidth="1.5" filter="url(#ng)" className="circuit-line" />
      <line x1="100" y1="550" x2="400" y2="550" stroke="url(#cg2)" strokeWidth="1" filter="url(#ng)" className="circuit-line" />
      <line x1="600" y1="580" x2="850" y2="580" stroke="url(#cg1)" strokeWidth="1.2" filter="url(#ng)" className="circuit-line" />
      <line x1="250" y1="720" x2="550" y2="720" stroke="url(#cg2)" strokeWidth="1" filter="url(#ng)" className="circuit-line" />
      <line x1="100" y1="880" x2="400" y2="880" stroke="url(#cg1)" strokeWidth="1" filter="url(#ng)" className="circuit-line" />
      <line x1="550" y1="850" x2="800" y2="850" stroke="url(#cg2)" strokeWidth="1.2" filter="url(#ng)" className="circuit-line" />
      <line x1="150" y1="1020" x2="450" y2="1020" stroke="url(#cg1)" strokeWidth="1.2" filter="url(#ng)" className="circuit-line" />
      <line x1="600" y1="1000" x2="850" y2="1000" stroke="url(#cg2)" strokeWidth="1" filter="url(#ng)" className="circuit-line" />
    </svg>
    <div className="absolute top-1/4 -left-10 w-40 h-40 rounded-full bg-[#00CED1]/8 blur-3xl animate-pulse" />
    <div className="absolute top-1/3 right-0 w-36 h-36 rounded-full bg-[#4169E1]/8 blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
    <div className="absolute bottom-1/3 left-1/3 w-48 h-48 rounded-full bg-[#00CED1]/5 blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
  </div>
);

/* ═════════════════════════════════════════════════════
   CART SIDEBAR
   ═════════════════════════════════════════════════════ */
const CartItemImg = ({ src, alt }) => {
  const [error, setError] = useState(false);
  return error ? (
    <span className="text-2xl">📱</span>
  ) : (
    <img src={src} alt={alt} className="max-h-12 max-w-full object-contain" onError={() => setError(true)} />
  );
};

const CartSidebar = ({ cart, setCart, lang, isOpen, setIsOpen, onCheckout }) => {
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const count = cart.reduce((sum, item) => sum + item.qty, 0);

  const updateQty = (id, delta) => {
    setCart(prev => prev.map(item => item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item));
  };
  const removeItem = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  return (
    <>
      {isOpen && <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50" onClick={() => setIsOpen(false)} />}
      <div className={`fixed top-0 right-0 h-full w-full max-w-sm bg-white shadow-2xl z-50 transform transition-transform duration-300 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <CartIcon />
              <span className="font-bold text-[#003366] text-base">{lang === 'en' ? 'Shopping Cart' : lang === 'ru' ? 'Корзина' : "Savat"}</span>
              {count > 0 && <span className="w-5 h-5 rounded-full bg-[#00CED1] text-white text-[10px] font-bold flex items-center justify-center">{count}</span>}
            </div>
            <button type="button" onClick={() => setIsOpen(false)} className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"><CloseIcon /></button>
          </div>

          {/* Items */}
          <div className="flex-1 overflow-y-auto px-5 py-3 space-y-3">
            {cart.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-gray-400">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="mb-3 opacity-50">
                  <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                </svg>
                <p className="text-sm font-medium">{t(lang, 'cart.empty')}</p>
                <p className="text-xs mt-1">{t(lang, 'cart.empty.desc')}</p>
              </div>
            ) : (
              cart.map(item => (
                <div key={item.id} className="flex gap-3 p-3 rounded-xl bg-gray-50 border border-gray-100">
                  <div className="w-14 h-14 rounded-lg bg-white flex items-center justify-center flex-shrink-0 overflow-hidden">
                    <CartItemImg src={item.image} alt={item.name[lang]} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h5 className="text-xs font-semibold text-[#003366] truncate">{item.name[lang]}</h5>
                    <p className="text-[11px] text-[#00CED1] font-bold mt-0.5">${item.price}</p>
                    <div className="flex items-center gap-2 mt-1.5">
                      <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                        <button type="button" onClick={() => updateQty(item.id, -1)} className="w-6 h-6 flex items-center justify-center text-xs font-bold text-gray-500 hover:bg-gray-100 transition-colors">−</button>
                        <span className="w-7 text-center text-xs font-semibold text-gray-700">{item.qty}</span>
                        <button type="button" onClick={() => updateQty(item.id, 1)} className="w-6 h-6 flex items-center justify-center text-xs font-bold text-gray-500 hover:bg-gray-100 transition-colors">+</button>
                      </div>
                      <button type="button" onClick={() => removeItem(item.id)} className="p-1 text-gray-400 hover:text-red-500 transition-colors"><TrashIcon /></button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          {cart.length > 0 && (
            <div className="border-t border-gray-100 px-5 py-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600 font-medium">{t(lang, 'cart.total')}:</span>
                <span className="text-xl font-extrabold text-[#003366]">${total.toFixed(2)}</span>
              </div>
              <button
                type="button"
                onClick={onCheckout}
                className="w-full bg-[#003366] hover:bg-[#00254d] text-white font-bold text-sm py-3 rounded-xl transition-all active:scale-95 shadow-lg"
              >
                {t(lang, 'cart.checkout')}
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

/* ═════════════════════════════════════════════════════
   CHECKOUT SUCCESS MODAL
   ═════════════════════════════════════════════════════ */
const CheckoutSuccessModal = ({ isOpen, onClose, lang }) => {
  if (!isOpen) return null;
  return (
    <>
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[60]" onClick={onClose} />
      <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-8 text-center animate-modal-in">
          <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-5 animate-bounce-in">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#22C55E" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-[#003366] mb-3">{t(lang, 'cart.success')}</h3>
          <p className="text-gray-500 text-sm mb-6 leading-relaxed">{t(lang, 'cart.success.desc')}</p>
          <button
            type="button"
            onClick={onClose}
            className="px-8 py-3 bg-[#00CED1] hover:bg-[#00B8BF] text-white font-bold text-sm rounded-xl transition-all active:scale-95 shadow-md shadow-[#00CED1]/20"
          >
            {t(lang, 'support.close')}
          </button>
        </div>
      </div>
    </>
  );
};

/* ═════════════════════════════════════════════════════
   ADMIN LOGIN MODAL
   ═════════════════════════════════════════════════════ */
const AdminLoginModal = ({ isOpen, onClose, onLoginSuccess, lang }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (username === '1373702' && password === '05419') {
      setUsername('');
      setPassword('');
      onLoginSuccess();
    } else {
      setError(
        lang === 'en' ? 'Invalid credentials' :
        lang === 'ru' ? 'Неверный логин или пароль' :
        "Noto'g'ri login yoki parol"
      );
    }
  };

  return (
    <>
      <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-[70]" onClick={onClose} />
      <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden animate-modal-in">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#003366] to-[#001a33] px-6 py-5 text-center">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#00CED1] to-[#4169E1] flex items-center justify-center mx-auto mb-3 shadow-lg shadow-[#00CED1]/30">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round">
                <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="7" height="7" />
              </svg>
            </div>
            <h2 className="text-white font-bold text-lg">
              {lang === 'en' ? 'Admin Access' : lang === 'ru' ? 'Доступ администратора' : "Admin kirish"}
            </h2>
            <p className="text-gray-400 text-xs mt-1">
              {lang === 'en' ? 'Enter your credentials to continue' : lang === 'ru' ? 'Введите данные для входа' : "Kirish uchun ma'lumotlaringizni kiriting"}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                {lang === 'en' ? 'Username' : lang === 'ru' ? 'Имя пользователя' : "Foydalanuvchi nomi"}
              </label>
              <div className="relative">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" className="absolute left-3 top-1/2 -translate-y-1/2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
                </svg>
                <input
                  type="text"
                  value={username}
                  onChange={e => { setUsername(e.target.value); setError(''); }}
                  autoFocus
                  placeholder={lang === 'en' ? 'Enter username' : lang === 'ru' ? 'Введите имя' : "Loginni kiriting"}
                  className="w-full pl-9 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#00CED1]/30 focus:border-[#00CED1] transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                {lang === 'en' ? 'Password' : lang === 'ru' ? 'Пароль' : "Parol"}
              </label>
              <div className="relative">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" className="absolute left-3 top-1/2 -translate-y-1/2">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={e => { setPassword(e.target.value); setError(''); }}
                  placeholder={lang === 'en' ? 'Enter password' : lang === 'ru' ? 'Введите пароль' : "Parolni kiriting"}
                  className="w-full pl-9 pr-11 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#00CED1]/30 focus:border-[#00CED1] transition-all"
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors">
                  {showPassword ? (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                      <line x1="1" y1="1" x2="23" y2="23" />
                    </svg>
                  ) : (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-xl text-xs font-medium text-red-600 animate-shake">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="flex-shrink-0">
                  <circle cx="12" cy="12" r="10" /><line x1="15" y1="9" x2="9" y2="15" /><line x1="9" y1="9" x2="15" y2="15" />
                </svg>
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-[#00CED1] to-[#4169E1] hover:from-[#00B8BF] hover:to-[#3658C9] text-white font-bold text-sm rounded-xl transition-all active:scale-95 shadow-md shadow-[#00CED1]/20 flex items-center justify-center gap-2"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
              {lang === 'en' ? 'Sign In' : lang === 'ru' ? 'Войти' : "Kirish"}
            </button>
          </form>

          {/* Footer hint */}
          <div className="px-6 pb-5 text-center">
            <p className="text-[10px] text-gray-400">
              {lang === 'en' ? 'Hint: Default credentials in source code' : lang === 'ru' ? 'Подсказка: данные по умолчанию в исходном коде' : "Maslahat: standart ma'lumotlar kod ichida"}
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          20%, 60% { transform: translateX(-4px); }
          40%, 80% { transform: translateX(4px); }
        }
        .animate-shake { animation: shake 0.4s ease-in-out; }
      `}</style>
    </>
  );
};

/* ═════════════════════════════════════════════════════
   MAIN APP
   ═════════════════════════════════════════════════════ */
const App = () => {
  const { products, cart, setCart, addToCart, cartCount, setOrders } = useApp();
  const [lang, setLang] = useState('en');
  const [langOpen, setLangOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [cartOpen, setCartOpen] = useState(false);
  const [sortBy, setSortBy] = useState('newest');
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [supportOpen, setSupportOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [adminLoginOpen, setAdminLoginOpen] = useState(false);
  const [adminAuthenticated, setAdminAuthenticated] = useState(false);
  const [checkoutSuccessOpen, setCheckoutSuccessOpen] = useState(false);

  const logoClickRef = useRef(0);
  const logoClickTimerRef = useRef(null);

  const handleLogoClick = (e) => {
    e.preventDefault();
    logoClickRef.current += 1;
    if (logoClickRef.current >= 3) {
      logoClickRef.current = 0;
      clearTimeout(logoClickTimerRef.current);
      setAdminLoginOpen(true);
      return;
    }
    clearTimeout(logoClickTimerRef.current);
    logoClickTimerRef.current = setTimeout(() => { logoClickRef.current = 0; }, 2000);
  };

  const handleOpenAdminLogin = () => {
    setAdminLoginOpen(true);
  };

  const handleAdminLoginSuccess = () => {
    setAdminAuthenticated(true);
    setAdminLoginOpen(false);
    setAdminOpen(true);
  };

  const handleAdminPanelClose = (val) => {
    setAdminOpen(val);
    if (!val) {
      setAdminAuthenticated(false);
    }
  };

  useEffect(() => { document.documentElement.lang = lang; }, [lang]);

  const handleAddToCart = useCallback((product) => {
    addToCart(product);
  }, [addToCart]);

  const handleCheckout = useCallback(() => {
    if (cart.length === 0) return;
    const order = {
      id: Date.now(),
      items: [...cart],
      total: cart.reduce((sum, item) => sum + item.price * item.qty, 0),
      date: new Date().toISOString(),
    };
    setOrders(prev => [...prev, order]);
    setCart([]);
    setCartOpen(false);
    setCheckoutSuccessOpen(true);
  }, [cart, setCart, setOrders]);

  const filteredProducts = useMemo(() => {
    let result = [...products];
    if (activeCategory !== 'all') {
      result = result.filter(p => p.category === activeCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p =>
        p.name.en.toLowerCase().includes(q) ||
        p.name.ru.toLowerCase().includes(q) ||
        p.name.uz.toLowerCase().includes(q) ||
        (p.brand || '').toLowerCase().includes(q) ||
        p.specs.en.toLowerCase().includes(q)
      );
    }
    switch (sortBy) {
      case 'price-low': result.sort((a, b) => a.price - b.price); break;
      case 'price-high': result.sort((a, b) => b.price - a.price); break;
      case 'rating': result.sort((a, b) => b.rating - a.rating); break;
      default: result.sort((a, b) => a.id < b.id ? 1 : -1); break;
    }
    return result;
  }, [activeCategory, searchQuery, sortBy, products]);

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans overflow-x-hidden relative">
      <CircuitBackground />

      {/* ═══ TOP HEADER ═══ */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-100/80 shadow-sm">
        <div className="flex items-center justify-between px-4 md:px-6 py-3 max-w-[1440px] mx-auto">
          <div className="flex items-center gap-4">
            {/* Mobile Menu Trigger */}
            <button type="button" onClick={() => setShowMobileMenu(!showMobileMenu)} className="md:hidden p-1.5 text-gray-600 hover:text-[#00CED1] transition-colors">
              <MenuIcon />
            </button>
            {/* Logo - click 3 times for admin login */}
            <button type="button" onClick={handleLogoClick} className="flex items-center gap-1.5 flex-shrink-0 cursor-pointer group">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#00CED1] to-[#003366] flex items-center justify-center shadow-md shadow-[#00CED1]/20 group-hover:shadow-lg group-hover:shadow-[#00CED1]/30 transition-all">
                <span className="text-white text-xs font-bold">SZ</span>
              </div>
              <span className="text-base font-bold text-[#003366] tracking-tight">SMART<span className="text-[#00CED1]">ZONE</span></span>
            </button>
            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-5 ml-6">
              <a href="#" className="text-sm font-medium text-[#003366] hover:text-[#00CED1] transition-colors">{t(lang, 'nav.home')}</a>
              <button type="button" onClick={() => { setActiveCategory('all'); window.scrollTo({ top: document.getElementById('products')?.offsetTop - 80, behavior: 'smooth' }); }} className="text-sm font-medium text-gray-500 hover:text-[#00CED1] transition-colors">{t(lang, 'nav.products')}</button>
              <button type="button" onClick={() => { document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }); }} className="text-sm font-medium text-gray-500 hover:text-[#00CED1] transition-colors">{t(lang, 'nav.about')}</button>
              <button type="button" onClick={() => setSupportOpen(true)} className="text-sm font-medium text-gray-500 hover:text-[#00CED1] transition-colors">{t(lang, 'nav.support')}</button>
              <button type="button" onClick={handleOpenAdminLogin} className="text-sm font-medium text-gray-500 hover:text-[#00CED1] transition-colors flex items-center gap-1">
                <AdminIcon />
                <span className="hidden lg:inline">{t(lang, 'nav.admin')}</span>
              </button>
            </nav>
          </div>

          <div className="flex items-center gap-2 md:gap-3">
            {/* Language Switcher */}
            <LanguageSwitcher lang={lang} setLang={setLang} isOpen={langOpen} setIsOpen={setLangOpen} />
            {/* Admin Button (Desktop) */}
            <button
              type="button"
              onClick={handleOpenAdminLogin}
              className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-gray-50 hover:bg-gray-100 border border-gray-200 transition-all text-xs text-gray-600 hover:text-[#00CED1]"
            >
              <AdminIcon />
              <span className="hidden lg:inline">{t(lang, 'nav.admin')}</span>
            </button>
            {/* Desktop Search */}
            <div className="hidden sm:flex items-center bg-gray-50 border border-gray-200 rounded-full px-3 py-1.5 focus-within:ring-2 focus-within:ring-[#00CED1]/30 focus-within:border-[#00CED1] transition-all">
              <SearchIcon />
              <input type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder={t(lang, 'nav.search')} aria-label={t(lang, 'nav.search')} className="bg-transparent border-none outline-none text-sm pl-2 w-28 lg:w-40 text-gray-700 placeholder-gray-400" />
              {searchQuery && <button type="button" onClick={() => setSearchQuery('')} className="text-gray-400 hover:text-gray-600"><CloseIcon /></button>}
            </div>
            {/* Cart */}
            <button type="button" onClick={() => setCartOpen(true)} className="relative p-1.5 text-gray-600 hover:text-[#00CED1] transition-colors">
              <CartIcon />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4.5 h-4.5 bg-[#00CED1] text-white text-[9px] font-bold rounded-full flex items-center justify-center shadow-md shadow-[#00CED1]/30 animate-bounce-subtle">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="sm:hidden px-4 pb-3">
          <div className="flex items-center bg-gray-50 border border-gray-200 rounded-full px-3 py-1.5 focus-within:ring-2 focus-within:ring-[#00CED1]/30 focus-within:border-[#00CED1] transition-all">
            <SearchIcon />
            <input type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder={t(lang, 'nav.search')} aria-label={t(lang, 'nav.search')} className="bg-transparent border-none outline-none text-sm pl-2 flex-1 text-gray-700 placeholder-gray-400" />
            {searchQuery && <button type="button" onClick={() => setSearchQuery('')} className="text-gray-400 hover:text-gray-600"><CloseIcon /></button>}
          </div>
        </div>

        {/* Mobile Menu */}
        {showMobileMenu && (
          <div className="md:hidden border-t border-gray-100 bg-white px-4 py-3 space-y-2">
            <button type="button" onClick={() => { setActiveCategory('all'); setShowMobileMenu(false); window.scrollTo({ top: document.getElementById('products')?.offsetTop - 80, behavior: 'smooth' }); }} className="block w-full text-left text-sm font-medium text-[#003366] py-1.5">{t(lang, 'nav.products')}</button>
            <button type="button" onClick={() => { setShowMobileMenu(false); document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }); }} className="block w-full text-left text-sm font-medium text-gray-500 py-1.5">{t(lang, 'nav.about')}</button>
            <button type="button" onClick={() => { setShowMobileMenu(false); setSupportOpen(true); }} className="block w-full text-left text-sm font-medium text-gray-500 py-1.5">{t(lang, 'nav.support')}</button>
            <button type="button" onClick={() => { setShowMobileMenu(false); handleOpenAdminLogin(); }} className="block w-full text-left text-sm font-medium text-gray-500 py-1.5 flex items-center gap-2">{t(lang, 'nav.admin')}</button>
          </div>
        )}
      </header>

      <main className="relative z-10 pb-24">
        {/* ═══ HERO SECTION ═══ */}
        <section className="max-w-[1440px] mx-auto px-4 md:px-6 pt-6 md:pt-10 pb-4">
          <div className="flex flex-col lg:flex-row items-center gap-6 lg:gap-10">
            <div className="flex-1">
              <span className="inline-block px-3 py-1 bg-[#00CED1]/10 text-[#00CED1] text-[10px] font-semibold uppercase tracking-widest rounded-full mb-3 border border-[#00CED1]/20">
                {t(lang, 'hero.badge')}
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight mb-4">
                <span className="text-[#003366]">{t(lang, 'hero.title1')}</span><br />
                <span className="text-[#00CED1]">{t(lang, 'hero.title2')}</span>{' '}
                <span className="bg-gradient-to-r from-[#003366] to-[#00CED1] bg-clip-text text-transparent">{t(lang, 'hero.title3')}</span>
              </h1>
              <p className="text-gray-500 text-sm sm:text-base leading-relaxed max-w-lg mb-6">{t(lang, 'hero.desc')}</p>
              <div className="flex items-center gap-3 flex-wrap">
                <button type="button" onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })} className="inline-flex items-center gap-2 bg-[#00CED1] hover:bg-[#00B8BF] text-white font-bold text-sm px-7 py-3.5 rounded-full transition-all duration-300 shadow-lg shadow-[#00CED1]/30 active:scale-95 group">
                  {t(lang, 'hero.cta')}
                  <ChevronRight />
                </button>
                <div className="flex items-center gap-1 text-xs text-gray-400">
                  <span className="font-bold text-[#003366] text-sm">{products.length}</span>
                  <span>{t(lang, 'products.results')}</span>
                </div>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative flex-1 max-w-sm w-full">
              <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#003366] via-[#00254d] to-[#001a33] shadow-2xl shadow-[#003366]/20 min-h-[240px] flex items-center justify-center">
                <div className="absolute inset-0 opacity-20">
                  <svg className="w-full h-full" viewBox="0 0 400 300">
                    <pattern id="hg" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#00CED1" strokeWidth="0.5" opacity="0.3" />
                    </pattern>
                    <rect width="100%" height="100%" fill="url(#hg)" />
                  </svg>
                </div>
                <div className="relative z-10 flex flex-col items-center gap-2 py-6">
                  <div className="relative w-16 h-16 flex items-center justify-center">
                    <div className="absolute inset-0 rounded-full border-2 border-[#00CED1]/30 animate-spin" style={{ animationDuration: '8s' }} />
                    <div className="absolute inset-2 rounded-full border-2 border-dashed border-[#4169E1]/40 animate-spin" style={{ animationDuration: '12s', animationDirection: 'reverse' }} />
                    <div className="absolute inset-3 rounded-full bg-gradient-to-br from-[#00CED1] to-[#4169E1] flex items-center justify-center shadow-lg shadow-[#00CED1]/30">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><rect x="5" y="2" width="14" height="20" rx="2" ry="2" /><line x1="12" y1="18" x2="12.01" y2="18" /></svg>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-20 rounded-xl bg-gradient-to-b from-gray-800 to-gray-900 border border-gray-600 shadow-xl flex items-center justify-center relative overflow-hidden">
                      <div className="absolute top-1 w-5 h-1 bg-gray-700 rounded-full" />
                      <div className="w-6 h-8 rounded-sm bg-gradient-to-b from-[#00CED1]/30 to-[#4169E1]/30" />
                    </div>
                    <div className="w-12 h-24 rounded-2xl bg-gradient-to-b from-gray-800 to-gray-900 border border-gray-600 shadow-xl flex items-center justify-center relative overflow-hidden">
                      <div className="absolute top-1.5 w-7 h-1.5 bg-gray-700 rounded-full" />
                      <div className="w-8 h-12 rounded-sm bg-gradient-to-b from-[#00CED1]/20 to-[#4169E1]/20 flex items-center justify-center">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#00CED1" strokeWidth="1.5"><rect x="2" y="3" width="20" height="14" rx="2" ry="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" /></svg>
                      </div>
                    </div>
                    <div className="w-9 h-18 rounded-xl bg-gradient-to-b from-gray-800 to-gray-900 border border-gray-600 shadow-xl flex items-center justify-center relative overflow-hidden">
                      <div className="absolute top-1 w-4 h-1 bg-gray-700 rounded-full" />
                      <div className="w-5 h-7 rounded-sm bg-gradient-to-b from-[#4169E1]/30 to-[#00CED1]/30" />
                    </div>
                  </div>
                  <div className="flex gap-1.5 mt-1">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="w-1.5 h-1.5 rounded-full bg-[#00CED1]/60 animate-bounce" style={{ animationDelay: `${i * 0.3}s`, animationDuration: '1.5s' }} />
                    ))}
                  </div>
                  <div className="w-3/4 h-2 bg-gradient-to-r from-transparent via-[#00CED1]/30 to-transparent rounded-full blur-sm" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#001a33] to-transparent" />
              </div>
            </div>
          </div>
        </section>

        {/* ═══ CATEGORY PILLS ═══ */}
        <section className="max-w-[1440px] mx-auto px-4 md:px-6 py-3">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {categories.map(cat => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 flex-shrink-0 ${activeCategory === cat.id
                  ? 'bg-[#003366] text-white shadow-md shadow-[#003366]/20'
                  : 'bg-white text-gray-600 border border-gray-200 hover:border-[#00CED1]/30 hover:text-[#00CED1] hover:shadow-sm'
                  }`}
              >
                {cat.icon && <span className="text-sm">{cat.icon}</span>}
                <span>{cat.label[lang]}</span>
                {cat.count && (
                  <span className={`ml-1 text-[10px] px-1.5 py-0.5 rounded-full ${activeCategory === cat.id ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-500'
                    }`}>
                    {cat.count}
                  </span>
                )}
              </button>
            ))}
          </div>
        </section>

        {/* ═══ PRODUCTS SECTION ═══ */}
        <section id="products" className="max-w-[1440px] mx-auto px-4 md:px-6 py-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-5">
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-[#003366]">
                {activeCategory === 'all' ? t(lang, 'products.title') : categories.find(c => c.id === activeCategory)?.label[lang]}
              </h2>
              <p className="text-gray-500 text-sm mt-0.5">
                {filteredProducts.length} {t(lang, 'products.results')}
              </p>
            </div>
            <div className="flex items-center gap-2">
              {/* Sort */}
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={e => setSortBy(e.target.value)}
                  className="appearance-none bg-white border border-gray-200 rounded-lg px-3 py-1.5 pr-8 text-xs font-medium text-gray-600 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#00CED1]/30 focus:border-[#00CED1] transition-all"
                >
                  <option value="newest">{t(lang, 'products.sort.newest')}</option>
                  <option value="price-low">{t(lang, 'products.sort.price-low')}</option>
                  <option value="price-high">{t(lang, 'products.sort.price-high')}</option>
                  <option value="rating">{t(lang, 'products.sort.rating')}</option>
                </select>
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400"><polyline points="6 9 12 15 18 9" /></svg>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          {filteredProducts.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-5xl mb-4 opacity-30">🔍</div>
              <p className="text-gray-400 font-medium">{lang === 'en' ? 'No products found' : lang === 'ru' ? 'Товары не найдены' : 'Mahsulot topilmadi'}</p>
              <button type="button" onClick={() => { setSearchQuery(''); setActiveCategory('all'); }} className="text-[#00CED1] text-sm font-semibold mt-2 hover:underline">
                {lang === 'en' ? 'Clear filters' : lang === 'ru' ? 'Сбросить фильтры' : 'Filtrlarni tozalash'}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-4">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} lang={lang} onAddToCart={handleAddToCart} />
              ))}
            </div>
          )}
        </section>

        {/* ═══ ABOUT US SECTION ═══ */}
        <AboutSection lang={lang} />

        {/* ═══ WHY CHOOSE US ═══ */}
        <section className="max-w-[1440px] mx-auto px-4 md:px-6 py-8">
          <div className="mb-6 text-center">
            <span className="inline-block px-3 py-1 bg-[#003366]/10 text-[#003366] text-[10px] font-semibold uppercase tracking-widest rounded-full mb-2 border border-[#003366]/20">
              {t(lang, 'why.title')}
            </span>
            <h2 className="text-2xl font-bold text-[#003366]">{t(lang, 'why.title')} <span className="text-[#00CED1]">{t(lang, 'why.brand')}</span>?</h2>
            <p className="text-gray-500 text-sm mt-2 max-w-lg mx-auto">{t(lang, 'why.subtitle')}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { icon: <FreeShippingIcon />, title: t(lang, 'why.shipping.title'), desc: t(lang, 'why.shipping.desc'), color: 'from-[#00CED1]/10' },
              { icon: <EasyReturnsIcon />, title: t(lang, 'why.returns.title'), desc: t(lang, 'why.returns.desc'), color: 'from-[#4169E1]/10' },
              { icon: <QualifiedSupportIcon />, title: t(lang, 'why.support.title'), desc: t(lang, 'why.support.desc'), color: 'from-[#00CED1]/10' },
            ].map((item, i) => (
              <div key={i} className={`flex items-start gap-4 p-5 rounded-2xl bg-gradient-to-r ${item.color} to-transparent border border-white/50 hover:shadow-md hover:border-[#00CED1]/20 transition-all duration-300 group`}>
                <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center text-[#003366] group-hover:text-[#00CED1] transition-colors">
                  {item.icon}
                </div>
                <div>
                  <h3 className="font-bold text-sm text-[#003366] mb-1">{item.title}</h3>
                  <p className="text-gray-500 text-xs leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ TESTIMONIAL ═══ */}
        <section className="max-w-[1440px] mx-auto px-4 md:px-6 py-4">
          <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#003366] to-[#001a33] p-8 text-center shadow-xl">
            <div className="absolute inset-0 opacity-10">
              <svg className="w-full h-full" viewBox="0 0 400 200"><circle cx="50%" cy="50%" r="40%" fill="#00CED1" /></svg>
            </div>
            <div className="relative z-10">
              <div className="text-3xl mb-2">💬</div>
              <p className="text-white/90 text-sm italic mb-3 leading-relaxed max-w-lg mx-auto">{t(lang, 'testimonial.text')}</p>
              <div className="flex items-center justify-center gap-0.5 mb-1">
                {[1, 2, 3, 4, 5].map(s => <StarIcon key={s} />)}
              </div>
              <p className="text-[#00CED1] text-xs font-semibold">{t(lang, 'testimonial.author')}</p>
            </div>
          </div>
        </section>

        {/* ═══ NEWSLETTER ═══ */}
        <section className="max-w-[1440px] mx-auto px-4 md:px-6 py-4">
          <div className="bg-white rounded-2xl p-5 md:p-6 border border-gray-100 shadow-lg">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <MailIcon />
                  <h3 className="font-bold text-sm text-[#003366]">{t(lang, 'newsletter.title')}</h3>
                </div>
                <p className="text-gray-500 text-xs">{t(lang, 'newsletter.desc')}</p>
              </div>
              <div className="flex gap-2 w-full sm:w-auto">
                <input type="email" placeholder={t(lang, 'newsletter.placeholder')} aria-label={t(lang, 'newsletter.placeholder')} className="flex-1 sm:w-52 px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#00CED1]/30 focus:border-[#00CED1] transition-all" />
                <button type="button" className="px-4 py-2.5 bg-[#00CED1] hover:bg-[#00B8BF] text-white text-sm font-semibold rounded-xl transition-all active:scale-95 shadow-md shadow-[#00CED1]/20 whitespace-nowrap">{t(lang, 'newsletter.cta')}</button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ═══ FOOTER ═══ */}
      <footer className="relative z-10 bg-[#001A33] text-white">
        <div className="max-w-[1440px] mx-auto px-4 md:px-6 pt-10 pb-24">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {/* Brand */}
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00CED1] to-[#003366] flex items-center justify-center shadow-md">
                  <span className="text-white text-xs font-bold">SZ</span>
                </div>
                <span className="text-base font-bold tracking-tight">SMART<span className="text-[#00CED1]">ZONE</span></span>
              </div>
              <p className="text-gray-400 text-xs leading-relaxed mb-4 max-w-[200px]">{t(lang, 'footer.desc')}</p>
              <div className="flex flex-wrap gap-3 text-xs text-gray-400">
                <div className="flex items-center gap-1.5"><PhoneIcon /><span>+1 (555) 123-4567</span></div>
                <div className="flex items-center gap-1.5"><MailIcon /><span>support@smartzone.com</span></div>
              </div>
            </div>
            {/* Shop */}
            <div>
              <h4 className="text-white text-xs font-semibold mb-3 uppercase tracking-wider">{t(lang, 'footer.shop')}</h4>
              <ul className="space-y-2">
                {[t(lang, 'nav.smartphones'), t(lang, 'nav.wearables'), t(lang, 'nav.audio'), t(lang, 'nav.accessories')].map(link => (
                  <li key={link}><a href="#" className="text-gray-400 hover:text-[#00CED1] text-[11px] transition-colors">{link}</a></li>
                ))}
              </ul>
            </div>
            {/* Support */}
            <div>
              <h4 className="text-white text-xs font-semibold mb-3 uppercase tracking-wider">{t(lang, 'footer.support')}</h4>
              <ul className="space-y-2">
                {[t(lang, 'nav.contactus'), t(lang, 'nav.customerservice'), t(lang, 'footer.privacy'), t(lang, 'footer.faq')].map(link => (
                  <li key={link}><a href="#" className="text-gray-400 hover:text-[#00CED1] text-[11px] transition-colors">{link}</a></li>
                ))}
              </ul>
            </div>
            {/* Company */}
            <div>
              <h4 className="text-white text-xs font-semibold mb-3 uppercase tracking-wider">{t(lang, 'footer.company')}</h4>
              <ul className="space-y-2">
                {[t(lang, 'footer.about'), t(lang, 'footer.careers'), t(lang, 'footer.blog'), t(lang, 'footer.partners')].map(link => (
                  <li key={link}><a href="#" className="text-gray-400 hover:text-[#00CED1] text-[11px] transition-colors">{link}</a></li>
                ))}
              </ul>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-between pt-6 mt-6 border-t border-white/10 gap-4">
            <div className="flex gap-3">
              {[YoutubeIcon, TwitterIcon, LinkedInIcon].map((Icon, i) => (
                <a key={i} href="#" aria-label="Social" className="w-7 h-7 flex items-center justify-center rounded-full bg-white/5 hover:bg-[#00CED1]/20 text-gray-400 hover:text-[#00CED1] transition-all"><Icon /></a>
              ))}
            </div>
            <p className="text-gray-500 text-[10px]">© 2026 Smart Zone. {t(lang, 'footer.rights')}</p>
          </div>
        </div>
      </footer>

      {/* ═══ BOTTOM NAV (Account menu removed) ═══ */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-[#001A33]/95 backdrop-blur-lg border-t border-white/10 safe-bottom">
        <div className="flex items-center justify-around py-2 px-2 max-w-[1440px] mx-auto">
          {[
            { icon: <GridIcon />, label: t(lang, 'bottom.products'), onClick: () => window.scrollTo({ top: 0, behavior: 'smooth' }), ariaLabel: t(lang, 'bottom.products') },
            { icon: <SearchIcon />, label: t(lang, 'bottom.search'), onClick: () => document.querySelector('input')?.focus(), ariaLabel: t(lang, 'bottom.search') },
            { icon: <CartIcon />, label: t(lang, 'nav.cart'), onClick: () => setCartOpen(true), badge: cartCount, ariaLabel: t(lang, 'nav.cart') },
            { icon: <AdminIcon />, label: t(lang, 'nav.admin'), onClick: handleOpenAdminLogin, ariaLabel: t(lang, 'nav.admin') },
          ].map((item, i) => (
            <button key={i} type="button" onClick={item.onClick} aria-label={item.ariaLabel} className={`flex flex-col items-center gap-0.5 px-3 py-1 transition-all duration-200 relative ${item.active ? 'text-[#00CED1]' : 'text-white/50 hover:text-white/80'}`}>
              <div className="relative">
                {item.icon}
                {item.badge > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 bg-[#00CED1] text-white text-[7px] font-bold rounded-full flex items-center justify-center shadow-md">
                    {item.badge}
                  </span>
                )}
              </div>
              <span className="text-[9px] font-medium">{item.label}</span>
            </button>
          ))}
        </div>
      </nav>

      {/* ═══ MODALS ═══ */}
      <CartSidebar cart={cart} setCart={setCart} lang={lang} isOpen={cartOpen} setIsOpen={setCartOpen} onCheckout={handleCheckout} />
      <AdminLoginModal
        isOpen={adminLoginOpen}
        onClose={() => setAdminLoginOpen(false)}
        onLoginSuccess={handleAdminLoginSuccess}
        lang={lang}
      />
      <SupportModal lang={lang} isOpen={supportOpen} setIsOpen={setSupportOpen} />
      <AdminPanel lang={lang} isOpen={adminOpen} setIsOpen={handleAdminPanelClose} />
      <CheckoutSuccessModal isOpen={checkoutSuccessOpen} onClose={() => setCheckoutSuccessOpen(false)} lang={lang} />

      {/* Reusable modal animations */}
      <style>{`
        @keyframes modal-in {
          from { opacity: 0; transform: scale(0.9) translateY(20px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes bounce-in {
          0% { transform: scale(0); }
          50% { transform: scale(1.15); }
          100% { transform: scale(1); }
        }
        .animate-modal-in { animation: modal-in 0.3s ease-out; }
        .animate-bounce-in { animation: bounce-in 0.5s ease-out; }
      `}</style>
    </div>
  );
};

export default App;
