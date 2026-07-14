import { useState, useMemo } from 'react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { stores } from '@/data';
import {
  Search,
  ChevronRight,
  Home,
  MapPin,
  Phone,
  Clock,
  Navigation,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const regions = ['All', ...Array.from(new Set(stores.map((s) => s.region)))];

export default function StoreLocationsPage() {
  const [activeRegion, setActiveRegion] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    return stores.filter((s) => {
      const matchesRegion = activeRegion === 'All' || s.region === activeRegion;
      const matchesSearch =
        s.name.toLowerCase().includes(search.toLowerCase()) ||
        s.address.toLowerCase().includes(search.toLowerCase()) ||
        s.region.toLowerCase().includes(search.toLowerCase());
      return matchesRegion && matchesSearch;
    });
  }, [activeRegion, search]);

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-100">
        <Container>
          <nav className="flex items-center gap-2 py-3 text-sm text-gray-400">
            <Link to="/" className="flex items-center gap-1 hover:text-brand-primary transition-colors">
              <Home className="w-3.5 h-3.5" />
              Home
            </Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-gray-700 font-medium">Store Locations</span>
          </nav>
        </Container>
      </div>

      {/* Header */}
      <section className="py-12 lg:py-16 bg-gradient-to-br from-brand-primary via-brand-primary-dark to-[#8a1532] text-white">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >
            <h1 className="font-[var(--font-family-display)] text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Our Stores
            </h1>
            <p className="text-white/80 text-base sm:text-lg">
              Find your nearest TM Pick n Pay store. Visit us for fresh groceries and a world-class shopping experience.
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Map Placeholder */}
      <section className="px-4 sm:px-0 -mt-6 relative z-10 mb-8">
        <Container>
          <div className="bg-gray-200 rounded-2xl h-64 sm:h-80 flex items-center justify-center border border-gray-300 overflow-hidden">
            <div className="text-center">
              <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-500 font-semibold text-lg">Map Coming Soon</p>
              <p className="text-gray-400 text-sm mt-1">Interactive store locator map</p>
            </div>
          </div>
        </Container>
      </section>

      {/* Filters & Search */}
      <section className="pb-6">
        <Container>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2 flex-wrap">
              {regions.map((r) => (
                <button
                  key={r}
                  onClick={() => setActiveRegion(r)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer ${
                    activeRegion === r
                      ? 'bg-brand-primary text-white shadow-md shadow-brand-primary/20'
                      : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search stores..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 text-sm border-2 border-gray-200 rounded-xl bg-white transition-all duration-200 outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/10"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Store List */}
      <section className="pb-14">
        <Container>
          {filtered.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <p className="text-gray-400 text-lg mb-2">No stores found</p>
              <p className="text-gray-300 text-sm">Try adjusting your search or filters</p>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((store, i) => (
                <motion.div
                  key={store.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-300 flex flex-col"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-[var(--font-family-display)] font-bold text-gray-900 text-lg">
                        {store.name}
                      </h3>
                      <span className="inline-block mt-1 px-2.5 py-0.5 bg-brand-primary/10 text-brand-primary text-xs font-semibold rounded-full">
                        {store.region}
                      </span>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-brand-primary/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-brand-primary" />
                    </div>
                  </div>

                  <div className="space-y-3 flex-1 mb-5">
                    <div className="flex items-start gap-3">
                      <Navigation className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-500">{store.address}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="w-4 h-4 text-gray-400 flex-shrink-0" />
                      <span className="text-sm text-gray-500">{store.phone}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Clock className="w-4 h-4 text-gray-400 flex-shrink-0" />
                      <span className="text-sm text-gray-500">{store.hours}</span>
                    </div>
                  </div>

                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(store.address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button variant="secondary" size="sm" fullWidth>
                      <Navigation className="w-4 h-4" />
                      Get Directions
                    </Button>
                  </a>
                </motion.div>
              ))}
            </div>
          )}
        </Container>
      </section>
    </main>
  );
}
