import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getProductById } from '../redux/slices/productSlice';
import { addToCart } from '../redux/slices/cartSlice';
import { FiShoppingCart, FiHeart } from 'react-icons/fi';
import toast from 'react-hot-toast';

const ProductDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { selectedProduct, loading } = useSelector((state) => state.products);
  const [quantity, setQuantity] = React.useState(1);

  useEffect(() => {
    dispatch(getProductById(id));
  }, [id, dispatch]);

  const handleAddToCart = () => {
    dispatch(addToCart({ productId: id, quantity }))
      .then(() => {
        toast.success('Added to cart!');
      })
      .catch(() => {
        toast.error('Failed to add to cart');
      });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-slate-900"></div>
      </div>
    );
  }

  if (!selectedProduct) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <p className="text-xl text-slate-700">Product not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid gap-8 xl:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-[36px] bg-white p-8 shadow-[0_40px_120px_-80px_rgba(15,23,42,0.35)]">
            <div className="grid gap-4 md:grid-cols-[0.9fr_0.25fr]">
              <div className="rounded-[28px] overflow-hidden bg-slate-100 shadow-sm">
                {selectedProduct.images?.[0]?.url ? (
                  <img
                    src={selectedProduct.images[0].url}
                    alt={selectedProduct.name}
                    className="w-full object-cover"
                    style={{ minHeight: '540px' }}
                  />
                ) : (
                  <div className="flex h-[540px] items-center justify-center text-slate-400">No Image</div>
                )}
              </div>
              <aside className="space-y-4">
                <div className="rounded-[28px] border border-slate-200 bg-slate-50 p-4 shadow-sm">
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Top Pick</p>
                  <p className="text-xl font-semibold text-slate-950">Fast shipping worldwide</p>
                </div>
                <div className="rounded-[28px] border border-slate-200 bg-slate-50 p-4 shadow-sm">
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Secure Payment</p>
                  <p className="text-xl font-semibold text-slate-950">Stripe and card support</p>
                </div>
              </aside>
            </div>
          </div>

          <div className="space-y-8 rounded-[36px] bg-white p-8 shadow-[0_40px_120px_-80px_rgba(15,23,42,0.35)]">
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.3em] text-primary">Product Details</p>
              <h1 className="text-5xl font-bold text-slate-950">{selectedProduct.name}</h1>
              <p className="text-slate-600 leading-relaxed">{selectedProduct.description}</p>
            </div>

            <div className="grid gap-6 md:grid-cols-[1fr_1fr]">
              <div className="space-y-4 rounded-[28px] border border-slate-200 bg-slate-50 p-6 shadow-sm">
                <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Price</p>
                <div className="flex items-center gap-4">
                  <span className="text-4xl font-bold text-slate-950">${selectedProduct.price.toFixed(2)}</span>
                  {selectedProduct.discountPrice && (
                    <span className="text-xl text-slate-400 line-through">${selectedProduct.discountPrice.toFixed(2)}</span>
                  )}
                </div>
              </div>

              <div className="space-y-4 rounded-[28px] border border-slate-200 bg-slate-50 p-6 shadow-sm">
                <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Availability</p>
                <p className={`text-lg font-semibold ${selectedProduct.stock > 0 ? 'text-emerald-700' : 'text-rose-700'}`}>
                  {selectedProduct.stock > 0 ? `In Stock (${selectedProduct.stock} available)` : 'Out of Stock'}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4 rounded-full border border-slate-200 bg-slate-50 px-4 py-3 shadow-sm">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="rounded-full bg-white px-4 py-2 text-xl text-slate-700 transition hover:bg-slate-100"
                >
                  −
                </button>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-20 text-center border-none bg-transparent text-xl font-semibold text-slate-900 focus:outline-none"
                />
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="rounded-full bg-white px-4 py-2 text-xl text-slate-700 transition hover:bg-slate-100"
                >
                  +
                </button>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  onClick={handleAddToCart}
                  disabled={selectedProduct.stock === 0}
                  className="inline-flex items-center justify-center rounded-full bg-slate-950 px-8 py-4 text-sm font-semibold text-white shadow-xl transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <FiShoppingCart className="mr-2" /> Add to Cart
                </button>
                <button className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-8 py-4 text-sm font-semibold text-slate-950 shadow-sm transition hover:border-slate-300">
                  <FiHeart className="mr-2" /> Wishlist
                </button>
              </div>
            </div>

            <div className="grid gap-4 rounded-[28px] border border-slate-200 bg-slate-50 p-6 text-slate-700 shadow-sm">
              <div className="flex justify-between text-sm text-slate-500">
                <span>SKU</span>
                <span>{selectedProduct.sku}</span>
              </div>
              <div className="flex justify-between text-sm text-slate-500">
                <span>Category</span>
                <span>{selectedProduct.category}</span>
              </div>
              <div className="flex justify-between text-sm text-slate-500">
                <span>Rating</span>
                <span>{selectedProduct.rating}/5</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
