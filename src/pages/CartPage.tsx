import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ShoppingCart,
  Plus,
  Minus,
  Trash2,
  ArrowRight,
  ArrowLeft,
  Tag,
  X,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/lib/utils';

export default function CartPage() {
  const { items, updateQuantity, removeItem, totalPrice, totalItems, clearCart } = useCart();
  const [couponCode, setCouponCode] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);
  const [couponError, setCouponError] = useState('');

  const subtotal = totalPrice;
  const deliveryFee = subtotal > 50 ? 0 : 5.99;
  const discount = couponApplied ? subtotal * 0.1 : 0;
  const total = subtotal + deliveryFee - discount;

  const handleApplyCoupon = () => {
    if (couponCode.trim().toUpperCase() === 'SAVE10') {
      setCouponApplied(true);
      setCouponError('');
    } else {
      setCouponError('Invalid coupon code');
      setCouponApplied(false);
    }
  };

  if (items.length === 0) {
    return (
      <section className="py-16 lg:py-24 min-h-[60vh] flex items-center">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center text-center max-w-md mx-auto"
          >
            <div className="w-32 h-32 bg-brand-primary/5 rounded-full flex items-center justify-center mb-6">
              <ShoppingBag className="w-16 h-16 text-brand-primary/30" />
            </div>
            <h1 className="font-[var(--font-family-display)] text-2xl font-bold text-gray-900 mb-3">
              Your cart is empty
            </h1>
            <p className="text-gray-500 text-sm mb-8 leading-relaxed">
              Looks like you haven't added any items to your cart yet. Start shopping to fill it up!
            </p>
            <Link to="/shop">
              <Button variant="primary" size="lg">
                <ShoppingCart className="w-5 h-5" />
                Start Shopping
              </Button>
            </Link>
          </motion.div>
        </Container>
      </section>
    );
  }

  return (
    <section className="py-8 lg:py-12">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
            <Link to="/" className="hover:text-brand-primary transition-colors">Home</Link>
            <span>/</span>
            <span className="text-gray-900 font-medium">Shopping Cart</span>
          </nav>

          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="font-[var(--font-family-display)] text-2xl lg:text-3xl font-bold text-gray-900">
                Shopping Cart
              </h1>
              <p className="text-gray-500 text-sm mt-1">{totalItems} item{totalItems !== 1 ? 's' : ''} in your cart</p>
            </div>
            <button
              onClick={clearCart}
              className="text-sm text-gray-400 hover:text-red-500 transition-colors font-medium"
            >
              Clear Cart
            </button>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Cart Items */}
            <div className="flex-1">
              {/* Desktop table header */}
              <div className="hidden lg:grid lg:grid-cols-[2fr_1fr_1fr_1fr_auto] gap-4 px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider border-b border-gray-100">
                <span>Product</span>
                <span className="text-center">Price</span>
                <span className="text-center">Quantity</span>
                <span className="text-right">Total</span>
                <span className="w-8" />
              </div>

              <AnimatePresence mode="popLayout">
                {items.map((item) => (
                  <motion.div
                    key={item.product.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    transition={{ duration: 0.25 }}
                    className="lg:grid lg:grid-cols-[2fr_1fr_1fr_1fr_auto] gap-4 items-center py-5 border-b border-gray-100 px-2"
                  >
                    {/* Product info */}
                    <div className="flex gap-4">
                      <div className="w-20 h-20 lg:w-24 lg:h-24 rounded-xl overflow-hidden bg-gray-50 flex-shrink-0">
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs text-brand-primary font-medium">{item.product.brand}</p>
                        <h3 className="text-sm font-semibold text-gray-900 mt-0.5 truncate">
                          {item.product.name}
                        </h3>
                        {item.product.weight && (
                          <span className="text-xs text-gray-400 mt-1 inline-block">{item.product.weight}</span>
                        )}
                        {item.product.inStock ? (
                          <span className="text-xs text-green-600 font-medium mt-2 inline-block">In Stock</span>
                        ) : (
                          <span className="text-xs text-red-500 font-medium mt-2 inline-block">Out of Stock</span>
                        )}
                      </div>
                    </div>

                    {/* Price */}
                    <div className="hidden lg:block text-center">
                      <span className="text-sm font-semibold text-gray-900">
                        {formatPrice(item.product.price)}
                      </span>
                      {item.product.originalPrice && (
                        <span className="block text-xs text-gray-400 line-through">
                          {formatPrice(item.product.originalPrice)}
                        </span>
                      )}
                    </div>

                    {/* Mobile price */}
                    <div className="lg:hidden flex items-center justify-between mt-3">
                      <span className="text-sm font-semibold text-brand-primary">
                        {formatPrice(item.product.price)}
                      </span>
                      <span className="text-sm font-semibold text-gray-900">
                        {formatPrice(item.product.price * item.quantity)}
                      </span>
                    </div>

                    {/* Quantity controls */}
                    <div className="flex items-center justify-center">
                      <div className="flex items-center border-2 border-gray-200 rounded-xl overflow-hidden">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="p-2.5 hover:bg-gray-50 transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-10 text-center text-sm font-semibold">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="p-2.5 hover:bg-gray-50 transition-colors"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Line total (desktop) */}
                    <div className="hidden lg:block text-right">
                      <span className="text-sm font-bold text-gray-900">
                        {formatPrice(item.product.price * item.quantity)}
                      </span>
                    </div>

                    {/* Remove button */}
                    <div className="flex justify-end lg:justify-center">
                      <button
                        onClick={() => removeItem(item.product.id)}
                        className="p-2 text-gray-300 hover:text-red-500 transition-colors rounded-lg hover:bg-red-50"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4.5 h-4.5" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {/* Continue Shopping */}
              <div className="mt-6">
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2 text-sm font-medium text-brand-primary hover:text-brand-primary-dark transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Continue Shopping
                </Link>
              </div>
            </div>

            {/* Order Summary Sidebar */}
            <div className="w-full lg:w-[380px] flex-shrink-0">
              <div className="bg-gray-50 rounded-2xl p-6 lg:sticky lg:top-28">
                <h2 className="font-[var(--font-family-display)] text-lg font-bold text-gray-900 mb-5">
                  Order Summary
                </h2>

                {/* Coupon */}
                <div className="mb-5">
                  <label className="text-sm font-medium text-gray-700 mb-2 block">Coupon Code</label>
                  <div className="flex gap-2">
                    <div className="flex-1 relative">
                      <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        type="text"
                        value={couponCode}
                        onChange={(e) => {
                          setCouponCode(e.target.value);
                          setCouponError('');
                        }}
                        placeholder="Enter code"
                        disabled={couponApplied}
                        className="w-full pl-9 pr-3 py-2.5 text-sm border-2 border-gray-200 rounded-xl bg-white transition-all duration-200 outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/10 disabled:opacity-50"
                      />
                      {couponApplied && (
                        <button
                          onClick={() => {
                            setCouponApplied(false);
                            setCouponCode('');
                          }}
                          className="absolute right-2 top-1/2 -translate-y-1/2 p-1 hover:bg-gray-100 rounded-full"
                        >
                          <X className="w-3.5 h-3.5 text-gray-400" />
                        </button>
                      )}
                    </div>
                    <Button
                      variant={couponApplied ? 'secondary' : 'primary'}
                      size="sm"
                      onClick={handleApplyCoupon}
                      disabled={couponApplied || !couponCode.trim()}
                    >
                      {couponApplied ? 'Applied' : 'Apply'}
                    </Button>
                  </div>
                  {couponError && (
                    <p className="text-xs text-red-500 mt-1.5">{couponError}</p>
                  )}
                  {couponApplied && (
                    <p className="text-xs text-green-600 mt-1.5 font-medium">Coupon SAVE10 applied — 10% off!</p>
                  )}
                </div>

                <div className="space-y-3 pb-4 border-b border-gray-200">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Subtotal ({totalItems} items)</span>
                    <span className="font-medium text-gray-900">{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500 flex items-center gap-1.5">
                      <Truck className="w-4 h-4" />
                      Delivery
                    </span>
                    <span className={`font-medium ${deliveryFee === 0 ? 'text-green-600' : 'text-gray-900'}`}>
                      {deliveryFee === 0 ? 'Free' : formatPrice(deliveryFee)}
                    </span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-sm">
                      <span className="text-green-600">Discount (10%)</span>
                      <span className="font-medium text-green-600">-{formatPrice(discount)}</span>
                    </div>
                  )}
                </div>

                <div className="flex justify-between items-center py-4">
                  <span className="text-base font-semibold text-gray-900">Total</span>
                  <span className="text-xl font-bold text-gray-900">{formatPrice(total)}</span>
                </div>

                {deliveryFee === 0 && (
                  <div className="flex items-center gap-2 bg-green-50 text-green-700 text-xs font-medium px-3 py-2 rounded-lg mb-5">
                    <Truck className="w-4 h-4 flex-shrink-0" />
                    You qualify for free delivery!
                  </div>
                )}
                {deliveryFee > 0 && (
                  <p className="text-xs text-gray-400 mb-5">
                    Add {formatPrice(50 - subtotal)} more for free delivery
                  </p>
                )}

                <Link to="/checkout">
                  <Button variant="primary" fullWidth size="lg">
                    Proceed to Checkout
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>

                <div className="mt-4 flex items-center justify-center gap-4 text-xs text-gray-400">
                  <div className="flex items-center gap-1">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                      <path d="M7 11V7a5 5 0 0110 0v4" />
                    </svg>
                    Secure Checkout
                  </div>
                  <span>•</span>
                  <div>SSL Encrypted</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
