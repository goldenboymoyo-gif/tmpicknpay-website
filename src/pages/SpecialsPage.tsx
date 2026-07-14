import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Home, ChevronRight, Clock, Percent, Tag, Bell } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { ProductCard } from '@/components/product/ProductCard';
import { weeklySpecials } from '@/data';
import { formatPrice, calculateDiscount } from '@/lib/utils';

const countdownUnits = [
  { label: 'Days', value: 3 },
  { label: 'Hours', value: 14 },
  { label: 'Minutes', value: 27 },
  { label: 'Seconds', value: 52 },
];

export default function SpecialsPage() {
  return (
    <main className="min-h-screen bg-gray-50/50">
      {/* Hero Banner */}
      <section className="relative bg-brand-primary overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/3 -translate-y-1/3" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white rounded-full -translate-x-1/2 translate-y-1/2" />
          <div className="absolute top-1/2 left-1/2 w-48 h-48 bg-white rounded-full -translate-x-1/2 -translate-y-1/2" />
        </div>
        <Container className="relative z-10 py-12 sm:py-16 lg:py-20">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center gap-2 mb-4">
                <Badge variant="discount" className="text-xs">
                  <Percent className="w-3 h-3 mr-1" />
                  Up to 30% Off
                </Badge>
              </div>
              <h1 className="font-[var(--font-family-display)] text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-3">
                Weekly Specials
              </h1>
              <p className="text-white/80 text-sm sm:text-base lg:text-lg">
                Don't miss out on our handpicked deals. Fresh discounts on your favourite products every week.
              </p>
            </motion.div>
          </div>
        </Container>
      </section>

      <Container className="py-6 sm:py-8 lg:py-10">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-1.5 text-sm text-gray-500 mb-6">
          <Link to="/" className="hover:text-brand-primary transition-colors flex items-center gap-1">
            <Home className="w-3.5 h-3.5" />
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-gray-900 font-medium">Weekly Specials</span>
        </nav>

        {/* Countdown Timer */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="bg-white border border-gray-100 rounded-2xl p-5 sm:p-6 mb-8 flex flex-col sm:flex-row items-center justify-between gap-5"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-primary/10 flex items-center justify-center">
              <Clock className="w-5 h-5 text-brand-primary" />
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-900">These specials end in</p>
              <p className="text-xs text-gray-500">Don't miss out — deals refresh every Monday</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {countdownUnits.map((unit) => (
              <div key={unit.label} className="text-center">
                <div className="w-14 h-14 rounded-xl bg-gray-900 flex items-center justify-center mb-1">
                  <span className="font-[var(--font-family-display)] text-xl font-bold text-white">
                    {String(unit.value).padStart(2, '0')}
                  </span>
                </div>
                <span className="text-xs text-gray-500">{unit.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Specials Summary Bar */}
        <div className="flex items-center gap-3 mb-6">
          <Tag className="w-4 h-4 text-brand-primary" />
          <p className="text-sm text-gray-600">
            <span className="font-semibold text-gray-900">{weeklySpecials.length}</span>{' '}
            {weeklySpecials.length === 1 ? 'special' : 'specials'} available this week
          </p>
        </div>

        {/* Product Grid */}
        {weeklySpecials.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
            {weeklySpecials.map((product, index) => {
              const discount = product.originalPrice
                ? calculateDiscount(product.originalPrice, product.price)
                : 0;

              return (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.06 }}
                >
                  <ProductCard product={product} />

                  {/* Extra savings callout beneath the card */}
                  {product.originalPrice && (
                    <div className="mt-2 px-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-gray-500 line-through">
                          {formatPrice(product.originalPrice)}
                        </span>
                        <span className="font-semibold text-brand-primary">
                          You save {formatPrice(product.originalPrice - product.price)} ({discount}% off)
                        </span>
                      </div>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Tag className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="font-[var(--font-family-display)] text-lg font-semibold text-gray-900 mb-2">
              No specials this week
            </h3>
            <p className="text-sm text-gray-500 mb-6">
              Check back soon — we update our specials every Monday.
            </p>
            <Link to="/shop">
              <Button variant="secondary" size="sm">
                Browse All Products
              </Button>
            </Link>
          </div>
        )}

        {/* CTA Banner */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5 }}
          className="mt-12 sm:mt-16"
        >
          <div className="relative overflow-hidden rounded-3xl bg-gray-900 p-8 sm:p-12 lg:p-16 text-center">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 w-64 h-64 bg-brand-primary rounded-full -translate-x-1/2 -translate-y-1/2" />
              <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-primary rounded-full translate-x-1/3 translate-y-1/3" />
            </div>
            <div className="relative z-10">
              <div className="w-14 h-14 rounded-2xl bg-brand-primary/20 flex items-center justify-center mx-auto mb-5">
                <Bell className="w-7 h-7 text-brand-primary" />
              </div>
              <h2 className="font-[var(--font-family-display)] text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-3">
                Never Miss a Deal
              </h2>
              <p className="text-gray-400 text-sm sm:text-base mb-8 max-w-lg mx-auto">
                New specials drop every Monday. Check back next week for fresh discounts on your favourite products, or browse our full catalogue today.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link to="/shop">
                  <Button variant="primary" size="lg">
                    Continue Shopping
                  </Button>
                </Link>
                <Button variant="secondary" size="lg" className="!border-gray-600 !text-gray-300 hover:!bg-gray-800 hover:!text-white">
                  Get Notified
                </Button>
              </div>
            </div>
          </div>
        </motion.section>
      </Container>
    </main>
  );
}
