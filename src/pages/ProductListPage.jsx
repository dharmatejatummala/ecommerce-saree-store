import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import FilterSidebar from '../components/FilterSidebar';
import { SkeletonGrid } from '../components/SkeletonCard';

const SORT_OPTIONS = [
  { label: 'Recommended', value: 'recommended' },
  { label: 'Price: Low to High', value: 'price-asc' },
  { label: 'Price: High to Low', value: 'price-desc' },
  { label: 'Newest First', value: 'new' },
  { label: 'Top Rated', value: 'rating' },
  { label: 'Discount', value: 'discount' },
];

const defaultFilters = { categories: [], colors: [], fabrics: [], priceRange: null };

const ProductListPage = () => {
  const [searchParams] = useSearchParams();
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState(defaultFilters);
  const [sort, setSort] = useState('recommended');
  const [filterOpen, setFilterOpen] = useState(false);

  // Read URL params
  const categoryParam = searchParams.get('category');
  const searchParam = searchParams.get('search');
  const trendingParam = searchParams.get('trending');
  const newParam = searchParams.get('new');

  useEffect(() => {
    if (categoryParam) setFilters(f => ({ ...f, categories: [categoryParam] }));
    else setFilters(defaultFilters);
  }, [categoryParam]);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(t);
  }, []);

  const filtered = useMemo(() => {
    let result = [...products];

    // URL-based filters
    if (trendingParam) result = result.filter(p => p.isTrending);
    if (newParam) result = result.filter(p => p.isNew);
    if (searchParam) {
      const q = searchParam.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tags.some(t => t.includes(q))
      );
    }

    // Sidebar filters
    if (filters.categories.length > 0) {
      result = result.filter(p => filters.categories.includes(p.category));
    }
    if (filters.colors.length > 0) {
      result = result.filter(p => filters.colors.includes(p.color));
    }
    if (filters.fabrics.length > 0) {
      result = result.filter(p => filters.fabrics.includes(p.fabric));
    }
    if (filters.priceRange) {
      result = result.filter(p => p.price >= filters.priceRange.min && p.price <= filters.priceRange.max);
    }

    // Sort
    switch (sort) {
      case 'price-asc': result.sort((a, b) => a.price - b.price); break;
      case 'price-desc': result.sort((a, b) => b.price - a.price); break;
      case 'new': result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)); break;
      case 'rating': result.sort((a, b) => b.rating - a.rating); break;
      case 'discount': result.sort((a, b) => b.discount - a.discount); break;
      default: result.sort((a, b) => (b.isTrending ? 1 : 0) - (a.isTrending ? 1 : 0)); break;
    }

    return result;
  }, [filters, sort, trendingParam, newParam, searchParam]);

  const pageTitle = categoryParam
    ? `${categoryParam} Sarees`
    : trendingParam ? 'Trending Sarees'
    : newParam ? 'New Arrivals'
    : searchParam ? `Search: "${searchParam}"`
    : 'All Sarees';

  return (
    <div className="min-h-screen bg-white dark:bg-maroon-950 pt-20 md:pt-28">
      {/* Breadcrumb / Header */}
      <div className="bg-cream-50 dark:bg-maroon-900 border-b border-cream-200 dark:border-maroon-800 py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <p className="font-body text-[10px] text-gray-400 tracking-widest uppercase mb-2">
            Home / Collections
          </p>
          <h1 className="font-display text-3xl md:text-5xl font-light text-maroon-800 dark:text-cream-100">
            {pageTitle}
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-10 py-10">
        <div className="flex gap-10">
          {/* Filter Sidebar - Desktop */}
          <aside className="hidden md:block w-56 flex-shrink-0 pt-1">
            <FilterSidebar
              filters={filters}
              onChange={setFilters}
              onReset={() => setFilters(defaultFilters)}
              resultCount={filtered.length}
            />
          </aside>

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {/* Toolbar */}
            <div className="flex items-center justify-between mb-7 flex-wrap gap-3">
              <p className="text-sm text-gray-400 font-body">
                <span className="text-maroon-700 dark:text-gold-300 font-medium">{filtered.length}</span> products
              </p>
              <div className="flex items-center gap-3">
                {/* Mobile Filter Button */}
                <button
                  onClick={() => setFilterOpen(true)}
                  className="md:hidden flex items-center gap-2 border border-gray-200 dark:border-maroon-700 px-3 py-2 text-xs font-body text-maroon-700 dark:text-cream-200 tracking-wide"
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 13.5V3.75m0 9.75a1.5 1.5 0 010 3m0-3a1.5 1.5 0 000 3m0 3.75V16.5m12-3V3.75m0 9.75a1.5 1.5 0 010 3m0-3a1.5 1.5 0 000 3m0 3.75V16.5m-6-9V3.75m0 3.75a1.5 1.5 0 010 3m0-3a1.5 1.5 0 000 3m0 9.75V10.5" />
                  </svg>
                  Filters
                </button>

                {/* Sort */}
                <select
                  value={sort}
                  onChange={e => setSort(e.target.value)}
                  className="text-xs font-body border border-gray-200 dark:border-maroon-700 bg-white dark:bg-maroon-900 text-maroon-800 dark:text-cream-200 px-3 py-2 focus:outline-none focus:border-maroon-700 cursor-pointer"
                >
                  {SORT_OPTIONS.map(o => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Active Filters */}
            {(filters.categories.length > 0 || filters.colors.length > 0 || filters.fabrics.length > 0 || filters.priceRange) && (
              <div className="flex flex-wrap gap-2 mb-6">
                {filters.categories.map(c => (
                  <span key={c} className="flex items-center gap-1.5 bg-maroon-50 dark:bg-maroon-900 border border-maroon-200 dark:border-maroon-700 text-maroon-700 dark:text-cream-200 text-xs font-body px-3 py-1">
                    {c}
                    <button onClick={() => setFilters(f => ({ ...f, categories: f.categories.filter(x => x !== c) }))} className="hover:text-maroon-900">×</button>
                  </span>
                ))}
                {filters.colors.map(c => (
                  <span key={c} className="flex items-center gap-1.5 bg-maroon-50 dark:bg-maroon-900 border border-maroon-200 dark:border-maroon-700 text-maroon-700 dark:text-cream-200 text-xs font-body px-3 py-1">
                    {c}
                    <button onClick={() => setFilters(f => ({ ...f, colors: f.colors.filter(x => x !== c) }))} className="hover:text-maroon-900">×</button>
                  </span>
                ))}
                {filters.priceRange && (
                  <span className="flex items-center gap-1.5 bg-maroon-50 dark:bg-maroon-900 border border-maroon-200 dark:border-maroon-700 text-maroon-700 dark:text-cream-200 text-xs font-body px-3 py-1">
                    {filters.priceRange.label}
                    <button onClick={() => setFilters(f => ({ ...f, priceRange: null }))} className="hover:text-maroon-900">×</button>
                  </span>
                )}
              </div>
            )}

            {/* Grid */}
            {loading ? (
              <SkeletonGrid count={8} />
            ) : filtered.length === 0 ? (
              <div className="text-center py-20">
                <p className="font-display text-3xl text-gray-300 dark:text-maroon-700 mb-3">No sarees found</p>
                <p className="font-body text-sm text-gray-400 mb-6">Try adjusting your filters</p>
                <button onClick={() => setFilters(defaultFilters)} className="btn-outline">Clear Filters</button>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
                {filtered.map(p => <ProductCard key={p.id} product={p} />)}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {filterOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setFilterOpen(false)} />
          <div className="relative ml-auto w-72 h-full bg-white dark:bg-maroon-950 overflow-y-auto p-6 shadow-xl animate-slide-up">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-body text-xs tracking-widest uppercase text-maroon-700 dark:text-gold-300 font-medium">Filters</h2>
              <button onClick={() => setFilterOpen(false)}>
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <FilterSidebar
              filters={filters}
              onChange={(f) => { setFilters(f); }}
              onReset={() => setFilters(defaultFilters)}
              resultCount={filtered.length}
            />
            <button onClick={() => setFilterOpen(false)} className="btn-primary w-full mt-6 text-center">
              Apply Filters
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductListPage;
