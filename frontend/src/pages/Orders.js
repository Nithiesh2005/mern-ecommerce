import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getUserOrders } from '../redux/slices/orderSlice';
import { Link } from 'react-router-dom';

const Orders = () => {
  const dispatch = useDispatch();
  const { items, loading } = useSelector((state) => state.orders);
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    if (user) {
      dispatch(getUserOrders());
    }
  }, [dispatch, user]);

  if (!user) {
    return (
      <div className="min-h-screen bg-light py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-xl mb-4">Please log in to view your orders</p>
          <Link to="/login" className="bg-primary text-white px-6 py-3 rounded-md">
            Login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-light py-8">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold mb-8">My Orders</h1>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        ) : items.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-xl text-gray-500 mb-4">You haven't made any orders yet</p>
            <Link to="/shop" className="bg-primary text-white px-6 py-3 rounded-md">
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {items.map((order) => (
              <Link
                key={order._id}
                to={`/order/${order._id}`}
                className="block bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition"
              >
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div>
                    <p className="text-gray-600 text-sm">Order Number</p>
                    <p className="font-bold">{order._id.slice(-8)}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm">Date</p>
                    <p className="font-bold">{new Date(order.createdAt).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm">Status</p>
                    <p className={`font-bold ${order.status === 'delivered' ? 'text-secondary' : 'text-warning'}`}>
                      {order.status}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm">Total</p>
                    <p className="font-bold text-primary">${order.totalAmount.toFixed(2)}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;
