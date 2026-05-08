import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getProducts } from '../redux/slices/productSlice';
import ProductCard from '../components/ProductCard';
import { FiFilter } from 'react-icons/fi';

const Shop = () => {
  const dispatch = useDispatch();
  const { items, loading } = useSelector((state) => state.products);
  const [filters, setFilters] = useState({
    category: '',
    search: '',
    minPrice: '',
    maxPrice: '',
  });
  const [showFilters, setShowFilters] = useState(false);

  const categories = ['Electronics', 'Clothing', 'Home', 'Books', 'Sports'];

  useEffect(() => {
    dispatch(getProducts(filters));
  }, [dispatch, filters]);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSearch = (e) => {
    e.preventDefault();
    dispatch(getProducts(filters));
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-10 rounded-[36px] bg-white/90 p-8 shadow-[0_40px_120px_-80px_rgba(15,23,42,0.4)] backdrop-blur-xl">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">Shop</p>
              <h1 className="text-4xl font-bold text-slate-950">Find the latest premium products</h1>
            </div>
            <p className="max-w-xl text-slate-600">Refine products by category, price range, and popularity with our premium shop experience.</p>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[320px_minmax(0,1fr)]">
          <aside className={`rounded-[36px] border border-slate-200 bg-white/90 p-6 shadow-lg transition ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <h2 className="text-xl font-semibold text-slate-950 mb-6">Filters</h2>
            <div className="space-y-6">
              <div>
                <label className="mb-3 block text-sm font-semibold text-slate-700">Search</label>
                <input
                  type="text"
                  name="search"
                  value={filters.search}
                  onChange={handleFilterChange}
                  placeholder="Find a product"
                  className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>

              <div>
                <label className="mb-3 block text-sm font-semibold text-slate-700">Category</label>
                <select
                  name="category"
                  value={filters.category}
                  onChange={handleFilterChange}
                  className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                >
                  <option value="">All Categories</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-3 block text-sm font-semibold text-slate-700">Price Range</label>
                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    type="number"
                    name="minPrice"
                    value={filters.minPrice}
                    onChange={handleFilterChange}
                    placeholder="Min"
                    className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                  <input
                    type="number"
                    name="maxPrice"
                    value={filters.maxPrice}
                    onChange={handleFilterChange}
                    placeholder="Max"
                    className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>
              </div>

              <button
                onClick={handleSearch}
                className="w-full rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white shadow-xl transition hover:bg-slate-800"
              >
                Apply Filters
              </button>
            </div>
          </aside>

          <section>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="mb-6 inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-slate-800 lg:hidden"
            >
              <FiFilter /> Filters
            </button>

            {loading ? (
              <div className="flex min-h-[420px] items-center justify-center rounded-[36px] bg-white/90 shadow-lg">
                <div className="animate-spin rounded-full h-14 w-14 border-b-2 border-slate-900"></div>
              </div>
            ) : items.length > 0 ? (
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {items.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>
            ) : (
              <div className="rounded-[36px] bg-white/90 p-12 text-center shadow-lg">
                <p className="text-xl font-semibold text-slate-700">No products matched your search.</p>
                <p className="mt-3 text-slate-500">Try adjusting filters or search terms to discover more premium items.</p>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};

export default Shop;
