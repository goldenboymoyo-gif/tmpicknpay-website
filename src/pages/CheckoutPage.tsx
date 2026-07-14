import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import {
  ShoppingCart,
  MapPin,
  Truck,
  CreditCard,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  Store,
  Clock,
  Shield,
  ChevronDown,
  Package,
  Check,
} from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/lib/utils';
import { stores } from '@/data';

const STEPS = [
  { id: 1, label: 'Cart Review', icon: ShoppingCart },
  { id: 2, label: 'Delivery Address', icon: MapPin },
  { id: 3, label: 'Delivery Method', icon: Truck },
  { id: 4, label: 'Payment', icon: CreditCard },
  { id: 5, label: 'Confirmation', icon: CheckCircle2 },
];

interface AddressForm {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  province: string;
  notes: string;
}

export default function CheckoutPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [deliveryMethod, setDeliveryMethod] = useState<'delivery' | 'collection'>('delivery');
  const [selectedStore, setSelectedStore] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('');
  const [orderNumber, setOrderNumber] = useState('');
  const { items, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AddressForm>();

  const subtotal = totalPrice;
  const deliveryFee = deliveryMethod === 'delivery' ? (subtotal > 50 ? 0 : 5.99) : 0;
  const total = subtotal + deliveryFee;

  const handleNext = () => {
    if (currentStep < 5) setCurrentStep(currentStep + 1);
  };

  const handleBack = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const handlePlaceOrder = () => {
    const num = `TMP-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
    setOrderNumber(num);
    setCurrentStep(5);
    clearCart();
  };

  const onAddressSubmit = () => {
    handleNext();
  };

  if (items.length === 0 && currentStep !== 5) {
    return (
      <section className="py-16 lg:py-24 min-h-[60vh] flex items-center">
        <Container>
          <div className="flex flex-col items-center text-center max-w-md mx-auto">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6">
              <ShoppingCart className="w-12 h-12 text-gray-300" />
            </div>
            <h1 className="font-[var(--font-family-display)] text-2xl font-bold text-gray-900 mb-3">
              Your cart is empty
            </h1>
            <p className="text-gray-500 text-sm mb-8">Add items before checking out.</p>
            <Link to="/shop">
              <Button variant="primary" size="lg">Start Shopping</Button>
            </Link>
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section className="py-8 lg:py-12 min-h-[70vh]">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* Progress indicator */}
          <div className="mb-8 lg:mb-12">
            <div className="flex items-center justify-between max-w-3xl mx-auto">
              {STEPS.map((step, index) => {
                const Icon = step.icon;
                const isActive = currentStep === step.id;
                const isCompleted = currentStep > step.id;
                return (
                  <div key={step.id} className="flex items-center flex-1 last:flex-initial">
                    <div className="flex flex-col items-center">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                          isCompleted
                            ? 'bg-green-500 text-white'
                            : isActive
                            ? 'bg-brand-primary text-white shadow-lg shadow-brand-primary/30'
                            : 'bg-gray-100 text-gray-400'
                        }`}
                      >
                        {isCompleted ? (
                          <Check className="w-5 h-5" />
                        ) : (
                          <Icon className="w-5 h-5" />
                        )}
                      </div>
                      <span
                        className={`text-xs mt-2 font-medium hidden sm:block ${
                          isActive ? 'text-brand-primary' : isCompleted ? 'text-green-600' : 'text-gray-400'
                        }`}
                      >
                        {step.label}
                      </span>
                    </div>
                    {index < STEPS.length - 1 && (
                      <div className="flex-1 mx-2 sm:mx-4">
                        <div
                          className={`h-0.5 rounded-full transition-all duration-500 ${
                            isCompleted ? 'bg-green-500' : 'bg-gray-200'
                          }`}
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            {/* Step 1: Cart Review */}
            {currentStep === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
              >
                <h2 className="font-[var(--font-family-display)] text-xl font-bold text-gray-900 mb-6">
                  Review Your Cart
                </h2>
                <div className="grid lg:grid-cols-[1fr_380px] gap-8">
                  <div className="space-y-3">
                    {items.map((item) => (
                      <div
                        key={item.product.id}
                        className="flex gap-4 p-4 bg-gray-50 rounded-xl"
                      >
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-16 h-16 rounded-lg object-cover"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs text-brand-primary font-medium">{item.product.brand}</p>
                          <h4 className="text-sm font-medium text-gray-900 truncate">{item.product.name}</h4>
                          <div className="flex items-center justify-between mt-2">
                            <span className="text-xs text-gray-500">Qty: {item.quantity}</span>
                            <span className="text-sm font-bold text-gray-900">
                              {formatPrice(item.product.price * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="bg-gray-50 rounded-2xl p-6 h-fit lg:sticky lg:top-28">
                    <h3 className="font-semibold text-gray-900 mb-4">Order Summary</h3>
                    <div className="space-y-2 text-sm mb-4 pb-4 border-b border-gray-200">
                      <div className="flex justify-between">
                        <span className="text-gray-500">Subtotal</span>
                        <span className="font-medium">{formatPrice(subtotal)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Delivery</span>
                        <span className="font-medium">{deliveryFee === 0 ? 'Free' : formatPrice(deliveryFee)}</span>
                      </div>
                    </div>
                    <div className="flex justify-between font-bold text-lg">
                      <span>Total</span>
                      <span>{formatPrice(total)}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 2: Delivery Address */}
            {currentStep === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
              >
                <h2 className="font-[var(--font-family-display)] text-xl font-bold text-gray-900 mb-6">
                  Delivery Address
                </h2>
                <form onSubmit={handleSubmit(onAddressSubmit)} className="max-w-2xl">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-1.5 block">First Name</label>
                      <input
                        {...register('firstName', { required: 'First name is required' })}
                        className="w-full px-4 py-3 text-sm border-2 border-gray-200 rounded-xl bg-white transition-all duration-200 outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/10"
                        placeholder="John"
                      />
                      {errors.firstName && <p className="text-xs text-red-500 mt-1">{errors.firstName.message}</p>}
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-1.5 block">Last Name</label>
                      <input
                        {...register('lastName', { required: 'Last name is required' })}
                        className="w-full px-4 py-3 text-sm border-2 border-gray-200 rounded-xl bg-white transition-all duration-200 outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/10"
                        placeholder="Doe"
                      />
                      {errors.lastName && <p className="text-xs text-red-500 mt-1">{errors.lastName.message}</p>}
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-1.5 block">Email</label>
                      <input
                        type="email"
                        {...register('email', {
                          required: 'Email is required',
                          pattern: { value: /^\S+@\S+\.\S+$/, message: 'Invalid email' },
                        })}
                        className="w-full px-4 py-3 text-sm border-2 border-gray-200 rounded-xl bg-white transition-all duration-200 outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/10"
                        placeholder="john@example.com"
                      />
                      {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-1.5 block">Phone</label>
                      <input
                        type="tel"
                        {...register('phone', { required: 'Phone is required' })}
                        className="w-full px-4 py-3 text-sm border-2 border-gray-200 rounded-xl bg-white transition-all duration-200 outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/10"
                        placeholder="+263 77 123 4567"
                      />
                      {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone.message}</p>}
                    </div>
                  </div>
                  <div className="mt-4">
                    <label className="text-sm font-medium text-gray-700 mb-1.5 block">Street Address</label>
                    <input
                      {...register('address', { required: 'Address is required' })}
                      className="w-full px-4 py-3 text-sm border-2 border-gray-200 rounded-xl bg-white transition-all duration-200 outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/10"
                      placeholder="123 Main Street, Avondale"
                    />
                    {errors.address && <p className="text-xs text-red-500 mt-1">{errors.address.message}</p>}
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4 mt-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-1.5 block">City</label>
                      <input
                        {...register('city', { required: 'City is required' })}
                        className="w-full px-4 py-3 text-sm border-2 border-gray-200 rounded-xl bg-white transition-all duration-200 outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/10"
                        placeholder="Harare"
                      />
                      {errors.city && <p className="text-xs text-red-500 mt-1">{errors.city.message}</p>}
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-1.5 block">Province</label>
                      <input
                        {...register('province', { required: 'Province is required' })}
                        className="w-full px-4 py-3 text-sm border-2 border-gray-200 rounded-xl bg-white transition-all duration-200 outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/10"
                        placeholder="Harare"
                      />
                      {errors.province && <p className="text-xs text-red-500 mt-1">{errors.province.message}</p>}
                    </div>
                  </div>
                  <div className="mt-4">
                    <label className="text-sm font-medium text-gray-700 mb-1.5 block">
                      Delivery Notes <span className="text-gray-400 font-normal">(optional)</span>
                    </label>
                    <textarea
                      {...register('notes')}
                      rows={3}
                      className="w-full px-4 py-3 text-sm border-2 border-gray-200 rounded-xl bg-white transition-all duration-200 outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/10 resize-none"
                      placeholder="Gate code, landmark, etc."
                    />
                  </div>
                </form>
              </motion.div>
            )}

            {/* Step 3: Delivery Method */}
            {currentStep === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
              >
                <h2 className="font-[var(--font-family-display)] text-xl font-bold text-gray-900 mb-6">
                  Choose Delivery Method
                </h2>
                <div className="grid sm:grid-cols-2 gap-4 max-w-2xl">
                  <button
                    onClick={() => setDeliveryMethod('delivery')}
                    className={`p-6 rounded-2xl border-2 text-left transition-all duration-200 ${
                      deliveryMethod === 'delivery'
                        ? 'border-brand-primary bg-brand-primary/5 shadow-lg shadow-brand-primary/10'
                        : 'border-gray-200 hover:border-gray-300 bg-white'
                    }`}
                  >
                    <div className="w-12 h-12 rounded-xl bg-brand-primary/10 flex items-center justify-center mb-4">
                      <Truck className="w-6 h-6 text-brand-primary" />
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-1">Home Delivery</h3>
                    <p className="text-sm text-gray-500 mb-3">Delivered to your door in 2-4 hours</p>
                    <p className="text-sm font-bold text-brand-primary">
                      {subtotal > 0 && subtotal <= 50 ? formatPrice(5.99) : 'Free'}
                    </p>
                  </button>

                  <button
                    onClick={() => setDeliveryMethod('collection')}
                    className={`p-6 rounded-2xl border-2 text-left transition-all duration-200 ${
                      deliveryMethod === 'collection'
                        ? 'border-brand-primary bg-brand-primary/5 shadow-lg shadow-brand-primary/10'
                        : 'border-gray-200 hover:border-gray-300 bg-white'
                    }`}
                  >
                    <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center mb-4">
                      <Store className="w-6 h-6 text-green-600" />
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-1">Click & Collect</h3>
                    <p className="text-sm text-gray-500 mb-3">Ready for pickup in 60 minutes</p>
                    <p className="text-sm font-bold text-green-600">Free</p>
                  </button>
                </div>

                {deliveryMethod === 'collection' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="mt-6 max-w-2xl"
                  >
                    <label className="text-sm font-medium text-gray-700 mb-3 block">Select Store</label>
                    <div className="space-y-3">
                      {stores.map((store) => (
                        <button
                          key={store.id}
                          onClick={() => setSelectedStore(store.id)}
                          className={`w-full p-4 rounded-xl border-2 text-left transition-all duration-200 flex items-start gap-4 ${
                            selectedStore === store.id
                              ? 'border-brand-primary bg-brand-primary/5'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <div className={`w-5 h-5 rounded-full border-2 flex-shrink-0 mt-0.5 flex items-center justify-center transition-colors ${
                            selectedStore === store.id ? 'border-brand-primary' : 'border-gray-300'
                          }`}>
                            {selectedStore === store.id && (
                              <div className="w-2.5 h-2.5 rounded-full bg-brand-primary" />
                            )}
                          </div>
                          <div className="flex-1">
                            <h4 className="text-sm font-semibold text-gray-900">{store.name}</h4>
                            <p className="text-xs text-gray-500 mt-0.5">{store.address}</p>
                            <div className="flex items-center gap-3 mt-2 text-xs text-gray-400">
                              <span className="flex items-center gap-1">
                                <MapPin className="w-3 h-3" />
                                {store.region}
                              </span>
                              <span className="flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {store.hours.split(',')[0]}
                              </span>
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </motion.div>
            )}

            {/* Step 4: Payment */}
            {currentStep === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
              >
                <h2 className="font-[var(--font-family-display)] text-xl font-bold text-gray-900 mb-6">
                  Payment Method
                </h2>
                <div className="max-w-2xl">
                  <div className="space-y-3 mb-6">
                    {[
                      { id: 'visa', label: 'Visa / Mastercard', icon: '💳' },
                      { id: 'ecocash', label: 'EcoCash', icon: '📱' },
                      { id: 'zimswitch', label: 'Zimswitch', icon: '🏦' },
                    ].map((method) => (
                      <button
                        key={method.id}
                        onClick={() => setPaymentMethod(method.id)}
                        className={`w-full p-4 rounded-xl border-2 text-left transition-all duration-200 flex items-center gap-4 ${
                          paymentMethod === method.id
                            ? 'border-brand-primary bg-brand-primary/5'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <span className="text-2xl">{method.icon}</span>
                        <div className="flex-1">
                          <h4 className="text-sm font-semibold text-gray-900">{method.label}</h4>
                        </div>
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                          paymentMethod === method.id ? 'border-brand-primary' : 'border-gray-300'
                        }`}>
                          {paymentMethod === method.id && (
                            <div className="w-2.5 h-2.5 rounded-full bg-brand-primary" />
                          )}
                        </div>
                      </button>
                    ))}
                  </div>

                  {paymentMethod === 'visa' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-gray-50 rounded-2xl p-6 space-y-4"
                    >
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-1.5 block">Card Number</label>
                        <input
                          type="text"
                          placeholder="1234 5678 9012 3456"
                          maxLength={19}
                          className="w-full px-4 py-3 text-sm border-2 border-gray-200 rounded-xl bg-white transition-all duration-200 outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/10"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium text-gray-700 mb-1.5 block">Expiry</label>
                          <input
                            type="text"
                            placeholder="MM/YY"
                            maxLength={5}
                            className="w-full px-4 py-3 text-sm border-2 border-gray-200 rounded-xl bg-white transition-all duration-200 outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/10"
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-700 mb-1.5 block">CVV</label>
                          <input
                            type="text"
                            placeholder="123"
                            maxLength={4}
                            className="w-full px-4 py-3 text-sm border-2 border-gray-200 rounded-xl bg-white transition-all duration-200 outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/10"
                          />
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-400 pt-1">
                        <Shield className="w-4 h-4" />
                        Your card info is securely processed. We never store card details.
                      </div>
                    </motion.div>
                  )}

                  {paymentMethod === 'ecocash' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-gray-50 rounded-2xl p-6"
                    >
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-1.5 block">EcoCash Number</label>
                        <input
                          type="tel"
                          placeholder="+263 77 123 4567"
                          className="w-full px-4 py-3 text-sm border-2 border-gray-200 rounded-xl bg-white transition-all duration-200 outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/10"
                        />
                        <p className="text-xs text-gray-400 mt-2">You will receive a payment prompt on your phone.</p>
                      </div>
                    </motion.div>
                  )}

                  {paymentMethod === 'zimswitch' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-gray-50 rounded-2xl p-6"
                    >
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-1.5 block">Zimswitch Card Number</label>
                        <input
                          type="text"
                          placeholder="1234 5678 9012 3456"
                          className="w-full px-4 py-3 text-sm border-2 border-gray-200 rounded-xl bg-white transition-all duration-200 outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/10"
                        />
                        <p className="text-xs text-gray-400 mt-2">Enter your Zimswitch-enabled bank card details.</p>
                      </div>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            )}

            {/* Step 5: Confirmation */}
            {currentStep === 5 && (
              <motion.div
                key="step5"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="max-w-lg mx-auto text-center py-8"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', damping: 12, delay: 0.2 }}
                  className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.4, type: 'spring', damping: 10 }}
                  >
                    <CheckCircle2 className="w-14 h-14 text-green-500" />
                  </motion.div>
                </motion.div>

                <h1 className="font-[var(--font-family-display)] text-2xl lg:text-3xl font-bold text-gray-900 mb-3">
                  Order Confirmed!
                </h1>
                <p className="text-gray-500 text-sm mb-8">
                  Thank you for your order. We're processing it now.
                </p>

                <div className="bg-gray-50 rounded-2xl p-6 mb-8 text-left">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-sm text-gray-500">Order Number</span>
                    <span className="font-mono font-bold text-brand-primary">{orderNumber}</span>
                  </div>
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-sm text-gray-500">Delivery Method</span>
                    <span className="text-sm font-medium">{deliveryMethod === 'delivery' ? 'Home Delivery' : 'Click & Collect'}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Estimated Time</span>
                    <span className="text-sm font-medium flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      {deliveryMethod === 'delivery' ? '2-4 hours' : '60 minutes'}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Link to="/login">
                    <Button variant="primary" size="lg">
                      <Package className="w-4 h-4" />
                      Login to View Orders
                    </Button>
                  </Link>
                  <Link to="/shop">
                    <Button variant="secondary" size="lg">
                      Continue Shopping
                    </Button>
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation buttons */}
          {currentStep < 5 && (
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-100">
              <button
                onClick={handleBack}
                disabled={currentStep === 1}
                className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-brand-primary transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </button>
              <Button
                variant="primary"
                size="lg"
                onClick={currentStep === 2 ? handleSubmit(onAddressSubmit) : currentStep === 4 ? handlePlaceOrder : handleNext}
              >
                {currentStep === 4 ? (
                  <>Place Order — {formatPrice(total)}</>
                ) : (
                  <>
                    Continue
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </Button>
            </div>
          )}
        </motion.div>
      </Container>
    </section>
  );
}
