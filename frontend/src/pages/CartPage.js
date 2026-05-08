import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getCart, removeFromCart, updateCartItem } from '../redux/slices/cartSlice';
import { Link } from 'react-router-dom';
import { FiTrash2 } from 'react-icons/fi';
import toast from 'react-hot-toast';

const Cart = () => {
  const dispatch = useDispatch();
  const { items } = useSelector((state) => state.cart);
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    if (user) {
      dispatch(getCart());
    }
  }, [dispatch, user]);

  const handleRemove = (productId) => {
    dispatch(removeFromCart(productId)).then(() => {
      toast.success('Item removed from cart');
    });
  };

  const handleQuantityChange = (productId, quantity) => {
    if (quantity > 0) {
      dispatch(updateCartItem({ productId, quantity }));
    }
  };

  const subtotal = items.reduce((sum, item) => sum + (item.product?.price || 0) * item.quantity, 0);
  const shipping = subtotal > 100 ? 0 : 10;
  const tax = subtotal * 0.1;
  const total = subtotal + shipping + tax;

  if (!user) {
    return (
      <div className="min-h-screen bg-slate-50 py-12">
        <div className="max-w-4xl mx-auto px-4 text-center rounded-[36px] bg-white p-12 shadow-[0_40px_120px_-80px_rgba(15,23,42,0.35)]">
          <p className="text-xl font-semibold text-slate-700 mb-6">Please log in to view your cart</p>
          <Link to="/login" className="inline-flex rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
            Login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-10 rounded-[36px] bg-white/90 p-8 shadow-[0_40px_120px_-80px_rgba(15,23,42,0.4)] backdrop-blur-xl">
          <h1 className="text-4xl font-bold text-slate-950">Shopping Cart</h1>
          <p className="mt-2 text-slate-600">Review your items before checkout with a premium ordering experience.</p>
        </div>

        {items.length === 0 ? (
          <div className="rounded-[36px] bg-white p-16 text-center shadow-lg">
            <p className="text-2xl font-semibold text-slate-700 mb-4">Your cart is empty</p>
            <Link to="/shop" className="inline-flex rounded-full bg-slate-950 px-8 py-4 text-sm font-semibold text-white transition hover:bg-slate-800">
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid gap-8 xl:grid-cols-[1.8fr_0.9fr]">
            <div className="space-y-6">
              {items.map((item) => (
                <div key={item.product._id} className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                  <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                    <div className="flex items-center gap-4">
                      <div className="h-28 w-28 overflow-hidden rounded-3xl bg-slate-100">
                        <img
                          src={item.product.images?.[0]?.url}
                          alt={item.product.name}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div>
                        <Link to={`/product/${item.product._id}`} className="text-xl font-semibold text-slate-950 hover:text-primary transition">
                          {item.product.name}
                        </Link>
                        <p className="mt-2 text-sm text-slate-500">{item.product.category}</p>
                      </div>
                    </div>

                    <div className="flex flex-col items-start gap-4 sm:items-end">
                      <span className="text-lg font-semibold text-slate-900">${item.product.price.toFixed(2)}</span>
                      <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-2">
                        <button
                          onClick={() => handleQuantityChange(item.product._id, item.quantity - 1)}
                          className="rounded-full bg-white px-3 py-1 text-slate-700 transition hover:bg-slate-100"
                        >
                          −
                        </button>
                        <span className="w-10 text-center text-sm font-semibold text-slate-900">{item.quantity}</span>
                        <button
                          onClick={() => handleQuantityChange(item.product._id, item.quantity + 1)}
                          className="rounded-full bg-white px-3 py-1 text-slate-700 transition hover:bg-slate-100"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-4 text-slate-600">
                    <span>Total</span>
                    <span className="font-semibold text-slate-900">${(item.product.price * item.quantity).toFixed(2)}</span>
                    <button
                      onClick={() => handleRemove(item.product._id)}
                      className="inline-flex items-center gap-2 rounded-full text-rose-600 transition hover:text-rose-700"
                    >
                      <FiTrash2 /> Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <aside className="rounded-[36px] bg-white p-8 shadow-[0_40px_120px_-80px_rgba(15,23,42,0.35)]">
              <div className="mb-8 rounded-3xl bg-slate-50 p-6 text-slate-700 shadow-sm">
                <h3 className="text-xl font-semibold text-slate-950">Order Summary</h3>
                <p className="mt-2 text-sm text-slate-500">Preview your total before checkout.</p>
              </div>

              <div className="space-y-4 text-slate-700">
                <div className="flex justify-between text-sm">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Shipping</span>
                  <span>${shipping.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Tax</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="border-t border-slate-200 pt-4 text-xl font-semibold text-slate-950 flex justify-between">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>

              <Link
                to="/checkout"
                className="mt-8 block rounded-full bg-slate-950 px-6 py-4 text-center text-sm font-semibold text-white shadow-xl transition hover:bg-slate-800"
              >
                Proceed to Checkout
              </Link>

              <Link
                to="/shop"
                className="mt-4 block rounded-full border border-slate-200 bg-white px-6 py-4 text-center text-sm font-semibold text-slate-950 transition hover:border-slate-300"
              >
                Continue Shopping
              </Link>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
