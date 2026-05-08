import React from 'react';
import { Link } from 'react-router-dom';
import { FiShoppingCart, FiHeart, FiEye } from 'react-icons/fi';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/slices/cartSlice';
import toast from 'react-hot-toast';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    dispatch(addToCart({ productId: product._id, quantity: 1 }))
      .then(() => {
        toast.success('Added to cart!');
      })
      .catch(() => {
        toast.error('Failed to add to cart');
      });
  };

  return (
    <article className="group overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-[0_20px_60px_-30px_rgba(15,23,42,0.35)] transition duration-500 hover:-translate-y-1 hover:shadow-[0_30px_80px_-40px_rgba(15,23,42,0.4)]">
      <div className="relative overflow-hidden rounded-t-[32px] bg-slate-100">
        {product.images?.[0]?.url ? (
          <img
            src={product.images[0].url}
            alt={product.name}
            className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-64 items-center justify-center text-slate-400">No Image</div>
        )}

        <div className="absolute inset-x-0 top-4 flex justify-between px-4">
          {product.discountPrice && (
            <span className="rounded-full bg-primary px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-white shadow-md">
              Sale
            </span>
          )}
          <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-slate-700 shadow-sm">
            {product.category || 'Popular'}
          </span>
        </div>

        <div className="absolute inset-x-0 bottom-4 flex justify-center gap-3 opacity-0 transition duration-300 group-hover:opacity-100">
          <button
            onClick={handleAddToCart}
            className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-slate-900 text-white shadow-xl transition hover:bg-slate-800"
            title="Add to Cart"
          >
            <FiShoppingCart size={18} />
          </button>
          <button
            className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-slate-900 shadow-xl transition hover:bg-slate-100"
            title="Wishlist"
          >
            <FiHeart size={18} />
          </button>
          <Link
            to={`/product/${product._id}`}
            className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-slate-900 shadow-xl transition hover:bg-slate-100"
            title="View"
          >
            <FiEye size={18} />
          </Link>
        </div>
      </div>

      <div className="space-y-4 p-6">
        <div className="flex items-center justify-between gap-3">
          <Link to={`/product/${product._id}`} className="text-lg font-semibold text-slate-900 transition hover:text-primary">
            {product.name}
          </Link>
          <span className="text-sm text-slate-500">{product.rating?.toFixed(1) || '4.8'}</span>
        </div>

        <p className="text-sm leading-6 text-slate-500 line-clamp-2">{product.description}</p>

        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-2xl font-bold text-slate-900">${product.price.toFixed(2)}</p>
            {product.discountPrice && (
              <p className="text-sm text-slate-400 line-through">${product.discountPrice.toFixed(2)}</p>
            )}
          </div>
          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${product.stock > 0 ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
            {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
          </span>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
