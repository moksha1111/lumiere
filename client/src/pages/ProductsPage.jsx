import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../utils/axios';
import ProductCard from '../components/ProductCard';
import Spinner from '../components/Spinner';
import { AdjustmentsHorizontalIcon, MagnifyingGlassIcon, XMarkIcon } from '@heroicons/react/24/outline';

const SORT_OPTIONS = [
  { label: 'Newest', value: 'newest' },
  { label: 'Price: Low to High', value: 'price_asc' },
  { label: 'Price: High to Low', value: 'price_desc' },
  { label: 'Top Rated', value: 'rating' },
];

const DEFAULT_CATEGORIES = ['Lips', 'Eyes', 'Face', 'Skincare', 'Fragrance'];

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [categories, setCategories] = useState(DEFAULT_CATEGORIES);
  const [keyword, setKeyword] = useState(searchParams.get('keyword') || '');
  const [showFilters, setShowFilters] = useState(false);

  const currentPage = Number(searchParams.get('page')) || 1;
  const currentCategory = searchParams.get('category') || '';
  const currentSort = searchParams.get('sort') || '';
  const currentMin = searchParams.get('minPrice') || '';
  const currentMax = searchParams.get('maxPrice') || '';
  const currentKeyword = searchParams.get('keyword') || '';

  useEffect(() => {
    api.get('/products/categories').then(({ data }) => {
      if (Array.isArray(data) && data.length) setCategories(data);
    }).catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams(searchParams);
    api.get(`/products?${params}`)
      .then(({ data }) => { setProducts(data.products || []); setTotal(data.total || 0); setPages(data.pages || 1); })
      .catch(() => { setProducts([]); setTotal(0); })
      .finally(() => setLoading(false));
  }, [searchParams]);

  const setParam = (key, val) => {
    const p = new URLSearchParams(searchParams);
    if (val) p.set(key, val); else p.delete(key);
    p.delete('page');
    setSearchParams(p);
  };

  const clearAll = () => {
    setKeyword('');
    setSearchParams(new URLSearchParams());
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setParam('keyword', keyword);
  };

  const hasFilters = currentCategory || currentMin || currentMax || currentKeyword || currentSort;

  return (
    <div>
      {/* Hero banner */}
      <section className="bg-gradient-to-br from-brand-50 via-cream to-brand-100/60 py-20 border-b border-brand-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-brand-500 text-xs font-semibold uppercase tracking-[0.4em] mb-4">The Collection</p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-stone-900 font-medium mb-4">
            {currentCategory || 'Shop All Cosmetics'}
          </h1>
          <p className="text-stone-500 font-light">{total} exquisite pieces, clean-formulated and crafted to last.</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Toolbar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
          <form onSubmit={handleSearch} className="flex flex-1 max-w-md">
            <input value={keyword} onChange={e => setKeyword(e.target.value)} placeholder="Search products..." className="flex-1 border border-brand-200 rounded-l-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-500 bg-white" />
            <button type="submit" className="bg-brand-500 text-white px-5 py-2.5 rounded-r-xl hover:bg-brand-600 transition-colors">
              <MagnifyingGlassIcon className="w-4 h-4" />
            </button>
          </form>
          <div className="flex gap-3">
            <select value={currentSort} onChange={e => setParam('sort', e.target.value)} className="border border-brand-200 rounded-xl px-4 py-2.5 text-sm bg-white focus:outline-none focus:border-brand-500">
              <option value="">Sort by</option>
              {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
            <button onClick={() => setShowFilters(!showFilters)} className="flex items-center gap-2 border border-brand-200 rounded-xl px-4 py-2.5 text-sm hover:border-brand-500 transition-colors bg-white">
              <AdjustmentsHorizontalIcon className="w-4 h-4" />
              Filters
            </button>
          </div>
        </div>

        {/* Category pills */}
        <div className="flex flex-wrap gap-2 mb-6">
          <button onClick={() => setParam('category', '')} className={`px-5 py-2 rounded-full text-xs font-semibold tracking-widest uppercase transition-colors ${!currentCategory ? 'bg-stone-900 text-white' : 'bg-white border border-brand-100 text-stone-600 hover:border-brand-500 hover:text-brand-500'}`}>All</button>
          {categories.map(c => (
            <button key={c} onClick={() => setParam('category', c)} className={`px-5 py-2 rounded-full text-xs font-semibold tracking-widest uppercase transition-colors ${currentCategory === c ? 'bg-stone-900 text-white' : 'bg-white border border-brand-100 text-stone-600 hover:border-brand-500 hover:text-brand-500'}`}>{c}</button>
          ))}
        </div>

        {/* Filters panel */}
        {showFilters && (
          <div className="bg-white border border-brand-100 rounded-2xl p-6 mb-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-semibold tracking-widest uppercase text-stone-500 mb-2">Min Price</label>
              <input type="number" value={currentMin} onChange={e => setParam('minPrice', e.target.value)} placeholder="$0" className="w-full border border-brand-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-500" />
            </div>
            <div>
              <label className="block text-xs font-semibold tracking-widest uppercase text-stone-500 mb-2">Max Price</label>
              <input type="number" value={currentMax} onChange={e => setParam('maxPrice', e.target.value)} placeholder="Any" className="w-full border border-brand-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-500" />
            </div>
          </div>
        )}

        {/* Active filter pills */}
        {hasFilters && (
          <div className="flex flex-wrap items-center gap-2 mb-8">
            <span className="text-xs uppercase tracking-widest text-stone-400">Active:</span>
            {currentCategory && <FilterChip label={currentCategory} onClear={() => setParam('category', '')} />}
            {currentKeyword && <FilterChip label={`"${currentKeyword}"`} onClear={() => { setKeyword(''); setParam('keyword', ''); }} />}
            {currentMin && <FilterChip label={`Min $${currentMin}`} onClear={() => setParam('minPrice', '')} />}
            {currentMax && <FilterChip label={`Max $${currentMax}`} onClear={() => setParam('maxPrice', '')} />}
            {currentSort && <FilterChip label={SORT_OPTIONS.find(o => o.value === currentSort)?.label} onClear={() => setParam('sort', '')} />}
            <button onClick={clearAll} className="text-xs text-brand-600 font-semibold hover:text-brand-700 ml-2 tracking-widest uppercase">Clear all</button>
          </div>
        )}

        {/* Grid */}
        {loading ? <Spinner /> : products.length === 0 ? (
          <div className="text-center py-24 text-stone-400">
            <p className="font-display text-3xl mb-2">Nothing found</p>
            <p className="font-light">Try adjusting your filters or keyword.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map(p => <ProductCard key={p._id} product={p} />)}
          </div>
        )}

        {pages > 1 && (
          <div className="flex justify-center mt-14 gap-2">
            {Array.from({ length: pages }, (_, i) => i + 1).map(p => (
              <button key={p} onClick={() => setParam('page', p)} className={`w-11 h-11 rounded-xl font-semibold text-sm transition-colors ${currentPage === p ? 'bg-brand-500 text-white shadow-soft' : 'bg-white border border-brand-100 text-stone-600 hover:border-brand-500'}`}>{p}</button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function FilterChip({ label, onClear }) {
  return (
    <button onClick={onClear} className="flex items-center gap-1.5 bg-brand-50 border border-brand-200 text-brand-700 text-xs font-medium px-3 py-1.5 rounded-full hover:bg-brand-100 transition-colors">
      {label}
      <XMarkIcon className="w-3 h-3" />
    </button>
  );
}
