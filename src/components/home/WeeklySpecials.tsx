import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import { Link } from 'react-router-dom';
import { ArrowRight, Percent } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { formatPrice, calculateDiscount } from '@/lib/utils';
import { weeklySpecials } from '@/data';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { motion } from 'framer-motion';

import 'swiper/css';
import 'swiper/css/navigation';

export function WeeklySpecials() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section ref={ref} className="py-12 lg:py-16 bg-brand-primary/[0.03]">
      <Container>
        <div className="flex items-end justify-between mb-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-lg bg-brand-primary/10 flex items-center justify-center">
                <Percent className="w-4 h-4 text-brand-primary" />
              </div>
              <span className="text-sm font-semibold text-brand-primary uppercase tracking-wider">
                Limited Time
              </span>
            </div>
            <h2 className="section-heading">Weekly Specials</h2>
            <p className="text-gray-500 mt-1.5 text-sm">
              Don&apos;t miss out on these amazing deals
            </p>
          </div>
          <Link
            to="/specials"
            className="hidden sm:flex items-center gap-1.5 text-sm font-medium text-brand-primary hover:text-brand-primary-dark transition-colors"
          >
            View All Specials
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <Swiper
            modules={[Navigation, Autoplay]}
            spaceBetween={16}
            slidesPerView={1.5}
            navigation
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            breakpoints={{
              480: { slidesPerView: 2 },
              768: { slidesPerView: 3 },
              1024: { slidesPerView: 4 },
            }}
          >
            {weeklySpecials.map((product) => {
              const discount = product.originalPrice
                ? calculateDiscount(product.originalPrice, product.price)
                : 0;
              return (
                <SwiperSlide key={product.id}>
                  <Link
                    to={`/product/${product.id}`}
                    className="group block bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-gray-50">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      {discount > 0 && (
                        <div className="absolute top-3 left-3 px-3 py-1.5 bg-brand-primary text-white text-sm font-bold rounded-lg">
                          Save {discount}%
                        </div>
                      )}
                    </div>
                    <div className="p-4">
                      <p className="text-xs text-gray-400 mb-1">{product.brand}</p>
                      <h3 className="text-sm font-semibold text-gray-900 mb-2 group-hover:text-brand-primary transition-colors">
                        {product.name}
                      </h3>
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-bold text-brand-primary">
                          {formatPrice(product.price)}
                        </span>
                        {product.originalPrice && (
                          <span className="text-sm text-gray-400 line-through">
                            {formatPrice(product.originalPrice)}
                          </span>
                        )}
                      </div>
                    </div>
                  </Link>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </motion.div>
      </Container>
    </section>
  );
}
