import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ChevronLeft, ChevronRight, Truck, Clock, ShieldCheck, MapPin } from 'lucide-react';
import { banners } from '@/data';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { useLanguage } from '@/context/LanguageContext';

export function Hero() {
  const { t } = useLanguage();
  const [current, setCurrent] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const banner = banners[current];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(searchQuery)}`;
    }
  };

  return (
    <section className="relative overflow-hidden">
      {/* Banner slider */}
      <div className="relative h-[500px] sm:h-[560px] lg:h-[620px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0"
          >
            <img
              src={banner.image}
              alt={banner.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
          </motion.div>
        </AnimatePresence>

        {/* Content */}
        <Container className="relative h-full flex items-center z-10">
          <div className="max-w-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <h1 className="font-[var(--font-family-display)] text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight mb-4 whitespace-pre-line">
                  {banner.title}
                </h1>
                <p className="text-white/80 text-base sm:text-lg mb-8 max-w-lg leading-relaxed">
                  {banner.subtitle}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Search bar - persistent */}
            <form onSubmit={handleSearch} className="flex items-center gap-3 mb-8">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t('search_groceries')}
                  className="w-full pl-12 pr-4 py-3.5 bg-white/95 backdrop-blur-sm rounded-xl text-sm outline-none focus:ring-2 focus:ring-brand-primary/30"
                />
              </div>
            </form>

            {/* CTA buttons - persistent */}
            <div className="flex flex-wrap gap-3">
              <Link to={banner.ctaLink}>
                <Button size="lg">
                  {banner.ctaText}
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link to="/specials">
                <Button size="lg" className="!bg-white/10 !border-white/30 !text-white hover:!bg-white hover:!text-gray-900">
                  {t('weekly_specials')}
                </Button>
              </Link>
            </div>
          </div>
        </Container>

        {/* Navigation arrows */}
        <button
          onClick={() => setCurrent((prev) => (prev - 1 + banners.length) % banners.length)}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors z-10"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={() => setCurrent((prev) => (prev + 1) % banners.length)}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors z-10"
          aria-label="Next slide"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Dots */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
          {banners.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === current ? 'w-8 bg-brand-primary' : 'w-2 bg-white/50'
              }`}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Trust indicators */}
      <div className="bg-white border-b border-gray-100">
        <Container>
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-gray-100">
            {[
              { icon: Truck, label: t('free_delivery'), desc: t('free_delivery_desc') },
              { icon: Clock, label: t('min_pickup'), desc: t('min_pickup_desc') },
              { icon: ShieldCheck, label: t('fresh_guarantee'), desc: t('fresh_guarantee_desc') },
              { icon: MapPin, label: t('stores'), desc: t('stores_desc') },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 py-5 px-4 lg:px-6">
                <div className="w-10 h-10 rounded-full bg-brand-primary/5 flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-5 h-5 text-brand-primary" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">{item.label}</p>
                  <p className="text-xs text-gray-400">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </div>
    </section>
  );
}
