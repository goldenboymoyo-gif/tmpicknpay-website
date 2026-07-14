import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  MapPin,
  Heart,
  User,
  Settings,
  LogOut,
  ChevronRight,
  Truck,
  Clock,
  Eye,
  Edit3,
  Plus,
  Trash2,
  Star,
  ShoppingBag,
} from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { formatPrice } from '@/lib/utils';

type Tab = 'overview' | 'orders' | 'addresses' | 'wishlist' | 'profile' | 'settings';

const tabs: { id: Tab; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'orders', label: 'Orders', icon: Package },
  { id: 'addresses', label: 'Addresses', icon: MapPin },
  { id: 'wishlist', label: 'Wishlist', icon: Heart },
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'settings', label: 'Settings', icon: Settings },
];

const mockOrders = [
  { id: 'TMP-A1B2C3', date: '12 Jul 2026', status: 'delivered' as const, total: 45.97, itemCount: 8 },
  { id: 'TMP-D4E5F6', date: '10 Jul 2026', status: 'shipped' as const, total: 23.49, itemCount: 4 },
  { id: 'TMP-G7H8I9', date: '8 Jul 2026', status: 'processing' as const, total: 67.93, itemCount: 12 },
  { id: 'TMP-J0K1L2', date: '5 Jul 2026', status: 'delivered' as const, total: 34.96, itemCount: 6 },
];

const mockWishlist = [
  { id: '1', name: 'Greek Yogurt 500g', brand: 'Dairy Fresh', price: 4.99, image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=200&h=200&fit=crop' },
  { id: '2', name: 'Basmati Rice 2kg', brand: 'Tropical', price: 8.99, image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=200&h=200&fit=crop' },
  { id: '3', name: 'Chicken Breast 500g', brand: 'Chillington', price: 7.99, image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82571?w=200&h=200&fit=crop' },
];

const statusConfig: Record<string, { color: string; bg: string }> = {
  pending: { color: 'text-amber-600', bg: 'bg-amber-50' },
  processing: { color: 'text-blue-600', bg: 'bg-blue-50' },
  shipped: { color: 'text-purple-600', bg: 'bg-purple-50' },
  delivered: { color: 'text-green-600', bg: 'bg-green-50' },
  cancelled: { color: 'text-red-600', bg: 'bg-red-50' },
};

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<Tab>('overview');

  return (
    <section className="py-8 lg:py-12">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* Header */}
          <div className="mb-8">
            <h1 className="font-[var(--font-family-display)] text-2xl lg:text-3xl font-bold text-gray-900">
              My Account
            </h1>
            <p className="text-gray-500 text-sm mt-1">Manage your orders, profile, and preferences</p>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Mobile tabs - scrollable horizontal */}
            <div className="lg:hidden overflow-x-auto -mx-4 px-4">
              <div className="flex gap-2 min-w-max pb-2">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                        activeTab === tab.id
                          ? 'bg-brand-primary text-white shadow-md shadow-brand-primary/20'
                          : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Desktop sidebar */}
            <aside className="hidden lg:block w-64 flex-shrink-0">
              <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden sticky top-28">
                {/* User info */}
                <div className="p-5 border-b border-gray-100 bg-gray-50">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-brand-primary/10 flex items-center justify-center">
                      <span className="text-brand-primary font-bold text-lg font-[var(--font-family-display)]">JD</span>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-gray-900">John Doe</h3>
                      <p className="text-xs text-gray-500">john@example.com</p>
                    </div>
                  </div>
                </div>

                <nav className="p-2">
                  {tabs.map((tab) => {
                    const Icon = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                          activeTab === tab.id
                            ? 'bg-brand-primary/8 text-brand-primary'
                            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                        }`}
                      >
                        <Icon className="w-4.5 h-4.5" />
                        {tab.label}
                      </button>
                    );
                  })}
                  <hr className="my-2 border-gray-100" />
                  <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-gray-400 hover:bg-red-50 hover:text-red-500 transition-all duration-200">
                    <LogOut className="w-4.5 h-4.5" />
                    Sign Out
                  </button>
                </nav>
              </div>
            </aside>

            {/* Content area */}
            <main className="flex-1 min-w-0">
              <AnimatePresence mode="wait">
                {/* Overview */}
                {activeTab === 'overview' && (
                  <motion.div
                    key="overview"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="bg-gradient-to-r from-brand-primary to-brand-primary-dark rounded-2xl p-6 lg:p-8 text-white mb-6">
                      <h2 className="font-[var(--font-family-display)] text-xl font-bold mb-1">Welcome back, John!</h2>
                      <p className="text-white/70 text-sm">Here's what's happening with your account.</p>
                    </div>

                    {/* Quick stats */}
                    <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                      {[
                        { label: 'Total Orders', value: '4', icon: Package, color: 'text-blue-600 bg-blue-50' },
                        { label: 'In Progress', value: '2', icon: Truck, color: 'text-purple-600 bg-purple-50' },
                        { label: 'Wishlist Items', value: '3', icon: Heart, color: 'text-pink-600 bg-pink-50' },
                      ].map((stat) => {
                        const Icon = stat.icon;
                        return (
                          <div key={stat.label} className="bg-white border border-gray-100 rounded-xl p-4">
                            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${stat.color} mb-3`}>
                              <Icon className="w-5 h-5" />
                            </div>
                            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                            <p className="text-xs text-gray-500 mt-0.5">{stat.label}</p>
                          </div>
                        );
                      })}
                    </div>

                    {/* Recent Orders */}
                    <div className="bg-white border border-gray-100 rounded-2xl">
                      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
                        <h3 className="font-semibold text-gray-900">Recent Orders</h3>
                        <button
                          onClick={() => setActiveTab('orders')}
                          className="text-xs text-brand-primary font-medium hover:text-brand-primary-dark transition-colors flex items-center gap-1"
                        >
                          View All
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="divide-y divide-gray-50">
                        {mockOrders.slice(0, 3).map((order) => (
                          <div key={order.id} className="px-6 py-4 flex items-center justify-between">
                            <div>
                              <p className="text-sm font-mono font-medium text-gray-900">{order.id}</p>
                              <p className="text-xs text-gray-500 mt-0.5">{order.date} • {order.itemCount} items</p>
                            </div>
                            <div className="flex items-center gap-3">
                              <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${statusConfig[order.status].bg} ${statusConfig[order.status].color}`}>
                                {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                              </span>
                              <span className="text-sm font-bold text-gray-900">{formatPrice(order.total)}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Orders */}
                {activeTab === 'orders' && (
                  <motion.div
                    key="orders"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                  >
                    <h2 className="font-[var(--font-family-display)] text-lg font-bold text-gray-900 mb-5">My Orders</h2>
                    <div className="space-y-4">
                      {mockOrders.map((order) => (
                        <div key={order.id} className="bg-white border border-gray-100 rounded-2xl p-5">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div>
                              <div className="flex items-center gap-3">
                                <span className="font-mono font-bold text-sm text-gray-900">{order.id}</span>
                                <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${statusConfig[order.status].bg} ${statusConfig[order.status].color}`}>
                                  {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                                </span>
                              </div>
                              <p className="text-xs text-gray-500 mt-1 flex items-center gap-1.5">
                                <Clock className="w-3 h-3" />
                                {order.date} • {order.itemCount} items
                              </p>
                            </div>
                            <div className="flex items-center gap-3">
                              <span className="text-lg font-bold text-gray-900">{formatPrice(order.total)}</span>
                              <button className="p-2 text-gray-400 hover:text-brand-primary hover:bg-brand-primary/5 rounded-lg transition-colors">
                                <Eye className="w-4.5 h-4.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Addresses */}
                {activeTab === 'addresses' && (
                  <motion.div
                    key="addresses"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="flex items-center justify-between mb-5">
                      <h2 className="font-[var(--font-family-display)] text-lg font-bold text-gray-900">My Addresses</h2>
                      <Button variant="secondary" size="sm">
                        <Plus className="w-4 h-4" />
                        Add New
                      </Button>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      {[
                        { label: 'Home', address: '123 Samora Machel Ave, Avondale, Harare', isDefault: true },
                        { label: 'Office', address: '45 Borrowdale Road, Borrowdale, Harare', isDefault: false },
                      ].map((addr, i) => (
                        <div
                          key={i}
                          className={`bg-white border-2 rounded-2xl p-5 ${
                            addr.isDefault ? 'border-brand-primary/20 bg-brand-primary/5' : 'border-gray-100'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-2">
                              <MapPin className="w-4 h-4 text-brand-primary" />
                              <span className="text-sm font-semibold text-gray-900">{addr.label}</span>
                              {addr.isDefault && (
                                <span className="text-[10px] font-bold bg-brand-primary text-white px-2 py-0.5 rounded-full">
                                  DEFAULT
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-1">
                              <button className="p-1.5 text-gray-400 hover:text-brand-primary rounded-lg hover:bg-gray-50 transition-colors">
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>
                              <button className="p-1.5 text-gray-400 hover:text-red-500 rounded-lg hover:bg-red-50 transition-colors">
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                          <p className="text-sm text-gray-600">{addr.address}</p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Wishlist */}
                {activeTab === 'wishlist' && (
                  <motion.div
                    key="wishlist"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                  >
                    <h2 className="font-[var(--font-family-display)] text-lg font-bold text-gray-900 mb-5">My Wishlist</h2>
                    <div className="space-y-3">
                      {mockWishlist.map((item) => (
                        <div key={item.id} className="bg-white border border-gray-100 rounded-xl p-4 flex items-center gap-4">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-16 h-16 rounded-lg object-cover"
                          />
                          <div className="flex-1 min-w-0">
                            <p className="text-xs text-brand-primary font-medium">{item.brand}</p>
                            <h4 className="text-sm font-semibold text-gray-900 truncate">{item.name}</h4>
                            <p className="text-sm font-bold text-gray-900 mt-1">{formatPrice(item.price)}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <Button variant="primary" size="sm">
                              <ShoppingBag className="w-3.5 h-3.5" />
                              Add
                            </Button>
                            <button className="p-2 text-gray-400 hover:text-red-500 rounded-lg hover:bg-red-50 transition-colors">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Profile */}
                {activeTab === 'profile' && (
                  <motion.div
                    key="profile"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                  >
                    <h2 className="font-[var(--font-family-display)] text-lg font-bold text-gray-900 mb-5">Edit Profile</h2>
                    <div className="bg-white border border-gray-100 rounded-2xl p-6">
                      <div className="flex items-center gap-4 mb-6 pb-6 border-b border-gray-100">
                        <div className="w-20 h-20 rounded-full bg-brand-primary/10 flex items-center justify-center">
                          <span className="text-brand-primary font-bold text-2xl font-[var(--font-family-display)]">JD</span>
                        </div>
                        <div>
                          <Button variant="secondary" size="sm">Change Photo</Button>
                          <p className="text-xs text-gray-400 mt-1.5">JPG, PNG. Max 2MB</p>
                        </div>
                      </div>
                      <div className="grid sm:grid-cols-2 gap-4">
                        {[
                          { label: 'Full Name', value: 'John Doe', placeholder: 'Enter your name' },
                          { label: 'Email', value: 'john@example.com', placeholder: 'Enter your email', type: 'email' },
                          { label: 'Phone', value: '+263 77 123 4567', placeholder: 'Enter your phone', type: 'tel' },
                          { label: 'Date of Birth', value: '', placeholder: 'DD/MM/YYYY', type: 'date' },
                        ].map((field) => (
                          <div key={field.label}>
                            <label className="text-sm font-medium text-gray-700 mb-1.5 block">{field.label}</label>
                            <input
                              type={field.type || 'text'}
                              defaultValue={field.value}
                              placeholder={field.placeholder}
                              className="w-full px-4 py-3 text-sm border-2 border-gray-200 rounded-xl bg-white transition-all duration-200 outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/10"
                            />
                          </div>
                        ))}
                      </div>
                      <div className="mt-6 flex justify-end">
                        <Button variant="primary">Save Changes</Button>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Settings */}
                {activeTab === 'settings' && (
                  <motion.div
                    key="settings"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                  >
                    <h2 className="font-[var(--font-family-display)] text-lg font-bold text-gray-900 mb-5">Settings</h2>
                    <div className="space-y-4">
                      {[
                        { label: 'Email Notifications', description: 'Receive order updates and promotions via email', defaultChecked: true },
                        { label: 'SMS Notifications', description: 'Get delivery status updates via SMS', defaultChecked: false },
                        { label: 'Two-Factor Authentication', description: 'Add an extra layer of security to your account', defaultChecked: false },
                      ].map((setting, i) => (
                        <div key={i} className="bg-white border border-gray-100 rounded-xl p-5 flex items-center justify-between">
                          <div>
                            <h4 className="text-sm font-semibold text-gray-900">{setting.label}</h4>
                            <p className="text-xs text-gray-500 mt-0.5">{setting.description}</p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input
                              type="checkbox"
                              defaultChecked={setting.defaultChecked}
                              className="sr-only peer"
                            />
                            <div className="w-11 h-6 bg-gray-200 peer-focus:ring-2 peer-focus:ring-brand-primary/20 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-primary after:shadow-sm" />
                          </label>
                        </div>
                      ))}

                      <div className="bg-white border border-gray-100 rounded-xl p-5">
                        <h4 className="text-sm font-semibold text-red-600 mb-1">Danger Zone</h4>
                        <p className="text-xs text-gray-500 mb-4">Permanently delete your account and all associated data.</p>
                        <Button variant="danger" size="sm">Delete Account</Button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </main>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
