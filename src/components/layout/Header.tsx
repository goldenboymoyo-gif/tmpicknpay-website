import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  ShoppingCart,
  Heart,
  User,
  MapPin,
  Menu,
  X,
  ChevronDown,
  ClipboardList,
  Globe,
} from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useLanguage } from '@/context/LanguageContext';
import { categories } from '@/data';
import { SearchOverlay } from '@/components/search/SearchOverlay';

export function Header() {
  const { totalItems, openCart } = useCart();
  const { language, setLanguage, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [storeOpen, setStoreOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [selectedStore, setSelectedStore] = useState('Avondale');
  const location = useLocation();

  const stores = [
    'Avondale',
    'Borrowdale',
    'Eastlea',
    'Harare',
    'Victoria Falls',
  ];

  const languages = [
    { code: 'EN', label: 'English' },
    { code: 'SN', label: 'Shona' },
    { code: 'ND', label: 'Ndebele' },
  ];

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setMegaMenuOpen(false);
    setStoreOpen(false);
    setLangOpen(false);
  }, [location]);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest('[data-dropdown="store"]') && !target.closest('[data-dropdown="lang"]')) {
        setStoreOpen(false);
        setLangOpen(false);
      }
    };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);

  const navLinks = [
    { label: t('specials'), to: '/specials' },
    { label: t('gift_vouchers'), to: '/vouchers' },
    { label: t('recipes'), to: '/recipes' },
    { label: t('store_locations'), to: '/store-locations' },
    { label: t('catalogues'), to: '/catalog' },
  ];

  return (
    <>
      {/* Top utility bar - hidden on mobile */}
      <div className="bg-gray-900 text-white text-xs hidden sm:block">
        <div className="container-app flex items-center justify-between h-9">
          <div className="flex items-center gap-4">
            <div className="relative" data-dropdown="store">
              <button
                onClick={(e) => { e.stopPropagation(); setStoreOpen(!storeOpen); setLangOpen(false); }}
                className="flex items-center gap-1.5 hover:text-brand-primary-light transition-colors"
              >
                <MapPin className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{selectedStore}</span>
                <ChevronDown className="w-3 h-3" />
              </button>
              {storeOpen && (
                <div className="absolute top-full left-0 mt-1 bg-white text-gray-900 rounded-lg shadow-xl border border-gray-100 py-1 w-48 z-[100]">
                  {stores.map((store) => (
                    <button
                      key={store}
                      onClick={() => { setSelectedStore(store); setStoreOpen(false); }}
                      className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition-colors ${selectedStore === store ? 'bg-brand-primary/10 text-brand-primary font-medium' : ''}`}
                    >
                      {store}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <span className="hidden sm:inline text-gray-500">|</span>
            <div className="relative" data-dropdown="lang">
              <button
                onClick={(e) => { e.stopPropagation(); setLangOpen(!langOpen); setStoreOpen(false); }}
                className="flex items-center gap-1.5 hover:text-brand-primary-light transition-colors"
              >
                <Globe className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{language}</span>
                <ChevronDown className="w-3 h-3" />
              </button>
              {langOpen && (
                <div className="absolute top-full left-0 mt-1 bg-white text-gray-900 rounded-lg shadow-xl border border-gray-100 py-1 w-36 z-[100]">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => { setLanguage(lang.code as any); setLangOpen(false); }}
                      className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition-colors ${language === lang.code ? 'bg-brand-primary/10 text-brand-primary font-medium' : ''}`}
                    >
                      {lang.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/login" className="hover:text-brand-primary-light transition-colors">
              {t('login')}
            </Link>
            <span className="text-gray-600">|</span>
            <Link to="/register" className="hover:text-brand-primary-light transition-colors">
              {t('register')}
            </Link>
          </div>
        </div>
      </div>

      {/* Main header */}
      <header
        className={`sticky top-0 z-50 bg-white transition-all duration-300 overflow-hidden ${
          scrolled ? 'shadow-md' : 'shadow-sm'
        }`}
      >
        <div className="container-app">
          <div className="flex items-center justify-between h-14 sm:h-16 lg:h-20 gap-2 sm:gap-4 lg:gap-8">
            {/* Mobile menu toggle */}
            <button
              className="lg:hidden p-2 -ml-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            {/* Logo */}
            <Link to="/" className="flex-shrink-0 overflow-hidden">
              <img 
                src="/images/tm-logo.png" 
                alt="TM Pick n Pay Online" 
                className="h-10 w-auto max-w-[140px] sm:max-w-none object-contain"
              />
            </Link>

            {/* Search bar - desktop */}
            <div className="hidden md:flex flex-1 max-w-xl">
              <button
                onClick={() => setSearchOpen(true)}
                className="w-full flex items-center gap-3 px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl hover:border-brand-primary/30 hover:bg-white transition-all duration-200 group"
              >
                <Search className="w-5 h-5 text-gray-400 group-hover:text-brand-primary transition-colors" />
                <span className="text-gray-400 text-sm">{t('search_placeholder')}</span>
              </button>
            </div>

            {/* Action buttons */}
            <div className="flex items-center gap-1 sm:gap-2">
              <button
                className="md:hidden p-2"
                onClick={() => setSearchOpen(true)}
                aria-label="Search"
              >
                <Search className="w-5 h-5" />
              </button>

              <Link
                to="/favourites"
                className="hidden sm:flex p-2.5 rounded-xl hover:bg-gray-50 transition-colors relative"
                aria-label="Favourites"
              >
                <Heart className="w-5 h-5" />
              </Link>

              <Link
                to="/shopping-list"
                className="hidden sm:flex p-2.5 rounded-xl hover:bg-gray-50 transition-colors"
                aria-label="Shopping List"
              >
                <ClipboardList className="w-5 h-5" />
              </Link>

              <button
                onClick={openCart}
                className="relative p-2.5 rounded-xl hover:bg-gray-50 transition-colors"
                aria-label="Cart"
              >
                <ShoppingCart className="w-5 h-5" />
                {totalItems > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-brand-primary text-white text-[10px] font-bold rounded-full flex items-center justify-center"
                  >
                    {totalItems}
                  </motion.span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Navigation bar */}
        <div className="border-t border-gray-100 bg-white">
          <div className="container-app hidden lg:flex items-center h-12 gap-1">
            {/* Shop by aisle dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setMegaMenuOpen(true)}
              onMouseLeave={() => setMegaMenuOpen(false)}
            >
              <button className="flex items-center gap-2 px-4 py-2 bg-brand-primary text-white text-sm font-semibold rounded-lg hover:bg-brand-primary-dark transition-colors">
                <Menu className="w-4 h-4" />
                {t('shop_by_aisle')}
                <ChevronDown className="w-3.5 h-3.5" />
              </button>

              <AnimatePresence>
                {megaMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.15 }}
                    className="absolute top-full left-0 mt-1 w-[600px] bg-white rounded-2xl shadow-2xl border border-gray-100 p-6 z-50"
                  >
                    <div className="grid grid-cols-2 gap-1">
                      {categories.map((cat) => (
                        <Link
                          key={cat.id}
                          to={`/category/${cat.id}`}
                          className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-gray-50 transition-colors group"
                        >
                          <div className="w-10 h-10 rounded-full bg-brand-primary/5 flex items-center justify-center group-hover:bg-brand-primary/10 transition-colors overflow-hidden">
                            <img
                              src={cat.image}
                              alt={cat.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div>
                            <div className="text-sm font-medium text-gray-900 group-hover:text-brand-primary transition-colors">
                              {cat.name}
                            </div>
                            <div className="text-xs text-gray-400">
                              {cat.productCount} {t('products')}
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Nav links */}
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                  location.pathname === link.to
                    ? 'text-brand-primary bg-brand-primary/5'
                    : 'text-gray-700 hover:text-brand-primary hover:bg-gray-50'
                }`}
              >
                {link.label}
              </Link>
            ))}

            <div className="flex-1" />
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] lg:hidden"
          >
            <div
              className="absolute inset-0 bg-black/40"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="absolute left-0 top-0 bottom-0 w-80 max-w-[85vw] bg-white shadow-2xl overflow-y-auto"
            >
              <div className="p-5">
                <div className="flex items-center justify-between mb-6">
                  <img src="/images/tm-logo.png" alt="TM Pick n Pay" className="h-8 w-auto" />
                  <button onClick={() => setMobileMenuOpen(false)}>
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <nav className="space-y-1">
                  <Link
                    to="/shop"
                    className="flex items-center gap-3 px-3 py-3 bg-brand-primary text-white rounded-xl font-semibold text-sm"
                  >
                    <Menu className="w-4 h-4" />
                    {t('shop_by_aisle')}
                  </Link>
                  {navLinks.map((link) => (
                    <Link
                      key={link.to}
                      to={link.to}
                      className="block px-3 py-3 text-gray-700 hover:bg-gray-50 rounded-xl text-sm font-medium transition-colors"
                    >
                      {link.label}
                    </Link>
                  ))}
                  <hr className="my-3 border-gray-100" />
                  <Link
                    to="/favourites"
                    className="flex items-center gap-3 px-3 py-3 text-gray-700 hover:bg-gray-50 rounded-xl text-sm"
                  >
                    <Heart className="w-4 h-4" />
                    {t('favourites')}
                  </Link>
                  <Link
                    to="/shopping-list"
                    className="flex items-center gap-3 px-3 py-3 text-gray-700 hover:bg-gray-50 rounded-xl text-sm"
                  >
                    <ClipboardList className="w-4 h-4" />
                    {t('shopping_list')}
                  </Link>
                  <Link
                    to="/login"
                    className="flex items-center gap-3 px-3 py-3 text-gray-700 hover:bg-gray-50 rounded-xl text-sm"
                  >
                    <User className="w-4 h-4" />
                    {t('login')}
                  </Link>
                </nav>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search overlay */}
      <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
