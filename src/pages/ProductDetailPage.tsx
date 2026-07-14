import { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronRight,
  Heart,
  ShoppingCart,
  Star,
  Minus,
  Plus,
  Truck,
  ShieldCheck,
  RotateCcw,
  Store,
  ChevronLeft,
  Share2,
} from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { formatPrice, calculateDiscount } from '@/lib/utils';
import { useCart } from '@/context/CartContext';
import { products } from '@/data';

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);

  const product = useMemo(() => products.find((p) => p.id === id), [id]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return products
      .filter((p) => p.category === product.category && p.id !== product.id)
      .slice(0, 4);
  }, [product]);

  if (!product) {
    return (
      <Container className="py-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md mx-auto"
        >
          <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gray-100 flex items-center justify-center">
            <Store className="w-10 h-10 text-gray-400" />
          </div>
          <h1 className="font-[var(--font-family-display)] text-2xl font-bold text-gray-900 mb-3">
            Product Not Found
          </h1>
          <p className="text-gray-500 mb-8">
            The product you're looking for doesn't exist or has been removed.
          </p>
          <Link to="/shop">
            <Button variant="primary" size="lg">
              <ChevronLeft className="w-4 h-4" />
              Back to Shop
            </Button>
          </Link>
        </motion.div>
      </Container>
    );
  }

  const discount =
    product.originalPrice &&
    product.originalPrice > product.price
      ? calculateDiscount(product.originalPrice, product.price)
      : 0;

  const galleryImages = [product.image];

  const handleAddToCart = () => {
    addItem(product, quantity);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const incrementQty = () => setQuantity((q) => Math.min(q + 1, 99));
  const decrementQty = () => setQuantity((q) => Math.max(q - 1, 1));

  const categoryMap: Record<string, string> = {
    'fruit-vegetables': 'Fruit & Vegetables',
    beverages: 'Beverages',
    'dry-foods': 'Dry Foods',
    household: 'Household & Cleaning',
    'health-beauty': 'Health & Beauty',
    baby: 'Baby',
    housewares: 'Housewares',
    electrical: 'Electrical',
    liquor: 'Liquor',
    'pet-food': 'Animal & Pet Food',
  };

  return (
    <div className="pb-24 md:pb-8">
      {/* Breadcrumb */}
      <section className="border-b border-gray-100">
        <Container>
          <nav className="flex items-center gap-2 py-4 text-sm text-gray-500 overflow-x-auto">
            <Link to="/" className="hover:text-brand-primary transition-colors whitespace-nowrap">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 flex-shrink-0" />
            <Link to="/shop" className="hover:text-brand-primary transition-colors whitespace-nowrap">
              Shop
            </Link>
            <ChevronRight className="w-3.5 h-3.5 flex-shrink-0" />
            <Link
              to={`/shop?category=${product.category}`}
              className="hover:text-brand-primary transition-colors whitespace-nowrap"
            >
              {categoryMap[product.category] || product.category}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 flex-shrink-0" />
            <span className="text-gray-900 font-medium truncate">{product.name}</span>
          </nav>
        </Container>
      </section>

      {/* Main Product Section */}
      <section className="py-8 lg:py-12">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
            {/* Image Gallery */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col-reverse sm:flex-row gap-4"
            >
              {/* Thumbnails */}
              <div className="flex sm:flex-col gap-3 sm:gap-4">
                {galleryImages.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden border-2 transition-all duration-200 flex-shrink-0 ${
                      selectedImage === idx
                        ? 'border-brand-primary shadow-md shadow-brand-primary/10'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} thumbnail ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>

              {/* Main Image */}
              <div className="relative flex-1 aspect-square rounded-2xl overflow-hidden bg-gray-50">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={selectedImage}
                    src={galleryImages[selectedImage]}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                  />
                </AnimatePresence>

                {/* Badges on image */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  {discount > 0 && <Badge variant="discount">-{discount}%</Badge>}
                  {product.isNew && <Badge variant="new">New</Badge>}
                  {product.isSpecial && <Badge variant="sale">Special</Badge>}
                </div>

                {/* Share button */}
                <button className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-sm hover:bg-white transition-colors">
                  <Share2 className="w-4 h-4 text-gray-600" />
                </button>
              </div>
            </motion.div>

            {/* Product Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex flex-col"
            >
              {/* Brand */}
              <p className="text-sm font-medium text-brand-primary mb-1">{product.brand}</p>

              {/* Name */}
              <h1 className="font-[var(--font-family-display)] text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-3 mb-5">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4.5 h-4.5 ${
                        i < Math.floor(product.rating)
                          ? 'fill-amber-400 text-amber-400'
                          : i < product.rating
                          ? 'fill-amber-200 text-amber-400'
                          : 'fill-gray-200 text-gray-200'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm font-medium text-gray-900">{product.rating}</span>
                <span className="text-sm text-gray-400">|</span>
                <span className="text-sm text-gray-500">
                  {product.reviewCount} reviews
                </span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-3 mb-6">
                <span className="text-3xl sm:text-4xl font-bold text-gray-900">
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <span className="text-lg text-gray-400 line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
                {(product.unit || product.weight) && (
                  <span className="text-sm text-gray-400 ml-1">
                    / {product.unit || product.weight}
                  </span>
                )}
              </div>

              {/* Stock status */}
              <div className="mb-6">
                {product.inStock ? (
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-600">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    In Stock
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-red-500">
                    <span className="w-2 h-2 rounded-full bg-red-500" />
                    Out of Stock
                  </span>
                )}
              </div>

              {/* Divider */}
              <div className="border-t border-gray-100 mb-6" />

              {/* Quantity + Add to Cart */}
              <div className="flex flex-col sm:flex-row items-stretch gap-4 mb-4">
                {/* Quantity Selector */}
                <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden h-14">
                  <button
                    onClick={decrementQty}
                    disabled={quantity <= 1}
                    className="w-12 h-full flex items-center justify-center text-gray-500 hover:bg-gray-50 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-14 text-center font-semibold text-gray-900 text-lg select-none">
                    {quantity}
                  </span>
                  <button
                    onClick={incrementQty}
                    className="w-12 h-full flex items-center justify-center text-gray-500 hover:bg-gray-50 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                {/* Add to Cart */}
                <Button
                  variant="primary"
                  size="lg"
                  className="flex-1 h-14 text-base rounded-xl"
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                >
                  <AnimatePresence mode="wait">
                    {addedToCart ? (
                      <motion.span
                        key="added"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        className="flex items-center gap-2"
                      >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                        </svg>
                        Added to Cart
                      </motion.span>
                    ) : (
                      <motion.span
                        key="add"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        className="flex items-center gap-2"
                      >
                        <ShoppingCart className="w-5 h-5" />
                        Add to Cart
                      </motion.span>
                    )}
                  </AnimatePresence>
                </Button>
              </div>

              {/* Favourite */}
              <button
                onClick={() => setIsFavorite(!isFavorite)}
                className="flex items-center justify-center gap-2 w-full py-3 border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:border-brand-primary hover:text-brand-primary transition-all mb-8"
              >
                <Heart
                  className={`w-4.5 h-4.5 transition-colors ${
                    isFavorite || product.isFavorite
                      ? 'fill-brand-primary text-brand-primary'
                      : ''
                  }`}
                />
                {isFavorite || product.isFavorite ? 'Added to Favourites' : 'Add to Favourites'}
              </button>

              {/* Trust Indicators */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                {[
                  {
                    icon: ShieldCheck,
                    title: 'Fresh Guarantee',
                    desc: '100% fresh or your money back',
                  },
                  {
                    icon: Truck,
                    title: 'Free Delivery',
                    desc: 'On orders over $50',
                  },
                  {
                    icon: RotateCcw,
                    title: 'Easy Returns',
                    desc: '30-day return policy',
                  },
                ].map(({ icon: Icon, title, desc }) => (
                  <div
                    key={title}
                    className="flex items-start gap-3 p-4 rounded-xl bg-gray-50 border border-gray-100"
                  >
                    <div className="w-9 h-9 rounded-lg bg-brand-primary/8 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Icon className="w-4.5 h-4.5 text-brand-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">{title}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Product Details Tabs */}
      <section className="py-8 lg:py-12 border-t border-gray-100">
        <Container>
          <div className="max-w-3xl">
            {/* Description */}
            {product.description && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className="mb-10"
              >
                <h2 className="font-[var(--font-family-display)] text-xl font-bold text-gray-900 mb-4">
                  About this product
                </h2>
                <p className="text-gray-600 leading-relaxed">{product.description}</p>
              </motion.div>
            )}

            {/* Nutrition Table */}
            {product.nutrition && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="mb-10"
              >
                <h2 className="font-[var(--font-family-display)] text-xl font-bold text-gray-900 mb-4">
                  Nutrition Information
                </h2>
                <div className="rounded-xl border border-gray-200 overflow-hidden">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-gray-50 border-b border-gray-200">
                        <th className="text-left py-3 px-5 font-semibold text-gray-900">
                          Nutrient
                        </th>
                        <th className="text-right py-3 px-5 font-semibold text-gray-900">
                          Per Serving
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { label: 'Calories', value: `${product.nutrition.calories} kcal` },
                        { label: 'Fat', value: `${product.nutrition.fat}g` },
                        { label: 'Carbohydrates', value: `${product.nutrition.carbs}g` },
                        { label: 'Protein', value: `${product.nutrition.protein}g` },
                        { label: 'Fibre', value: `${product.nutrition.fiber}g` },
                        { label: 'Sugar', value: `${product.nutrition.sugar}g` },
                      ].map(({ label, value }, idx, arr) => (
                        <tr
                          key={label}
                          className={idx < arr.length - 1 ? 'border-b border-gray-100' : ''}
                        >
                          <td className="py-3 px-5 text-gray-600">{label}</td>
                          <td className="py-3 px-5 text-right font-medium text-gray-900">
                            {value}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}

            {/* Ingredients */}
            {product.ingredients && product.ingredients.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.15 }}
              >
                <h2 className="font-[var(--font-family-display)] text-xl font-bold text-gray-900 mb-4">
                  Ingredients
                </h2>
                <p className="text-gray-600 leading-relaxed">
                  {product.ingredients.join(', ')}
                </p>
              </motion.div>
            )}
          </div>
        </Container>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="py-8 lg:py-12 border-t border-gray-100">
          <Container>
            <div className="flex items-end justify-between mb-8">
              <div>
                <h2 className="font-[var(--font-family-display)] text-xl sm:text-2xl font-bold text-gray-900">
                  You May Also Like
                </h2>
                <p className="text-gray-500 mt-1 text-sm">
                  More from {categoryMap[product.category] || product.category}
                </p>
              </div>
              <Link
                to={`/shop?category=${product.category}`}
                className="hidden sm:flex items-center gap-1.5 text-sm font-medium text-brand-primary hover:text-brand-primary-dark transition-colors"
              >
                View All
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {relatedProducts.map((rp) => (
                <Link
                  key={rp.id}
                  to={`/product/${rp.id}`}
                  className="group"
                >
                  <div className="relative aspect-square rounded-xl overflow-hidden bg-gray-50 mb-3 border border-gray-100 group-hover:shadow-md transition-shadow duration-300">
                    <img
                      src={rp.image}
                      alt={rp.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {rp.originalPrice && rp.originalPrice > rp.price && (
                      <Badge variant="discount" className="absolute top-2 left-2">
                        -{calculateDiscount(rp.originalPrice, rp.price)}%
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs text-gray-400 mb-0.5">{rp.brand}</p>
                  <h3 className="text-sm font-semibold text-gray-900 group-hover:text-brand-primary transition-colors line-clamp-2">
                    {rp.name}
                  </h3>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-sm font-bold text-gray-900">
                      {formatPrice(rp.price)}
                    </span>
                    {rp.originalPrice && rp.originalPrice > rp.price && (
                      <span className="text-xs text-gray-400 line-through">
                        {formatPrice(rp.originalPrice)}
                      </span>
                    )}
                  </div>
                </Link>
              ))}
            </div>
            <div className="mt-6 text-center sm:hidden">
              <Link
                to={`/shop?category=${product.category}`}
                className="text-sm font-medium text-brand-primary hover:text-brand-primary-dark transition-colors"
              >
                View All →
              </Link>
            </div>
          </Container>
        </section>
      )}

      {/* Mobile Sticky Add to Cart */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-200 px-4 py-3 shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
        <div className="flex items-center gap-3">
          <div className="flex-shrink-0">
            <p className="text-lg font-bold text-gray-900">{formatPrice(product.price)}</p>
            {discount > 0 && (
              <p className="text-xs text-brand-primary font-semibold">Save {discount}%</p>
            )}
          </div>
          <Button
            variant="primary"
            size="lg"
            className="flex-1 h-12 rounded-xl"
            onClick={handleAddToCart}
            disabled={!product.inStock}
          >
            <ShoppingCart className="w-4.5 h-4.5" />
            {product.inStock ? 'Add to Cart' : 'Out of Stock'}
          </Button>
        </div>
      </div>
    </div>
  );
}
