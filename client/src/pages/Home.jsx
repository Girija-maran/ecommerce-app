import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-100">

      {/* Hero Section */}
      <div className="bg-gray-900 text-white py-20 px-6 text-center">
        <h1 className="text-5xl font-bold text-yellow-400 mb-4">
          Welcome to ShopEasy
        </h1>
        <p className="text-xl text-gray-300 mb-8">
          Find the best products at the best prices
        </p>
        <Link
          to="/products"
          className="bg-yellow-400 text-black px-8 py-3 rounded-lg text-lg font-semibold hover:bg-yellow-300"
        >
          Shop Now
        </Link>
      </div>

      {/* Features Section */}
      <div className="py-16 px-6">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
          Why Choose Us?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="bg-white p-6 rounded-lg shadow text-center">
            <div className="text-4xl mb-4">🚚</div>
            <h3 className="text-xl font-bold mb-2">Free Delivery</h3>
            <p className="text-gray-600">Free delivery on all orders above ₹500</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow text-center">
            <div className="text-4xl mb-4">🔒</div>
            <h3 className="text-xl font-bold mb-2">Secure Payment</h3>
            <p className="text-gray-600">100% secure and encrypted payments</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow text-center">
            <div className="text-4xl mb-4">↩️</div>
            <h3 className="text-xl font-bold mb-2">Easy Returns</h3>
            <p className="text-gray-600">30 day easy return policy</p>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-yellow-400 py-16 px-6 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Start Shopping Today!
        </h2>
        <p className="text-gray-800 mb-8 text-lg">
          Thousands of products waiting for you
        </p>
        <Link
          to="/register"
          className="bg-gray-900 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-gray-800"
        >
          Create Account
        </Link>
      </div>

    </div>
  );
};

export default Home;