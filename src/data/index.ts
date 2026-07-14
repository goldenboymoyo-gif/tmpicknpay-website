import type { Category, Product, Banner, Store, Recipe } from '@/types';

const CDN_ROOT = 'https://cdn-s7m8bx8sebjz.vultrcdn.com/';

function categoryImg(path: string | null): string {
  if (!path) return '/images/categories/placeholder.png';
  return `${CDN_ROOT}${path}`;
}

// ─── REAL CATEGORIES (from API: /api/v1/subcategories) ───────────────
export const categories: Category[] = [
  {
    id: '286', name: 'Perishables', icon: 'snowflake', image: categoryImg('category_images/mohSqH6hLbMlFm6459lj0GJUcGYQOhYnSN8rlkgQ.png'), productCount: 533,
    subcategories: [
      { id: '314', name: 'Eggs', productCount: 0 }, { id: '315', name: 'Milk', productCount: 0 },
      { id: '440', name: 'Frozen Chicken', productCount: 0 }, { id: '436', name: 'Butter, Margarines & Spreads', productCount: 0 },
      { id: '317', name: 'Frozen Sausages', productCount: 0 }, { id: '437', name: 'Bacon & Cold Meats', productCount: 0 },
      { id: '318', name: 'Yoghurt', productCount: 0 }, { id: '433', name: 'Ice Cream', productCount: 0 },
      { id: '429', name: 'Frozen Fish', productCount: 0 }, { id: '438', name: 'Fresh Cream & Cheese', productCount: 0 },
    ],
  },
  {
    id: '218', name: 'Dry Foods', icon: 'wheat', image: categoryImg('category_images/fCiapRJM8pjrvVRSqywqK2v4dWGOWmDVzKzQ8mDO.png'), productCount: 2395,
    subcategories: [
      { id: '242', name: 'Baking Aids', productCount: 0 }, { id: '590', name: 'Cooking Oil', productCount: 0 },
      { id: '473', name: 'Canned Baked Beans', productCount: 0 }, { id: '477', name: 'Flour', productCount: 0 },
      { id: '536', name: 'Salt', productCount: 0 }, { id: '251', name: 'Canned Meat & Fish', productCount: 0 },
      { id: '249', name: 'Cereals', productCount: 0 }, { id: '267', name: 'Rice, Grains & Mealie Meal', productCount: 0 },
      { id: '270', name: 'Sugar & Sweeteners', productCount: 0 }, { id: '284', name: 'Jams, Marmalade & Peanut Butter', productCount: 0 },
    ],
  },
  {
    id: '260', name: 'Beverages', icon: 'cup-soda', image: categoryImg('category_images/s4PSwelRSCizxgRx0DqR2YtHmGIOhXVBDzSymd7V.png'), productCount: 319,
    subcategories: [
      { id: '297', name: 'Soft Drinks', productCount: 0 }, { id: '299', name: 'Energy Drinks', productCount: 0 },
      { id: '283', name: 'Hot Drinks', productCount: 0 }, { id: '263', name: 'Long life Juices', productCount: 0 },
      { id: '301', name: 'Mineral Water', productCount: 0 }, { id: '331', name: 'Tetra Fruit Juice & Fresh Juice', productCount: 0 },
    ],
  },
  {
    id: '216', name: 'Household & Cleaning', icon: 'sparkles', image: categoryImg('category_images/WouPD6Tn7MtXMvfo3hqI3NnjWM2ifqEQp2k2t8vA.png'), productCount: 422,
    subcategories: [
      { id: '441', name: 'Bar Soaps', productCount: 0 }, { id: '452', name: 'Toilet & Household Cleaners', productCount: 0 },
      { id: '451', name: 'Polishes', productCount: 0 }, { id: '442', name: 'Bleaches', productCount: 0 },
      { id: '446', name: 'Detergents - Handwash', productCount: 0 }, { id: '448', name: 'Dishwashers', productCount: 0 },
    ],
  },
  {
    id: '343', name: 'Housewares', icon: 'lamp', image: 'https://images.unsplash.com/photo-1549382534-2876659bf203?w=400&h=400&fit=crop&auto=format', productCount: 287,
    subcategories: [
      { id: '252', name: 'Foils & Wraps', productCount: 0 }, { id: '231', name: 'Kitchen Ware', productCount: 0 },
      { id: '601', name: 'Bin & Bin Liners', productCount: 0 },
    ],
  },
  {
    id: '235', name: 'Health & Beauty', icon: 'heart-pulse', image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400&h=400&fit=crop&auto=format', productCount: 1116,
    subcategories: [
      { id: '455', name: 'Bath Soaps', productCount: 0 }, { id: '274', name: 'Tissues & Toilet Paper', productCount: 0 },
      { id: '453', name: 'Toothpaste, Mouthwash & Dental Care', productCount: 0 }, { id: '454', name: 'Toothbrushes', productCount: 0 },
      { id: '325', name: 'Body & Facial Care', productCount: 0 }, { id: '456', name: 'Skin Care - Beauty', productCount: 0 },
      { id: '458', name: 'Skincare - Lotions', productCount: 0 }, { id: '236', name: 'Hair Care & Hair Accessories', productCount: 0 },
      { id: '271', name: 'Medicine & Health', productCount: 0 }, { id: '459', name: 'Sanitary Wear', productCount: 0 },
    ],
  },
  {
    id: '232', name: 'Electricals', icon: 'zap', image: categoryImg('category_images/uTz858tfuuSxuKAyykx41QYUp9bzSARvt18Ia1Bo.png'), productCount: 137,
    subcategories: [],
  },
  {
    id: '293', name: 'Liquor, Wine & Cigarettes', icon: 'wine', image: 'https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=400&h=400&fit=crop&auto=format', productCount: 379,
    subcategories: [
      { id: '309', name: 'Beer', productCount: 0 }, { id: '306', name: 'Brandy', productCount: 0 },
      { id: '480', name: 'Beer Can', productCount: 0 }, { id: '479', name: 'Bottled Beer', productCount: 0 },
      { id: '482', name: 'Cane Spirits', productCount: 0 }, { id: '311', name: 'Ciders & Coolers', productCount: 0 },
      { id: '298', name: 'Cigarettes', productCount: 0 }, { id: '304', name: 'Whisky', productCount: 0 },
    ],
  },
  {
    id: '213', name: 'Baby', icon: 'baby', image: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=400&h=400&fit=crop&auto=format', productCount: 195,
    subcategories: [
      { id: '272', name: 'Nappies', productCount: 0 }, { id: '246', name: 'Baby Foods', productCount: 0 },
      { id: '592', name: 'Baby Bottles', productCount: 0 }, { id: '470', name: 'Baby Skincare', productCount: 0 },
    ],
  },
  {
    id: '261', name: 'Pet Shop', icon: 'paw-print', image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=400&fit=crop&auto=format', productCount: 117,
    subcategories: [
      { id: '495', name: 'Bird Seed', productCount: 0 }, { id: '494', name: 'Cat Food', productCount: 0 },
      { id: '264', name: 'Dog Food', productCount: 0 }, { id: '496', name: 'Dog Biscuits', productCount: 0 },
      { id: '497', name: 'Dog Meal', productCount: 0 }, { id: '248', name: 'Pet Accessories', productCount: 0 },
    ],
  },
  {
    id: '307', name: 'Fruits & Vegetables', icon: 'leaf', image: categoryImg('category_images/JNMSJ6w7x4rHtQNzD8KE33xeLIrigTNFoYuX10Fo.png'), productCount: 205,
    subcategories: [],
  },
  {
    id: '265', name: 'Bakery', icon: 'cake', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=400&fit=crop&auto=format', productCount: 103,
    subcategories: [],
  },
  {
    id: '226', name: 'Stationery', icon: 'pen-tool', image: categoryImg('category_images/ijB6z7gMj2FM0v0bRDZgFW1PiEFST6G3HatJi9cz.png'), productCount: 430,
    subcategories: [],
  },
  {
    id: '222', name: 'Toys', icon: 'blocks', image: categoryImg('category_images/6J3RKZ4GHwm9PYNSbVpg8sbY9ZXNyhWf8nEbEOm5.png'), productCount: 131,
    subcategories: [],
  },
];

// ─── REAL PRODUCTS (from API: /api/v1/products pages 1-5) ────────────
export const products: Product[] = [
  // Top Sellers (verified working)
  { id: '1231', name: 'Aquaclear Mineral Water 500ml', brand: 'Aquaclear', price: 0.14, image: 'https://cdn-s7m8bx8sebjz.vultrcdn.com/product_images/2022/03/6009803227328-Aquaclear-Still-Purified-Water-500ml-1.png', category: '260', rating: 4.5, reviewCount: 0, inStock: true, isFavorite: false, isSpecial: true },
  { id: '1210', name: 'Huletts Brown Sugar 2kg', brand: 'Huletts', price: 2.85, image: 'https://cdn-s7m8bx8sebjz.vultrcdn.com/product_images/2022/02/Huletts-Brown-Sugar-2kg.png', category: '218', rating: 4.7, reviewCount: 0, inStock: true, isFavorite: false, isSpecial: true },
  { id: '4620', name: 'Plain Buns Each', brand: 'Bakery', price: 0.16, image: 'https://cdn-s7m8bx8sebjz.vultrcdn.com/product_images/2022/08/Plain-Buns.png', category: '265', rating: 4.3, reviewCount: 0, inStock: true, isFavorite: false },
  { id: '1034', name: 'Mahatma White Rice 2kg', brand: 'Mahatma', price: 2.90, image: 'https://cdn-s7m8bx8sebjz.vultrcdn.com/product_images/2022/03/6007421002914-Mahatma-White-Rice-2kg-1.png', category: '218', rating: 4.6, reviewCount: 0, inStock: true, isFavorite: true },
  { id: '1208', name: 'Gold Star White Sugar 2kg', brand: 'Gold Star', price: 2.95, image: 'https://cdn-s7m8bx8sebjz.vultrcdn.com/product_images/2022/03/Gold-Star-White-Sugar-2kg.png', category: '218', rating: 4.4, reviewCount: 0, inStock: true, isFavorite: false },
  // Verified working products from API pages
  { id: '23644', name: 'Froozels Cereals Choco Hoops 350g', brand: 'Froozels', price: 3.85, image: 'https://cdn-s7m8bx8sebjz.vultrcdn.com/product_images/2025/01/014843.png', category: '218', rating: 4.3, reviewCount: 0, inStock: true, isFavorite: false, isNew: true },
  { id: '23646', name: 'Froozels Cereals Rainbow 350g', brand: 'Froozels', price: 3.85, image: 'https://cdn-s7m8bx8sebjz.vultrcdn.com/product_images/2025/01/014844.png', category: '218', rating: 4.2, reviewCount: 0, inStock: true, isFavorite: false, isNew: true },
  { id: '23640', name: 'Cussons M&G Baby Pet Jelly 200ml', brand: 'Cussons', price: 4.20, image: 'https://cdn-s7m8bx8sebjz.vultrcdn.com/product_images/2025/01/190577.png', category: '213', rating: 4.4, reviewCount: 0, inStock: true, isFavorite: false, isNew: true },
  { id: '23638', name: 'Sunlight Mild BB Soap 175g', brand: 'Sunlight', price: 1.55, image: 'https://cdn-s7m8bx8sebjz.vultrcdn.com/product_images/2025/01/157595.png', category: '235', rating: 4.5, reviewCount: 0, inStock: true, isFavorite: false, isNew: true },
  { id: '23634', name: 'Sandals Air Freshener A/Fresh', brand: 'Sandals', price: 3.00, image: 'https://cdn-s7m8bx8sebjz.vultrcdn.com/product_images/2025/01/150208.png', category: '216', rating: 4.1, reviewCount: 0, inStock: true, isFavorite: false, isNew: true },
  { id: '23636', name: 'Viva Apple Cider Vinegar 500ml', brand: 'Viva', price: 6.70, image: 'https://cdn-s7m8bx8sebjz.vultrcdn.com/product_images/2025/01/020572.png', category: '218', rating: 4.3, reviewCount: 0, inStock: true, isFavorite: false, isNew: true },
  { id: '23630', name: 'Fresh 24 Air Fresh Vanilla Pineapple', brand: 'Fresh 24', price: 5.20, image: 'https://cdn-s7m8bx8sebjz.vultrcdn.com/product_images/2025/01/153689.png', category: '216', rating: 4.0, reviewCount: 0, inStock: true, isFavorite: false, isNew: true },
  { id: '23624', name: 'Cooley Baby Manicure Set', brand: 'Cooley', price: 8.50, image: 'https://cdn-s7m8bx8sebjz.vultrcdn.com/product_images/2025/01/619199.png', category: '213', rating: 4.2, reviewCount: 0, inStock: true, isFavorite: false, isNew: true },
  { id: '18670', name: 'Russian Bear T/Distilled Passion Fruit 750ml', brand: 'Russian Bear', price: 9.80, image: 'https://cdn-s7m8bx8sebjz.vultrcdn.com/product_images/2024/09/086336-Russian-Bear-Triple-Distilled-Passion-Fruit.png', category: '293', rating: 4.4, reviewCount: 0, inStock: true, isFavorite: false },
  { id: '18957', name: 'Russian Bear Pineapple PET 200ml', brand: 'Russian Bear', price: 3.30, image: 'https://cdn-s7m8bx8sebjz.vultrcdn.com/product_images/2024/10/082311-Russian-bear-pineaple-pet.png', category: '293', rating: 4.1, reviewCount: 0, inStock: true, isFavorite: false },
  { id: '18946', name: 'Knorr Cup Soup Chicken Noodle 80g', brand: 'Knorr', price: 2.95, image: 'https://cdn-s7m8bx8sebjz.vultrcdn.com/product_images/2024/10/043807-know-chicken-noodle.png', category: '218', rating: 4.6, reviewCount: 0, inStock: true, isFavorite: true },
  { id: '18949', name: 'Jumbo Snacks Beef 24g', brand: 'Jumbo', price: 0.10, image: 'https://cdn-s7m8bx8sebjz.vultrcdn.com/product_images/2024/10/225361-Jumbo-snacks-beef-24g.png', category: '218', rating: 4.0, reviewCount: 0, inStock: true, isFavorite: false },
  { id: '15312', name: 'Coral Soft Touch Pink Blossom 4s', brand: 'Coral', price: 2.40, image: 'https://cdn-s7m8bx8sebjz.vultrcdn.com/product_images/2024/07/154758-CORAL-SOFT-TOUCH-PINK-BLOSSOM-4S.png', category: '235', rating: 4.3, reviewCount: 0, inStock: true, isFavorite: false },
  { id: '13773', name: 'Kefalos Nutty Museli 400g', brand: 'Kefalos', price: 4.70, image: 'https://cdn-s7m8bx8sebjz.vultrcdn.com/product_images/2024/04/014999-KEFALOS-NUTTY-MUESLI-400G.png', category: '218', rating: 4.5, reviewCount: 0, inStock: true, isFavorite: false },
  { id: '15370', name: 'Ultimate Thick Bleach Lemon 750ml', brand: 'Ultimate', price: 1.80, image: 'https://cdn-s7m8bx8sebjz.vultrcdn.com/product_images/2024/07/150637-ULITIMATE-THICK-BLEACH-LEMON-750ML.jpg', category: '216', rating: 4.4, reviewCount: 0, inStock: true, isFavorite: false },
  { id: '14571', name: 'Romance T/Soap Pink 250g', brand: 'Romance', price: 0.75, image: 'https://cdn-s7m8bx8sebjz.vultrcdn.com/product_images/2024/06/185252-romance-pink-01-002.png', category: '235', rating: 4.2, reviewCount: 0, inStock: true, isFavorite: false },
  { id: '14839', name: 'Rhodes Whole Kernel Corn 410g', brand: 'Rhodes', price: 1.90, image: 'https://cdn-s7m8bx8sebjz.vultrcdn.com/product_images/2024/06/020127-RHODES-WHOLE-KERNEL-CORN-410G.jpg', category: '218', rating: 4.5, reviewCount: 0, inStock: true, isFavorite: false },
  // Recent 2026 products (verified working)
  { id: '33800', name: 'AE Ceramic PTC Heater', brand: 'AE', price: 36.00, image: 'https://cdn-s7m8bx8sebjz.vultrcdn.com/product_images/2026/06/ae-oscil-ceramic-ptc-heater-ae-k6-j.jpg', category: '232', rating: 4.0, reviewCount: 0, inStock: true, isFavorite: false, isNew: true },
  { id: '33799', name: 'Epol Dog Food Lamb Potjie 8kg', brand: 'Epol', price: 23.00, image: 'https://cdn-s7m8bx8sebjz.vultrcdn.com/product_images/2026/06/epol-dog-food-lamb-potjie-8kg.jpg', category: '261', rating: 4.2, reviewCount: 0, inStock: true, isFavorite: false, isNew: true },
  { id: '33798', name: 'Cream-It Creamer 750g', brand: 'Cream-It', price: 3.70, image: 'https://cdn-s7m8bx8sebjz.vultrcdn.com/product_images/2026/06/cream-it-creamer-750g.jpg', category: '218', rating: 4.1, reviewCount: 0, inStock: true, isFavorite: false, isNew: true },
  { id: '33797', name: 'Snug&Soft Premium Diapers Size 4', brand: 'Snug&Soft', price: 8.95, image: 'https://cdn-s7m8bx8sebjz.vultrcdn.com/product_images/2026/06/snug-soft-premium-diapers-size-4.jpg', category: '213', rating: 4.5, reviewCount: 0, inStock: true, isFavorite: false, isNew: true },
  { id: '33789', name: "Kellogg's Hot & Spicy Noodles 5x70g", brand: "Kellogg's", price: 2.25, image: 'https://cdn-s7m8bx8sebjz.vultrcdn.com/product_images/2026/06/kellog-s-hot-spicy-noodles-5-70g.jpg', category: '218', rating: 4.0, reviewCount: 0, inStock: true, isFavorite: false, isNew: true },
  { id: '33778', name: 'Listerine Tartar 250ml', brand: 'Listerine', price: 7.85, image: 'https://cdn-s7m8bx8sebjz.vultrcdn.com/product_images/2026/06/listerine-tartar-250ml.jpg', category: '235', rating: 4.6, reviewCount: 0, inStock: true, isFavorite: false },
  { id: '33756', name: 'Cheetos Puffs Chicken Snacks 96g', brand: 'Cheetos', price: 0.50, image: 'https://cdn-s7m8bx8sebjz.vultrcdn.com/product_images/2026/06/cheetos-puffs-chicken-snacks-96g.jpg', category: '218', rating: 4.6, reviewCount: 0, inStock: true, isFavorite: true },
  { id: '33754', name: 'Nivea Oil In Lotion Ros Argan 400ml', brand: 'Nivea', price: 8.99, image: 'https://cdn-s7m8bx8sebjz.vultrcdn.com/product_images/2026/06/nivea-oil-in-lotion-ros-argan-400ml.jpg', category: '235', rating: 4.7, reviewCount: 0, inStock: true, isFavorite: true },
];

// ─── REAL BANNERS (from API: /api/v1/display-sliders) ───────────────
export const banners: Banner[] = [
  {
    id: '1', title: 'Bakers Best Bakes', subtitle: 'Fresh from our bakery to your table',
    image: '/images/sliders/bakers-best-bakes.jpg', ctaText: 'Shop Bakery', ctaLink: '/category/265',
  },
  {
    id: '2', title: "Butcher's Best Cuts", subtitle: 'Quality meats for every meal',
    image: '/images/sliders/butchers-best-cuts.jpg', ctaText: 'Shop Butchery', ctaLink: '/category/258',
  },
  {
    id: '3', title: 'Perfect Platters', subtitle: 'Entertaining made easy',
    image: '/images/sliders/perfect-platters.jpg', ctaText: 'Shop Now', ctaLink: '/shop',
  },
  {
    id: '4', title: 'Fresh Off The Farm', subtitle: 'Farm-fresh fruits and vegetables',
    image: '/images/sliders/fresh-off-the-farm.jpg', ctaText: 'Shop Fresh', ctaLink: '/category/307',
  },
  {
    id: '5', title: 'Liquor Best Buys', subtitle: 'Great deals on your favourite drinks',
    image: '/images/sliders/liquor-best-buys.jpg', ctaText: 'Shop Liquor', ctaLink: '/category/293',
  },
  {
    id: '6', title: 'Gifts & Cards', subtitle: 'Find the perfect gift for every occasion',
    image: '/images/sliders/gifts-card.jpg', ctaText: 'Shop Gifts', ctaLink: '/category/528',
  },
  {
    id: '7', title: 'Mobile App Launch', subtitle: 'Download our new mobile app',
    image: '/images/sliders/mobile-app-launch.jpg', ctaText: 'Download Now', ctaLink: '/login',
  },
];

// ─── REAL STORES (from API: /api/v1/location-groups) ─────────────────
export const stores: Store[] = [
  // Harare Region
  { id: '138', name: 'Pick n Pay Borrowdale', region: 'Harare', address: 'Borrowdale Rd, Village Walk', phone: '2638677000138', hours: '08:00 - 19:00', lat: -17.76, lng: 31.09 },
  { id: '163', name: 'Pick n Pay Msasa', region: 'Harare', address: '194 Mutare Road, Msasa', phone: '2638677000292', hours: '08:00 - 19:00', lat: -17.84, lng: 31.13 },
  { id: '164', name: 'Pick n Pay Kamfinsa', region: 'Harare', address: 'Arcturus Road', phone: '2638677000137', hours: '08:00 - 19:00', lat: -17.81, lng: 31.13 },
  { id: '177', name: 'Pick n Pay Chiremba', region: 'Harare', address: 'Stand No 18311, Chiremba Rd, Hillside', phone: '2638677000275', hours: '08:00 - 19:00', lat: -17.84, lng: 31.07 },
  { id: '364', name: 'Pick n Pay Avondale', region: 'Harare', address: '3&5 Ayling Parade, Avondale', phone: '2638677000289', hours: '08:00 - 19:00', lat: -17.80, lng: 31.04 },
  { id: '367', name: 'Pick n Pay Joina City', region: 'Harare', address: 'Shop No.L01, Stand No. 18862, Innez Terrace / Jason Moyo', phone: '2638677000195', hours: '08:00 - 19:00', lat: -17.83, lng: 31.05 },
  { id: '369', name: 'Pick n Pay Newlands', region: 'Harare', address: 'Enterprise Road, Newlands Shopping Centre', phone: '2638677000209', hours: '08:00 - 19:00', lat: -17.81, lng: 31.08 },
  { id: '371', name: 'TM Pick n Pay Orr Street', region: 'Harare', address: 'Orr Street', phone: '2638677000282', hours: '08:00 - 19:00', lat: -17.83, lng: 31.05 },
  { id: '376', name: 'TM Pick n Pay Strathaven', region: 'Harare', address: '33 Lincoline Green Rd, Strathaven', phone: '2638677000204', hours: '08:00 - 19:00', lat: -17.79, lng: 31.02 },
  { id: '380', name: 'TM Pick n Pay Budiriro', region: 'Harare', address: 'Cnr 2nd Road 5th Road, Budiriro', phone: '2638677000286', hours: '08:00 - 19:00', lat: -17.89, lng: 30.93 },
  { id: '387', name: 'TM Pick n Pay Kenneth Kaunda', region: 'Harare', address: 'Kenneth Kaunda Avenue', phone: '2638677000281', hours: '08:00 - 19:00', lat: -17.83, lng: 31.05 },
  { id: '389', name: 'TM Pick n Pay Ruwa', region: 'Ruwa', address: 'San Souci Road', phone: '2638677000280', hours: '08:00 - 19:00', lat: -17.88, lng: 31.22 },
  { id: '390', name: 'Pick n Pay Arundel', region: 'Harare', address: 'No. 31 Arundel Shopping Complex', phone: '2638677000285', hours: '08:00 - 19:00', lat: -17.76, lng: 31.05 },
  { id: '394', name: 'Pick n Pay Westgate', region: 'Harare', address: 'Lorraine Drive, Westgate Shopping Complex', phone: '2638677000207', hours: '08:00 - 19:00', lat: -17.76, lng: 30.98 },
  { id: '396', name: 'Pick n Pay Sam Nujoma', region: 'Harare', address: '73/74 Cnr J. Moyo / Sam Nujoma St', phone: '2638677000295', hours: '08:00 - 19:00', lat: -17.83, lng: 31.05 },
  { id: '398', name: 'Pick n Pay Aspindale', region: 'Harare', address: '1575 Cnr Kambuzuma / Highglen Rd, Aspindale', phone: '2638677004980', hours: '08:00 - 19:00', lat: -17.87, lng: 30.95 },
  { id: '402', name: 'TM Pick n Pay Machipisa', region: 'Harare', address: 'Jababvu Road, Machipisa', phone: '2638677004978', hours: '08:00 - 19:00', lat: 28.58, lng: 30.99 },
  { id: '406', name: 'TM Pick n Pay Chadcombe', region: 'Harare', address: 'No. 24A, Chadcombe Township', phone: '2638677000288', hours: '08:00 - 19:00', lat: -17.86, lng: 31.10 },
  { id: '410', name: 'TM Pick n Pay Zengeza', region: 'Chitungwiza', address: 'Stand No 6921 Zengeza 2', phone: '2638677000279', hours: '08:00 - 19:00', lat: -18.00, lng: 31.06 },
  { id: '421', name: 'Pick n Pay Highland Park', region: 'Harare', address: 'Highlands Park Shopping Centre, Enterprise and Arcturus Road', phone: '2638677009142', hours: '08:00 - 20:00', lat: -17.79, lng: 31.10 },
  { id: '423', name: 'Pick n Pay Madokero', region: 'Harare', address: '14567 Tynwald, Madokero Mall', phone: '2638677009142', hours: '08:00 - 19:00', lat: -17.79, lng: 30.96 },
  { id: '424', name: 'Pick n Pay Simon Mazorodze', region: 'Harare', address: '464 Induna Township, Waterfalls', phone: '2638677009146', hours: '08:00 - 19:00', lat: -17.90, lng: 31.00 },
  { id: '505', name: 'Pick n Pay Hogerty Hill', region: 'Harare', address: 'Hogerty Hill 242', phone: '+2638677000217', hours: '08:00 - 19:00', lat: -17.70, lng: 31.11 },
  { id: '378', name: 'TM Pick n Pay Makoni', region: 'Chitungwiza', address: 'Stand No. 19604, Unit G, Makoni', phone: '2638677000277', hours: '08:00 - 19:00', lat: -18.02, lng: 31.07 },
  // Bulawayo Region
  { id: '372', name: 'TM Pick n Pay Cowdray Park', region: 'Bulawayo', address: 'Stand No. 22506, Cowdray Park', phone: '2638677000212', hours: '08:00 - 19:00', lat: -20.08, lng: 28.52 },
  { id: '397', name: 'TM Pick n Pay Jason Moyo', region: 'Bulawayo', address: '71 Jason Moyo Street', phone: '2638677000213', hours: '08:00 - 19:00', lat: -20.15, lng: 28.58 },
  { id: '399', name: 'Pick n Pay Ascot', region: 'Bulawayo', address: 'Ascot Shopping Centre', phone: '2638677000216', hours: '08:00 - 20:00', lat: -20.16, lng: 28.61 },
  { id: '408', name: 'Pick n Pay Hyper', region: 'Bulawayo', address: 'Cnr. Fort St .10th Ave', phone: '2638677000136', hours: '08:00 - 19:00', lat: -20.15, lng: 28.58 },
  { id: '409', name: 'TM Pick n Pay Northend', region: 'Bulawayo', address: 'Chandos Place Northend', phone: '2638677000214', hours: '08:00 - 19:00', lat: -20.13, lng: 28.59 },
  { id: '413', name: 'Pick n Pay Bradfield', region: 'Bulawayo', address: 'Cnr Hillside Road / 23rd Rd', phone: '2638677000192', hours: '08:00 - 19:00', lat: -20.17, lng: 28.59 },
  { id: '414', name: 'TM Pick n Pay Lobengula', region: 'Bulawayo', address: 'Lobengula Street', phone: '2638677000211', hours: '08:00 - 19:00', lat: -20.15, lng: 28.58 },
  { id: '415', name: 'TM Pick n Pay Fife St', region: 'Bulawayo', address: '82 Fife Street', phone: '2638677000197', hours: '08:00 - 19:00', lat: -20.15, lng: 28.59 },
  // Manicaland
  { id: '370', name: 'TM Pick n Pay Rusape', region: 'Manicaland', address: 'Cnr Manda', phone: '2638677000223', hours: '08:00 - 19:00', lat: -18.53, lng: 32.13 },
  { id: '381', name: 'Pick n Pay Mutare', region: 'Manicaland', address: '"B" Avenue', phone: '2638677000193', hours: '08:00 - 19:00', lat: -18.97, lng: 32.67 },
  { id: '382', name: 'TM Pick n Pay Chikanga', region: 'Manicaland', address: '4457 Chikanga 2', phone: '2638677000222', hours: '08:00 - 19:00', lat: -18.97, lng: 32.63 },
  { id: '383', name: 'TM Pick n Pay Chipinge', region: 'Manicaland', address: 'Joubert Street', phone: '2638677000220', hours: '08:00 - 19:00', lat: -20.19, lng: 32.62 },
  { id: '384', name: 'Pick n Pay Sakubva', region: 'Manicaland', address: 'Chimanimani Road, Sakubva', phone: '2638677000206', hours: '08:00 - 19:00', lat: -18.99, lng: 32.65 },
  // Midlands
  { id: '391', name: 'Pick n Pay Gweru Megawatt', region: 'Midlands', address: 'Stand 8452 Megawatt Complex', phone: '2638677004979', hours: '08:00 - 19:00', lat: -19.47, lng: 29.81 },
  { id: '393', name: 'TM Pick n Pay Zvishavane', region: 'Midlands', address: 'Goddard Road', phone: '2638677000224', hours: '08:00 - 19:00', lat: -20.32, lng: 30.01 },
  { id: '403', name: 'Pick n Pay Gweru', region: 'Midlands', address: '5th Street', phone: '2638677000219', hours: '08:00 - 19:00', lat: -19.45, lng: 29.81 },
  { id: '416', name: 'Pick n Pay Kwekwe Main St', region: 'Midlands', address: '2644 Main Road', phone: '2638677000208', hours: '08:00 - 19:00', lat: -18.93, lng: 29.81 },
  { id: '506', name: 'Pick n Pay Shurugwi', region: 'Midlands', address: 'Stand No 758, Shurugwi Township', phone: '08677009148', hours: '08:00 - 20:00', lat: -19.67, lng: 30.00 },
  // Mashonaland West
  { id: '365', name: 'TM Pick n Pay Kadoma', region: 'Mashonaland West', address: 'Hebert Chitepo Street', phone: '2638677000218', hours: '08:00 - 19:00', lat: -18.34, lng: 29.91 },
  { id: '375', name: 'TM Pick n Pay Chinhoyi', region: 'Mashonaland West', address: 'Independence Way Chinhoyi', phone: '2638677000271', hours: '08:00 - 19:00', lat: -17.36, lng: 30.20 },
  { id: '385', name: 'TM Pick n Pay Kariba', region: 'Mashonaland West', address: 'Nyamhunga Branch', phone: '2638677000210', hours: '08:00 - 19:00', lat: -16.52, lng: 28.85 },
  { id: '400', name: 'TM Pick n Pay Chinhoyi South', region: 'Mashonaland West', address: 'Magamba Way', phone: '2638677000272', hours: '08:00 - 19:00', lat: -17.36, lng: 30.19 },
  { id: '401', name: 'TM Pick n Pay Karoi', region: 'Mashonaland West', address: 'Bougainvillea Way', phone: '2638677000293', hours: '08:00 - 19:00', lat: -16.82, lng: 29.69 },
  { id: '405', name: 'TM Pick n Pay Norton', region: 'Mashonaland West', address: 'Cornmarket Road', phone: '2638677000278', hours: '08:00 - 20:00', lat: -17.87, lng: 30.69 },
  // Mashonaland East
  { id: '377', name: 'TM Pick n Pay Mutoko', region: 'Mashonaland East', address: '94, Chinzanga Township', phone: '2638677000227', hours: '08:00 - 19:00', lat: -17.40, lng: 32.24 },
  { id: '386', name: 'Pick n Pay Marondera', region: 'Mashonaland East', address: 'Main Road', phone: '2638677000276', hours: '08:00 - 19:00', lat: -18.19, lng: 31.55 },
  { id: '395', name: 'Pick n Pay Chivhu', region: 'Mashonaland East', address: '540 Terrablanche', phone: '2638677000294', hours: '08:00 - 19:00', lat: -19.02, lng: 30.90 },
  // Mashonaland Central
  { id: '388', name: 'TM Pick n Pay Bindura', region: 'Mashonaland Central', address: 'Cnr Atherston Rd / Railway Ave', phone: '2638677000273', hours: '08:00 - 19:00', lat: -17.31, lng: 31.34 },
  // Masvingo
  { id: '374', name: 'TM Pick n Pay Chiredzi', region: 'Masvingo', address: 'Marula Road', phone: '2638677000225', hours: '08:00 - 19:00', lat: -21.04, lng: 31.67 },
  { id: '392', name: 'TM Pick n Pay Triangle', region: 'Masvingo', address: 'Ridge Way', phone: '2638677000226', hours: '08:00 - 19:00', lat: -21.01, lng: 31.46 },
  { id: '404', name: 'Pick n Pay Masvingo', region: 'Masvingo', address: 'Hughes Street', phone: '2638677000205', hours: '08:00 - 19:00', lat: -20.07, lng: 30.83 },
  // Matabeleland
  { id: '379', name: 'Pick n Pay Victoria Falls', region: 'Matabeleland North', address: '74 Selitoe Road', phone: '2638677000196', hours: '08:00 - 19:00', lat: -17.93, lng: 25.83 },
  { id: '411', name: 'Pick n Pay Hwange', region: 'Matabeleland North', address: 'Coronation Drive', phone: '2638677000194', hours: '08:00 - 19:00', lat: -18.36, lng: 26.50 },
  { id: '492', name: 'Pick n Pay Gwanda', region: 'Matabeleland South', address: '625 Sudan Street', phone: '2638677009145', hours: '07:00 - 20:00', lat: -20.94, lng: 29.01 },
];

// ─── SEARCH & MISC ──────────────────────────────────────────────────
export const popularSearches = [
  'Milk', 'Bread', 'Eggs', 'Rice', 'Chicken', 'Bananas', 'Cooking Oil', 'Sugar',
  'Mealie Meal', 'Tea', 'Butter', 'Cheese',
];

export const trendingProducts = products.filter(p => p.rating >= 4.5);
export const weeklySpecials = products.filter(p => p.isSpecial);

// ─── REAL RECIPES (from website /recipes page) ──────────────────────
export const recipes: Recipe[] = [
  {
    id: '1', title: 'Baking and Desserts',
    image: '/images/baking_and_dessert.jpg',
    prepTime: 'varies', cookTime: 'varies', servings: 0,
    difficulty: 'Medium' as const,
    description: 'Delicious baked goods and sweet treats for every occasion.',
  },
  {
    id: '2', title: 'Breakfast',
    image: '/images/breakfast.jpg',
    prepTime: 'varies', cookTime: 'varies', servings: 0,
    difficulty: 'Easy' as const,
    description: 'Start your day right with our breakfast recipes.',
  },
  {
    id: '3', title: 'Easy Suppers',
    image: '/images/easy_supper.jpg',
    prepTime: 'varies', cookTime: 'varies', servings: 0,
    difficulty: 'Easy' as const,
    description: 'Quick and easy dinner recipes for busy weeknights.',
  },
  {
    id: '4', title: 'Vegetarian',
    image: '/images/vegetarian.jpg',
    prepTime: 'varies', cookTime: 'varies', servings: 0,
    difficulty: 'Easy' as const,
    description: 'Healthy and delicious vegetarian meal ideas.',
  },
];

// ─── STRIP BANNERS (from API: /api/v1/strip-banners) ────────────────
export const stripBanners = [
  {
    id: '7',
    description: 'You can now pay in ZWG using ZimSwitch debit cards & Ecocash ZWG. Enjoy Real Value Always!',
    backgroundColor: '#ff0000',
    status: 'active',
  },
];
