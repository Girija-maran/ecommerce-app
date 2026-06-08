import { useState, useEffect } from 'react';
import API from '../api/axiosConfig';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const { data } = await API.get('/orders/my');
      setOrders(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':   return 'bg-yellow-100 text-yellow-700';
      case 'paid':      return 'bg-blue-100 text-blue-700';
      case 'shipped':   return 'bg-purple-100 text-purple-700';
      case 'delivered': return 'bg-green-100 text-green-700';
      default:          return 'bg-gray-100 text-gray-700';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl text-gray-500">Loading orders...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 px-6 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">My Orders</h1>

      {orders.length === 0 ? (
        <div className="text-center text-gray-500 text-xl mt-20">
          No orders found!
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div key={order.id} className="bg-white rounded-lg shadow p-6">

              {/* Order Header */}
              <div className="flex justify-between items-center mb-4">
                <div>
                  <h2 className="text-lg font-bold text-gray-800">
                    Order #{order.id}
                  </h2>
                  <p className="text-gray-500 text-sm">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(order.status)}`}>
                  {order.status.toUpperCase()}
                </span>
              </div>

              {/* Order Items */}
              <div className="space-y-2 mb-4">
                {order.OrderItems?.map((item) => (
                  <div key={item.id} className="flex justify-between text-gray-600">
                    <span>Product #{item.productId} x {item.quantity}</span>
                    <span>₹{(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <hr className="my-4" />

              {/* Order Footer */}
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-gray-500 text-sm">
                    Shipping: {order.shippingAddress}
                  </p>
                  <p className="text-gray-500 text-sm">
                    Payment: {order.paymentMethod}
                  </p>
                </div>
                <p className="text-xl font-bold text-yellow-500">
                  ₹{order.totalAmount.toFixed(2)}
                </p>
              </div>

            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;