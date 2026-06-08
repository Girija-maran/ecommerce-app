import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../../api/axiosConfig';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    totalUsers: 0,
    totalRevenue: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [productsRes, ordersRes, usersRes] = await Promise.all([
        API.get('/products'),
        API.get('/orders'),
        API.get('/users'),
      ]);

      const totalRevenue = ordersRes.data.reduce(
        (sum, order) => sum + order.totalAmount, 0
      );

      setStats({
        totalProducts: productsRes.data.length,
        totalOrders: ordersRes.data.length,
        totalUsers: usersRes.data.length,
        totalRevenue,
      });
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl text-gray-500">Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 px-6 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Admin Dashboard</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <div className="bg-white rounded-lg shadow p-6 text-center">
          <div className="text-4xl mb-2">📦</div>
          <p className="text-gray-500 mb-1">Total Products</p>
          <p className="text-3xl font-bold text-yellow-500">{stats.totalProducts}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6 text-center">
          <div className="text-4xl mb-2">🛒</div>
          <p className="text-gray-500 mb-1">Total Orders</p>
          <p className="text-3xl font-bold text-blue-500">{stats.totalOrders}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6 text-center">
          <div className="text-4xl mb-2">👥</div>
          <p className="text-gray-500 mb-1">Total Users</p>
          <p className="text-3xl font-bold text-purple-500">{stats.totalUsers}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6 text-center">
          <div className="text-4xl mb-2">💰</div>
          <p className="text-gray-500 mb-1">Total Revenue</p>
          <p className="text-3xl font-bold text-green-500">₹{stats.totalRevenue.toFixed(2)}</p>
        </div>
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <Link
          to="/admin/products"
          className="bg-white rounded-lg shadow p-6 hover:shadow-md transition"
        >
          <h2 className="text-xl font-bold text-gray-800 mb-2">📦 Manage Products</h2>
          <p className="text-gray-500">Add, edit or delete products</p>
        </Link>
        <Link
          to="/admin/orders"
          className="bg-white rounded-lg shadow p-6 hover:shadow-md transition"
        >
          <h2 className="text-xl font-bold text-gray-800 mb-2">🛒 Manage Orders</h2>
          <p className="text-gray-500">View and update order status</p>
        </Link>
      </div>
    </div>
  );
};

export default Dashboard;