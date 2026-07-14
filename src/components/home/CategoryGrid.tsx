import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { categories } from '@/data';
import { Container } from '@/components/ui/Container';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export function CategoryGrid() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section ref={ref} className="py-16 lg:py-20">
      <Container>
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="section-heading">Shop by Category</h2>
            <p className="text-gray-500 mt-2 text-sm">
              Browse our wide selection of fresh groceries and essentials
            </p>
          </div>
          <Link
            to="/shop"
            className="hidden sm:flex items-center gap-1.5 text-sm font-medium text-brand-primary hover:text-brand-primary-dark transition-colors"
          >
            View All
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4 lg:gap-6">
          {categories.map((category, i) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <Link
                to={`/category/${category.id}`}
                className="group flex flex-col items-center text-center"
              >
                <div className="w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 rounded-full overflow-hidden border-2 border-gray-100 group-hover:border-brand-primary/30 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-brand-primary/10 mb-3">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <h3 className="text-xs sm:text-sm font-semibold text-gray-900 group-hover:text-brand-primary transition-colors leading-tight">
                  {category.name}
                </h3>
                <span className="text-[11px] text-gray-400 mt-0.5">
                  {category.productCount} items
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
