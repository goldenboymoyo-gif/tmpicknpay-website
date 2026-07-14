// Real product data from TM Pick n Pay API (https://api.tmpnponline.co.zw)
// Auto-generated from API responses

export const CDN_BASE = 'https://cdn-s7m8bx8sebjz.vultrcdn.com/product_images/';

export interface RealProduct {
  id: number;
  name: string;
  price: number;
  salePrice: number;
  image: string; // full CDN URL
  categoryId: number;
  slug: string;
  onSale: boolean;
}

export interface ProductSection {
  name: string;
  slug: string;
  products: RealProduct[];
}

// Helper to build CDN image URL
const PLACEHOLDER_IMG = '/images/categories/placeholder.png';
function img(path: string | null): string {
  if (!path) return PLACEHOLDER_IMG;
  return `${CDN_BASE}${path}`;
}

// Products from pages 1-5 (50 products total)
export const realProducts: RealProduct[] = [
  { id: 33800, name: 'AE OSCIL/CERAMIC PTC HEATER AE-K6-J', price: 36, salePrice: 36, image: img('2026/06/ae-oscil-ceramic-ptc-heater-ae-k6-j.jpg'), categoryId: 617, slug: 'ae-oscil-ceramic-ptc-heater-ae-k6-j', onSale: false },
  { id: 33799, name: 'EPOL DOG FOOD-LAMB POTJIE 8KG', price: 23, salePrice: 23, image: img('2026/06/epol-dog-food-lamb-potjie-8kg.jpg'), categoryId: 616, slug: 'epol-dog-food-lamb-potjie-8kg', onSale: false },
  { id: 33798, name: 'CREAM-IT CREAMER 750G', price: 3.7, salePrice: 0, image: img('2026/06/cream-it-creamer-750g.jpg'), categoryId: 615, slug: 'cream-it-creamer-750g', onSale: false },
  { id: 33797, name: 'SNUG&SOFT PREMIUM DIAPERS SIZE 4', price: 8.95, salePrice: 0, image: img('2026/06/snug-soft-premium-diapers-size-4.jpg'), categoryId: 614, slug: 'snug-soft-premium-diapers-size-4', onSale: false },
  { id: 33794, name: 'SNUG&SOFT PREMIUM DIAPERS SIZE 1', price: 8.95, salePrice: 0, image: img('2026/06/snug-soft-premium-diapers-size-1.jpg'), categoryId: 614, slug: 'snug-soft-premium-diapers-size-1', onSale: false },
  { id: 33793, name: 'GRAND MASTERS ADULT DIAPERS XXLARGE', price: 8.95, salePrice: 0, image: img('2026/06/grand-masters-adult-diapers-xxlarge.jpg'), categoryId: 613, slug: 'grand-masters-adult-diapers-xxlarge', onSale: false },
  { id: 33795, name: 'SNUG&SOFT PREMIUM DIAPERS SIZE 2', price: 8.95, salePrice: 0, image: img('2026/06/snug-soft-premium-diapers-size-2.jpg'), categoryId: 614, slug: 'snug-soft-premium-diapers-size-2', onSale: false },
  { id: 33796, name: 'SNUG&SOFT PREMIUM DIAPERS SIZE 3', price: 8.95, salePrice: 0, image: img('2026/06/snug-soft-premium-diapers-size-3.jpg'), categoryId: 614, slug: 'snug-soft-premium-diapers-size-3', onSale: false },
  { id: 33792, name: 'GRAND MASTERS ADULT DIAPERS XLARGE', price: 8.95, salePrice: 0, image: img('2026/06/grand-masters-adult-diapers-xlarge.jpg'), categoryId: 612, slug: 'grand-masters-adult-diapers-xlarge', onSale: false },
  { id: 33791, name: 'GRAND MASTERS ADULT DIAPERS LARGE', price: 8.95, salePrice: 0, image: img('2026/06/grand-masters-adult-diapers-large.jpg'), categoryId: 611, slug: 'grand-masters-adult-diapers-large', onSale: false },
  { id: 33790, name: 'GRAND MASTERS ADULT DIAPERS MEDIUM', price: 8.95, salePrice: 0, image: img('2026/06/grand-masters-adult-diapers-medium.jpg'), categoryId: 610, slug: 'grand-masters-adult-diapers-medium', onSale: false },
  { id: 33789, name: 'KELLOG\'S HOT & SPICY NOODLES 5*70G', price: 2.25, salePrice: 0, image: img('2026/06/kellog-s-hot-spicy-noodles-5-70g.jpg'), categoryId: 609, slug: 'kellog-s-hot-spicy-noodles-5-70g', onSale: false },
  { id: 33787, name: 'DAWN B/CREAM MEN ENERGY 300ML', price: 2.7, salePrice: 2.99, image: img('2026/06/dawn-b-cream-men-energy-300ml.jpg'), categoryId: 609, slug: 'dawn-b-cream-men-energy-300ml', onSale: false },
  { id: 33788, name: 'DAWN B/CREAM MEN LEG MH 300ML', price: 2.7, salePrice: 2.99, image: img('2026/06/dawn-b-cream-men-leg-mh-300ml.jpg'), categoryId: 609, slug: 'dawn-b-cream-men-leg-mh-300ml', onSale: false },
  { id: 33786, name: 'DAWN B/CREAM MEN ACTIVE 300ML', price: 2.99, salePrice: 0, image: img('2026/06/dawn-b-cream-men-active-300ml.jpg'), categoryId: 609, slug: 'dawn-b-cream-men-active-300ml', onSale: false },
  { id: 33785, name: 'DAWN B/CREAM MEN REFRES 300ML', price: 2.99, salePrice: 0, image: img('2026/06/dawn-b-cream-men-refres-300ml.jpg'), categoryId: 609, slug: 'dawn-b-cream-men-refres-300ml', onSale: false },
  { id: 33784, name: 'DAWN B/CREAM VVM ALOE VERA 300ML', price: 2.99, salePrice: 0, image: img('2026/06/dawn-b-cream-vvm-aloe-vera-300ml.jpg'), categoryId: 609, slug: 'dawn-b-cream-vvm-aloe-vera-300ml', onSale: false },
  { id: 33783, name: 'DAWN B/CREAM VVM SPECIAL MUSK 300ML', price: 2.99, salePrice: 0, image: img('2026/06/dawn-b-cream-vvm-special-musk-300ml.jpg'), categoryId: 609, slug: 'dawn-b-cream-vvm-special-musk-300ml', onSale: false },
  { id: 33782, name: 'DAWN B/CREAM VVM VITAMIN E 300ML', price: 2.99, salePrice: 0, image: img('2026/06/dawn-b-cream-vvm-vitamin-e-300ml.jpg'), categoryId: 609, slug: 'dawn-b-cream-vvm-vitamin-e-300ml', onSale: false },
  { id: 33781, name: 'DAWN B/CREAM COCOA BUTTER 300ML', price: 2.99, salePrice: 0, image: img('2026/06/dawn-b-cream-cocoa-butter-300ml.jpg'), categoryId: 609, slug: 'dawn-b-cream-cocoa-butter-300ml', onSale: false },
  { id: 33779, name: 'HASENRANCHE HERBAL 750ML', price: 18, salePrice: 18, image: img('2026/06/hasenranche-herbal-750ml.jpg'), categoryId: 488, slug: 'hasenranche-herbal-750ml', onSale: false },
  { id: 33778, name: 'LISTERINE TARTAR 250ML', price: 7.85, salePrice: 0, image: img('2026/06/listerine-tartar-250ml.jpg'), categoryId: 453, slug: 'listerine-tartar-250ml', onSale: false },
  { id: 33777, name: 'COLGATE XTRA CLEAN CVAP T/BRUSH2+1', price: 4.99, salePrice: 0, image: img('2026/06/colgate-xtra-clean-cvap-t-brush2-1.jpg'), categoryId: 453, slug: 'colgate-xtra-clean-cvap-t-brush2-1', onSale: false },
  { id: 33776, name: 'JACOBS CADBURY MOCHA CARAMEL 8X18G', price: 7.3, salePrice: 0, image: img('2026/06/jacobs-cadbury-mocha-caramel-8x18g.jpg'), categoryId: 557, slug: 'jacobs-cadbury-mocha-caramel-8x18g', onSale: false },
  { id: 33775, name: 'JACOBS CADBURY MOCHA W/NUT 8X18.3G', price: 7.3, salePrice: 0, image: img('2026/06/jacobs-cadbury-mocha-w-nut-8x18-3g.jpg'), categoryId: 557, slug: 'jacobs-cadbury-mocha-w-nut-8x18-3g', onSale: false },
  { id: 33773, name: 'BLACKCAT PEANUT CARML CHEW BAR 56G', price: 2, salePrice: 2, image: img('2026/06/blackcat-peanut-carml-chew-bar-56g.jpg'), categoryId: 292, slug: 'blackcat-peanut-carml-chew-bar-56g', onSale: false },
  { id: 33772, name: 'BEACON MAYNARDS SMMR DRNKS JLLS 100', price: 4, salePrice: 4, image: img('2026/06/beacon-maynards-smmr-drnks-jlls-100.jpg'), categoryId: 292, slug: 'beacon-maynards-smmr-drnks-jlls-100', onSale: false },
  { id: 33771, name: 'BEACON MAYNARDS COLA JELLIES 100G', price: 3.4, salePrice: 0, image: img('2026/06/beacon-maynards-cola-jellies-100g.jpg'), categoryId: 292, slug: 'beacon-maynards-cola-jellies-100g', onSale: false },
  { id: 33770, name: 'BEACON PEPPERMINT TART SLAB 80G', price: 2.03, salePrice: 0, image: img('2026/06/beacon-peppermint-tart-slab-80g.jpg'), categoryId: 292, slug: 'beacon-peppermint-tart-slab-80g', onSale: false },
  { id: 33769, name: 'STUMBO CHERRY FUN48s', price: 9.6, salePrice: 9.6, image: img('2026/06/stumbo-cherry-fun48s.jpg'), categoryId: 292, slug: 'stumbo-cherry-fun48s', onSale: false },
  { id: 33768, name: 'BEACON MARSHMALLOW TWISTER135G', price: 2.9, salePrice: 2.9, image: img('2026/06/beacon-marshmallow-twister135g.jpg'), categoryId: 292, slug: 'beacon-marshmallow-twister135g', onSale: false },
  { id: 33766, name: 'MILKIT SWEET POPS BROWNIE 8S', price: 0.65, salePrice: 0.65, image: img('2026/06/milkit-sweet-pops-brownie-8s.jpg'), categoryId: 292, slug: 'milkit-sweet-pops-brownie-8s', onSale: false },
  { id: 33764, name: 'STAEDTLER SHATTERPROOF RULER', price: 1, salePrice: 0, image: img('2026/06/staedtler-shatterproof-ruler.jpg'), categoryId: 226, slug: 'staedtler-shatterproof-ruler', onSale: false },
  { id: 33763, name: 'NS COLOUR PENCILS 12s FULL', price: 2, salePrice: 2, image: img('2026/06/ns-colour-pencils-12s-full.jpg'), categoryId: 226, slug: 'ns-colour-pencils-12s-full', onSale: false },
  { id: 33762, name: 'NS-312 PERMANENT MARKER BULLET P/BK', price: 1, salePrice: 1, image: img('2026/06/ns-312-permanent-marker-bullet-p-bk.jpg'), categoryId: 226, slug: 'ns-312-permanent-marker-bullet-p-bk', onSale: false },
  { id: 33761, name: 'STYLUS SAFETY SCHOOL SCISSORS', price: 1.6, salePrice: 1.6, image: img('2026/06/stylus-safety-school-scissors.jpg'), categoryId: 226, slug: 'stylus-safety-school-scissors', onSale: false },
  { id: 33760, name: 'DILEMIC MASKIN TAPE 12MM', price: 1.7, salePrice: 1.7, image: img('2026/06/dilemic-maskin-tape-12mm.jpg'), categoryId: 226, slug: 'dilemic-maskin-tape-12mm', onSale: false },
  { id: 33759, name: 'M&G COLOR GRAPHIC PENCIL 4PCS', price: 1.55, salePrice: 1.55, image: img('2026/06/m-g-color-graphic-pencil-4pcs.jpg'), categoryId: 226, slug: 'm-g-color-graphic-pencil-4pcs', onSale: false },
  { id: 33758, name: 'M&G HIGHLIGHTER BLUE 24974', price: 0.55, salePrice: 0.55, image: img('2026/06/m-g-highlighter-blue-24974.jpg'), categoryId: 226, slug: 'm-g-highlighter-blue-24974', onSale: false },
  { id: 33757, name: 'CEREBOS BLACK PEPPER SHAKER 50G', price: 7.4, salePrice: 7.4, image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&h=400&fit=crop&auto=format', categoryId: 511, slug: 'cerebos-black-pepper-shaker-50g', onSale: false },
  { id: 33756, name: 'CHEETOS PUFFS CHICKEN SNACKS 96G', price: 0.5, salePrice: 0, image: img('2026/06/cheetos-puffs-chicken-snacks-96g.jpg'), categoryId: 289, slug: 'cheetos-puffs-chicken-snacks-96g', onSale: false },
  { id: 33755, name: 'INGRAMS MENS MOISTURE MAX CREAM 450', price: 4.99, salePrice: 4.99, image: img('2026/06/ingrams-mens-moisture-max-cream-450.jpg'), categoryId: 458, slug: 'ingrams-mens-moisture-max-cream-450', onSale: false },
  { id: 33754, name: 'NIVEA OIL IN LOTION ROS ARGAN 400ML', price: 8.99, salePrice: 8.99, image: img('2026/06/nivea-oil-in-lotion-ros-argan-400ml.jpg'), categoryId: 458, slug: 'nivea-oil-in-lotion-ros-argan-400ml', onSale: false },
  { id: 33753, name: 'SEPTONA COSMETIC WIPES VITAMIN C 20', price: 3.85, salePrice: 3.85, image: img('2026/06/septona-cosmetic-wipes-vitamin-c-20.jpg'), categoryId: 456, slug: 'septona-cosmetic-wipes-vitamin-c-20', onSale: false },
  { id: 33752, name: 'SEPTONA COSMETIC WIPES COCONUT 20S', price: 3.85, salePrice: 3.85, image: img('2026/06/septona-cosmetic-wipes-coconut-20s.jpg'), categoryId: 456, slug: 'septona-cosmetic-wipes-coconut-20s', onSale: false },
  { id: 33751, name: 'SEPTONA BABY WIPES CHAMOMILE 80S', price: 4.6, salePrice: 4.6, image: img('2026/06/septona-baby-wipes-chamomile-80s.jpg'), categoryId: 456, slug: 'septona-baby-wipes-chamomile-80s', onSale: false },
  { id: 33750, name: 'SEPTONA ANTI BAC WIPES LEM W/LID 60', price: 6.5, salePrice: 6.5, image: img('2026/06/septona-anti-bac-wipes-lem-w-lid-60.jpg'), categoryId: 456, slug: 'septona-anti-bac-wipes-lem-w-lid-60', onSale: false },
  { id: 33749, name: 'SEPTONA ANTI BACT WIPES 75% ETNL 60', price: 6.5, salePrice: 0, image: img('2026/06/septona-anti-bact-wipes-75-etnl-60.jpg'), categoryId: 456, slug: 'septona-anti-bact-wipes-75-etnl-60', onSale: false },
  { id: 33748, name: 'SEPTONA COTTON WOOL PRE-CUT 200G', price: 5.5, salePrice: 5.5, image: img('2026/06/septona-cotton-wool-pre-cut-200g.jpg'), categoryId: 456, slug: 'septona-cotton-wool-pre-cut-200g', onSale: false },
  { id: 33747, name: 'SEPTONA COTTON BUDS RND/D KIDS 100S', price: 2.1, salePrice: 2.1, image: img('2026/06/septona-cotton-buds-rnd-d-kids-100s.jpg'), categoryId: 456, slug: 'septona-cotton-buds-rnd-d-kids-100s', onSale: false }
];

// Sections from homepage
export const topSellers: RealProduct[] = [
  { id: 1231, name: 'Aquaclear  MineraL Water 500ml', price: 0.14, salePrice: 0.14, image: img('2022/03/6009803227328-Aquaclear-Still-Purified-Water-500ml-1.png'), categoryId: 260, slug: 'aquaclear-500ml', onSale: false },
  { id: 1210, name: 'Huletts Brown Sugar 2kg', price: 2.85, salePrice: 2.9, image: img('2022/02/Huletts-Brown-Sugar-2kg.png'), categoryId: 218, slug: 'huletts-brown-sugar-2kg', onSale: false },
  { id: 4620, name: 'PLAIN BUNS EACH', price: 0.16, salePrice: 0.16, image: img('2022/08/Plain-Buns.png'), categoryId: 265, slug: 'plain-buns', onSale: false },
  { id: 1034, name: 'Mahatma White Rice 2kg', price: 2.9, salePrice: 2.9, image: img('2022/03/6007421002914-Mahatma-White-Rice-2kg-1.png'), categoryId: 218, slug: 'mahatma-white-rice', onSale: false },
  { id: 1208, name: 'Gold Star White Sugar 2kg', price: 2.95, salePrice: 2.95, image: img('2022/03/Gold-Star-White-Sugar-2kg.png'), categoryId: 218, slug: 'gold-star-white-sugar-2kg', onSale: false },
  { id: 4083, name: 'LOBELS PRIME WHITE BREAD', price: 1, salePrice: 1, image: img('2022/05/Lobels-Prime-White-Loaf.png'), categoryId: 265, slug: 'lobels-prime-white-bread', onSale: false },
  { id: 2514, name: 'Ekono Spaghetti 400g', price: 0.5, salePrice: 0.5, image: img('2021/09/731717909361-Ekono-Spaghetti-400g.png'), categoryId: 218, slug: 'ekono-spaghetti-400g', onSale: false },
  { id: 11223, name: 'BAKERS INN SUPERIOR WHITE  BREAD', price: 1, salePrice: 1, image: img('2022/05/Bakers-Inn-Premium-Soft-White-Loaf.png'), categoryId: 265, slug: 'bakers-inn-superior-white-bread', onSale: false },
  { id: 1054, name: 'TM PnP UHT MILK FULL CREAM 1L', price: 1.6, salePrice: 1.6, image: img('2022/03/TM-Pick-n-Pay-Full-Cream-Milk-Front-Shot.png'), categoryId: 286, slug: 'tm-pnp-uht-milk-full-cream-1lt', onSale: false },
  { id: 6910, name: 'Dendairy Full Cream Milk Vp 1ltr', price: 1.6, salePrice: 1.6, image: img('2023/03/134249-Dendairy-Full-Cream-Milk-Value-Pack-1-Litre.png'), categoryId: 286, slug: 'dendairy-full-cream-milk-vp-1ltr', onSale: false },
  { id: 773, name: 'COLGATE TOOTHPASTE REG 100ML/150G', price: 1, salePrice: 1, image: img('2023/04/188003-Colgate-Maximum-Cavity-Protection-100ml.png'), categoryId: 235, slug: 'colgate-toothpaste-regular', onSale: false },
  { id: 2529, name: 'Cabbage', price: 1.25, salePrice: 1.25, image: img('2021/09/2023070000006-Cabbage.png'), categoryId: 307, slug: 'cabbage', onSale: false }
];

export const newArrivals: RealProduct[] = [
  { id: 33800, name: 'AE OSCIL/CERAMIC PTC HEATER AE-K6-J', price: 36, salePrice: 36, image: img('2026/06/ae-oscil-ceramic-ptc-heater-ae-k6-j.jpg'), categoryId: 617, slug: 'ae-oscil-ceramic-ptc-heater-ae-k6-j', onSale: false },
  { id: 33799, name: 'EPOL DOG FOOD-LAMB POTJIE 8KG', price: 23, salePrice: 23, image: img('2026/06/epol-dog-food-lamb-potjie-8kg.jpg'), categoryId: 616, slug: 'epol-dog-food-lamb-potjie-8kg', onSale: false },
  { id: 33798, name: 'CREAM-IT CREAMER 750G', price: 3.7, salePrice: 0, image: img('2026/06/cream-it-creamer-750g.jpg'), categoryId: 615, slug: 'cream-it-creamer-750g', onSale: false },
  { id: 33797, name: 'SNUG&SOFT PREMIUM DIAPERS SIZE 4', price: 8.95, salePrice: 0, image: img('2026/06/snug-soft-premium-diapers-size-4.jpg'), categoryId: 614, slug: 'snug-soft-premium-diapers-size-4', onSale: false },
  { id: 33794, name: 'SNUG&SOFT PREMIUM DIAPERS SIZE 1', price: 8.95, salePrice: 0, image: img('2026/06/snug-soft-premium-diapers-size-1.jpg'), categoryId: 614, slug: 'snug-soft-premium-diapers-size-1', onSale: false },
  { id: 33793, name: 'GRAND MASTERS ADULT DIAPERS XXLARGE', price: 8.95, salePrice: 0, image: img('2026/06/grand-masters-adult-diapers-xxlarge.jpg'), categoryId: 613, slug: 'grand-masters-adult-diapers-xxlarge', onSale: false },
  { id: 33795, name: 'SNUG&SOFT PREMIUM DIAPERS SIZE 2', price: 8.95, salePrice: 0, image: img('2026/06/snug-soft-premium-diapers-size-2.jpg'), categoryId: 614, slug: 'snug-soft-premium-diapers-size-2', onSale: false },
  { id: 33796, name: 'SNUG&SOFT PREMIUM DIAPERS SIZE 3', price: 8.95, salePrice: 0, image: img('2026/06/snug-soft-premium-diapers-size-3.jpg'), categoryId: 614, slug: 'snug-soft-premium-diapers-size-3', onSale: false },
  { id: 33792, name: 'GRAND MASTERS ADULT DIAPERS XLARGE', price: 8.95, salePrice: 0, image: img('2026/06/grand-masters-adult-diapers-xlarge.jpg'), categoryId: 612, slug: 'grand-masters-adult-diapers-xlarge', onSale: false },
  { id: 33791, name: 'GRAND MASTERS ADULT DIAPERS LARGE', price: 8.95, salePrice: 0, image: img('2026/06/grand-masters-adult-diapers-large.jpg'), categoryId: 611, slug: 'grand-masters-adult-diapers-large', onSale: false },
  { id: 33790, name: 'GRAND MASTERS ADULT DIAPERS MEDIUM', price: 8.95, salePrice: 0, image: img('2026/06/grand-masters-adult-diapers-medium.jpg'), categoryId: 610, slug: 'grand-masters-adult-diapers-medium', onSale: false },
  { id: 33789, name: 'KELLOG\'S HOT & SPICY NOODLES 5*70G', price: 2.25, salePrice: 0, image: img('2026/06/kellog-s-hot-spicy-noodles-5-70g.jpg'), categoryId: 609, slug: 'kellog-s-hot-spicy-noodles-5-70g', onSale: false }
];

export const trending: RealProduct[] = [
  { id: 1210, name: 'Huletts Brown Sugar 2kg', price: 2.85, salePrice: 2.9, image: img('2022/02/Huletts-Brown-Sugar-2kg.png'), categoryId: 218, slug: 'huletts-brown-sugar-2kg', onSale: true },
  { id: 971, name: 'Mazoe Orange Crush Juice  2lt', price: 4, salePrice: 4, image: img('2022/03/5449000062994-Mazoe-Orange-2-Litres.png'), categoryId: 260, slug: 'mazoe-orange-crush-juice-2lt', onSale: false },
  { id: 4498, name: 'Bananas Per Kg', price: 1.55, salePrice: 1.55, image: img('2022/08/bananas.png'), categoryId: 307, slug: 'banana', onSale: false },
  { id: 2530, name: 'Tomatoes Per kg', price: 1.75, salePrice: 1.75, image: img('2021/09/2029950000005-Tomatoes-Per-kg.png'), categoryId: 307, slug: 'tomatoes-per-kg', onSale: false },
  { id: 2513, name: 'Potatoes 10kg', price: 10.5, salePrice: 10.5, image: img('2021/09/731717909224-Potatoes-10kg.png'), categoryId: 307, slug: 'potatoes-10kg', onSale: false },
  { id: 4083, name: 'LOBELS PRIME WHITE BREAD', price: 1, salePrice: 1, image: img('2022/05/Lobels-Prime-White-Loaf.png'), categoryId: 265, slug: 'lobels-prime-white-bread', onSale: false },
  { id: 1034, name: 'Mahatma White Rice 2kg', price: 2.9, salePrice: 2.9, image: img('2022/03/6007421002914-Mahatma-White-Rice-2kg-1.png'), categoryId: 218, slug: 'mahatma-white-rice', onSale: false },
  { id: 7788, name: 'RAHA COOKING OIL 2L', price: 3.35, salePrice: 3.35, image: img('2023/04/611138719391-RAHA-Premium-Quality-2-Litres.png'), categoryId: 218, slug: 'raha-cooking-oil-2l', onSale: false },
  { id: 2528, name: 'ONION LOCAL P/KG', price: 2.79, salePrice: 2.79, image: img('2021/09/2012880000009-Onions-Per-kg.png'), categoryId: 307, slug: 'onions-per-kg', onSale: false },
  { id: 6910, name: 'Dendairy Full Cream Milk Vp 1ltr', price: 1.6, salePrice: 1.6, image: img('2023/03/134249-Dendairy-Full-Cream-Milk-Value-Pack-1-Litre.png'), categoryId: 286, slug: 'dendairy-full-cream-milk-vp-1ltr', onSale: false },
  { id: 773, name: 'COLGATE TOOTHPASTE REG 100ML/150G', price: 1, salePrice: 1, image: img('2023/04/188003-Colgate-Maximum-Cavity-Protection-100ml.png'), categoryId: 235, slug: 'colgate-toothpaste-regular', onSale: false },
  { id: 1229, name: 'Red Seal  Roller Meal 10kg', price: 5.65, salePrice: 5.65, image: img('2022/03/Red-Seal-Super-Roller-Meal-10kg.png'), categoryId: 218, slug: 'red-seal-roller-meal-10kg', onSale: false }
];

export const biggestDiscounts: RealProduct[] = [
  { id: 32606, name: 'COBRA ACTIVE TILE CL DELIC BR 750ML', price: 7.3, salePrice: 0, image: 'https://images.unsplash.com/photo-1585421514284-efb74c2b69ba?w=400&h=400&fit=crop&auto=format', categoryId: 452, slug: 'cobra-active-tile-cl-delic-br-750ml', onSale: false },
  { id: 31530, name: 'GARNIER ROLL ON F/EN INVISI B&W 50M', price: 4, salePrice: 0, image: img('2026/01/garnier-roll-on-f-en-invisi-b-w-50m.jpg'), categoryId: 573, slug: 'garnier-roll-on-f-en-invisi-b-w-50m', onSale: false },
  { id: 31533, name: 'GARNIER R/ON FLORAL FRESH 50ML', price: 4, salePrice: 0, image: img('2026/01/garnier-r-on-floral-fresh-50ml.jpg'), categoryId: 573, slug: 'garnier-r-on-floral-fresh-50ml', onSale: false },
  { id: 31567, name: 'GARNIER DEO SENSITIVE 48HR 50ML', price: 4, salePrice: 0, image: img('2026/01/garnier-deo-sensitive-48hr-50ml.jpg'), categoryId: 236, slug: 'garnier-deo-sensitive-48hr-50ml', onSale: false },
  { id: 31568, name: 'GARNIER MEN R/O ABSOLUTE 48HR 50ML', price: 4, salePrice: 0, image: img('2026/01/garnier-men-r-o-absolute-48hr-50ml.jpg'), categoryId: 236, slug: 'garnier-men-r-o-absolute-48hr-50ml', onSale: false },
  { id: 31628, name: 'PURITY 2 VANILLA CUSTARD 125ML', price: 1.5, salePrice: 0, image: img('2026/01/purity-2-vanilla-custard-125ml.jpg'), categoryId: 246, slug: 'purity-2-vanilla-custard-125ml', onSale: false },
  { id: 31630, name: 'PURITY 2-PRUNES-125ml', price: 1.5, salePrice: 0, image: img('2026/01/purity-2-prunes-125ml.jpg'), categoryId: 246, slug: 'purity-2-prunes-125ml', onSale: false },
  { id: 31917, name: 'ZAPNAX CHEESE 30G', price: 0.1, salePrice: 0, image: img('2026/01/zapnax-cheese-30g.jpg'), categoryId: 289, slug: 'zapnax-cheese-30g', onSale: false },
  { id: 32275, name: 'NIVEA MEN COOL KICK BODY LOTN 250ML', price: 6, salePrice: 0, image: img('2026/02/nivea-men-cool-kick-body-lotn-250ml.jpg'), categoryId: 458, slug: 'nivea-men-cool-kick-body-lotn-250ml', onSale: false },
  { id: 32561, name: 'WHISKAS POUCH M/P KITTEN MEAT 85G', price: 2.05, salePrice: 0, image: 'https://images.unsplash.com/photo-1615497001839-b0a0eac3274c?w=400&h=400&fit=crop&auto=format', categoryId: 494, slug: 'whiskas-pouch-m-p-kitten-meat-85g', onSale: false },
  { id: 32605, name: 'COBRA ACTIVE TILE CL FL PETAL 750ML', price: 7.3, salePrice: 0, image: 'https://images.unsplash.com/photo-1585421514284-efb74c2b69ba?w=400&h=400&fit=crop&auto=format', categoryId: 452, slug: 'cobra-active-tile-cl-fl-petal-750ml', onSale: false },
  { id: 33628, name: 'COMFITEX PADS 8\'S BODYFORM WINGED S', price: 1, salePrice: 0, image: img('2026/05/comfitex-pads-8-s-bodyform-winged-s.jpg'), categoryId: 459, slug: 'comfitex-pads-8-s-bodyform-winged-s', onSale: false }
];
