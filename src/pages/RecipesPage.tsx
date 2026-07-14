import { useState, useMemo } from 'react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { RecipeCard } from '@/components/home/RecipeCard';
import { recipes } from '@/data';
import { Search, ChevronRight, Home } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const filters = ['All', 'Easy', 'Medium', 'Hard'] as const;

export default function RecipesPage() {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    return recipes.filter((r) => {
      const matchesFilter = activeFilter === 'All' || r.difficulty === activeFilter;
      const matchesSearch =
        r.title.toLowerCase().includes(search.toLowerCase()) ||
        r.description.toLowerCase().includes(search.toLowerCase());
      return matchesFilter && matchesSearch;
    });
  }, [activeFilter, search]);

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-100">
        <Container>
          <nav className="flex items-center gap-2 py-3 text-sm text-gray-400">
            <Link to="/" className="flex items-center gap-1 hover:text-brand-primary transition-colors">
              <Home className="w-3.5 h-3.5" />
              Home
            </Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-gray-700 font-medium">Recipes</span>
          </nav>
        </Container>
      </div>

      {/* Header */}
      <section className="py-12 lg:py-16 bg-gradient-to-br from-brand-primary via-brand-primary-dark to-[#8a1532] text-white">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >
            <h1 className="font-[var(--font-family-display)] text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Inspiring Recipes
            </h1>
            <p className="text-white/80 text-base sm:text-lg">
              Discover delicious meals made with our fresh ingredients. From quick weeknight dinners to weekend feasts.
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Filters & Search */}
      <section className="py-6 border-b border-gray-100 bg-white sticky top-0 z-10">
        <Container>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2 flex-wrap">
              {filters.map((f) => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer ${
                    activeFilter === f
                      ? 'bg-brand-primary text-white shadow-md shadow-brand-primary/20'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search recipes..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 text-sm border-2 border-gray-200 rounded-xl bg-white transition-all duration-200 outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/10"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Recipe Grid */}
      <section className="py-10 lg:py-14">
        <Container>
          {filtered.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <p className="text-gray-400 text-lg mb-2">No recipes found</p>
              <p className="text-gray-300 text-sm">Try adjusting your search or filters</p>
            </motion.div>
          ) : (
            <motion.div
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              {filtered.map((recipe, i) => (
                <motion.div
                  key={recipe.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                >
                  <RecipeCard recipe={recipe} />
                </motion.div>
              ))}
            </motion.div>
          )}
        </Container>
      </section>
    </main>
  );
}
