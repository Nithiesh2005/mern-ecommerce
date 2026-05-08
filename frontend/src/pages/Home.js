import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getFeaturedProducts } from '../redux/slices/productSlice';
import ProductCard from '../components/ProductCard';
import { Link } from 'react-router-dom';

const Home = () => {
  const dispatch = useDispatch();
  const { featured, loading } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(getFeaturedProducts());
  }, [dispatch]);

  return (
    <main className="space-y-24">
      <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.18),_transparent_35%),_radial-gradient(circle_at_bottom_right,_rgba(16,185,129,0.16),_transparent_30%)] py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] items-center">
            <div className="space-y-8">
              <span className="inline-flex rounded-full bg-slate-900/95 px-4 py-2 text-sm font-semibold uppercase tracking-[0.2em] text-white shadow-lg">
                Premium shopping reimagined
              </span>
              <h1 className="text-5xl font-bold tracking-tight text-slate-950 sm:text-6xl">
                Discover luxury products with effortless checkout.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-slate-600">
                Explore curated collections, deep savings, and a smooth experience built for modern shoppers.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <Link to="/shop" className="inline-flex items-center justify-center rounded-full bg-slate-950 px-8 py-4 text-sm font-semibold text-white shadow-xl transition hover:bg-slate-800">
                  Shop Collection
                </Link>
                <Link to="/orders" className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-8 py-4 text-sm font-semibold text-slate-900 transition hover:border-slate-400">
                  Track Order
                </Link>
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div className="glass-card p-6">
                <h3 className="text-lg font-semibold text-slate-900">Fast Delivery</h3>
                <p className="mt-3 text-slate-500">Next-day options and global shipping for premium orders.</p>
              </div>
              <div className="glass-card p-6">
                <h3 className="text-lg font-semibold text-slate-900">Curated Collections</h3>
                <p className="mt-3 text-slate-500">Hand-picked products from trusted vendors and top brands.</p>
              </div>
              <div className="glass-card p-6">
                <h3 className="text-lg font-semibold text-slate-900">Secure Checkout</h3>
                <p className="mt-3 text-slate-500">Card, Stripe, and wallet payment options with PCI-grade security.</p>
              </div>
              <div className="glass-card p-6">
                <h3 className="text-lg font-semibold text-slate-900">Priority Support</h3>
                <p className="mt-3 text-slate-500">Premium customer service for every purchase.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-10">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">Trending</p>
              <h2 className="text-4xl font-bold text-slate-950">Featured Products</h2>
            </div>
            <Link to="/shop" className="text-sm font-semibold text-slate-700 transition hover:text-slate-900">
              Browse all products →
            </Link>
          </div>

          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-slate-900"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
              {featured.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
};

export default Home;
