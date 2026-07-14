import { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, ChevronRight, Grid3X3 } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { ProductCard } from '@/components/product/ProductCard';
import { products, categories } from '@/data';

export default function CategoryPage() {
  const { categoryId } = useParams<{ categoryId: string }>();

  const category = categories.find((c) => c.id === categoryId);

  const filteredProducts = useMemo(() => {
    if (!categoryId) return [];
    return products.filter((p) => p.category === categoryId);
  }, [categoryId]);

  if (!category) {
    return (
      <main className="min-h-screen bg-gray-50/50">
        <Container className="py-20 text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Grid3X3 className="w-8 h-8 text-gray-400" />
          </div>
          <h2 className="font-[var(--font-family-display)] text-xl font-semibold text-gray-900 mb-2">
            Category not found
          </h2>
          <p className="text-sm text-gray-500 mb-6">
            The category you're looking for doesn't exist or has been removed.
          </p>
          <Link to="/shop">
            <Button variant="secondary" size="sm">
              Browse All Products
            </Button>
          </Link>
        </Container>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50/50">
      {/* Category Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={category.image}
            alt={category.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/80 to-gray-900/40" />
        </div>
        <Container className="relative z-10 py-12 sm:py-16 lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-xl"
          >
            <h1 className="font-[var(--font-family-display)] text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-3">
              {category.name}
            </h1>
            {category.description && (
              <p className="text-white/80 text-sm sm:text-base lg:text-lg mb-2">
                {category.description}
              </p>
            )}
            <p className="text-white/60 text-sm">
              {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'} available
            </p>
          </motion.div>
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
          <Link to="/shop" className="hover:text-brand-primary transition-colors">
            Shop
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-gray-900 font-medium">{category.name}</span>
        </nav>

        {/* Subcategory Pills */}
        {category.subcategories && category.subcategories.length > 0 && (
          <div className="flex gap-2 overflow-x-auto pb-4 mb-6 -mx-4 px-4 scrollbar-hide">
            {category.subcategories.map((sub) => (
              <span
                key={sub.id}
                className="shrink-0 px-4 py-2 rounded-full text-sm font-medium bg-white border border-gray-200 text-gray-600 hover:border-brand-primary hover:text-brand-primary transition-colors cursor-default"
              >
                {sub.name}
                <span className="ml-1.5 text-xs text-gray-400">({sub.productCount})</span>
              </span>
            ))}
          </div>
        )}

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <motion.div
            layout
            className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 lg:gap-6"
          >
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <div className="text-center py-20">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Grid3X3 className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="font-[var(--font-family-display)] text-lg font-semibold text-gray-900 mb-2">
              No products found
            </h3>
            <p className="text-sm text-gray-500 mb-6">
              We couldn't find any products in this category right now. Check back soon!
            </p>
            <Link to="/shop">
              <Button variant="secondary" size="sm">
                Browse All Products
              </Button>
            </Link>
          </div>
        )}
      </Container>
    </main>
  );
}
