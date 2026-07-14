import { Hero } from '@/components/home/Hero';
import { CategoryGrid } from '@/components/home/CategoryGrid';
import { ProductSection } from '@/components/home/ProductSection';
import { WeeklySpecials } from '@/components/home/WeeklySpecials';
import { Container } from '@/components/ui/Container';
import { products } from '@/data';
import { Link } from 'react-router-dom';
import { RecipeCard } from '@/components/home/RecipeCard';
import { recipes } from '@/data';

const topSelling = products.slice(0, 8);
const newArrivals = products.filter((p) => p.isNew).length > 0
  ? products.filter((p) => p.isNew)
  : products.slice(4, 8);
const trending = products.filter((p) => p.rating >= 4.5);

export default function HomePage() {
  return (
    <>
      <Hero />
      <CategoryGrid />
      <WeeklySpecials />
      <ProductSection
        title="Top Selling"
        subtitle="Most loved by our customers"
        products={topSelling}
        viewAllLink="/shop"
      />
      <ProductSection
        title="New Arrivals"
        subtitle="Fresh additions to our shelves"
        products={newArrivals}
        viewAllLink="/shop"
      />
      <ProductSection
        title="Trending Now"
        subtitle="What everyone is buying"
        products={trending}
        viewAllLink="/shop"
      />

      {/* Recipes section */}
      <section className="py-16 lg:py-20">
        <Container>
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="section-heading">Inspiring Recipes</h2>
              <p className="text-gray-500 mt-1.5 text-sm">
                Discover delicious meals made with our fresh ingredients
              </p>
          </div>
          <Link
            to="/recipes"
            className="hidden sm:flex items-center gap-1.5 text-sm font-medium text-brand-primary hover:text-brand-primary-dark transition-colors"
          >
            View All Recipes
          </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {recipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        </Container>
      </section>

      {/* CTA Banner */}
      <section className="py-12 lg:py-16">
        <Container>
          <div className="relative overflow-hidden rounded-3xl bg-brand-primary p-8 sm:p-12 lg:p-16 text-center">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full -translate-x-1/2 -translate-y-1/2" />
              <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/3 translate-y-1/3" />
            </div>
            <div className="relative z-10">
              <h2 className="font-[var(--font-family-display)] text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4">
                Download the TM Pick n Pay App
              </h2>
              <p className="text-white/80 text-base sm:text-lg mb-8 max-w-xl mx-auto">
                Shop from anywhere, track your orders, and get exclusive app-only deals.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a
                  href="https://play.google.com/store/apps/details?id=zw.co.tmpnponline.tmpnp_application&hl=en"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white text-gray-900 rounded-xl font-semibold text-sm hover:bg-gray-100 transition-colors"
                >
                  Get it on Google Play
                </a>
                <a
                  href="https://apps.apple.com/zw/app/tm-pnp-mobile-app/id6744691576"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white text-gray-900 rounded-xl font-semibold text-sm hover:bg-gray-100 transition-colors"
                >
                  Download on App Store
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
