import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-gray-900 text-white px-6 py-4 flex justify-between items-center">
      {/* Logo */}
      <Link to="/" className="text-2xl font-bold text-yellow-400">
        ShopEasy
      </Link>

      {/* Nav Links */}
      <div className="flex items-center gap-6">
        <Link to="/products" className="hover:text-yellow-400">
          Products
        </Link>

        {user && (
          <Link to="/orders" className="hover:text-yellow-400">
            My Orders
          </Link>
        )}

        {user && user.role === 'admin' && (
          <Link to="/admin" className="hover:text-yellow-400">
            Admin
          </Link>
        )}

        {/* Cart */}
        {user && (
          <Link to="/cart" className="relative hover:text-yellow-400">
            🛒
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-yellow-400 text-black text-xs rounded-full px-1">
                {cartCount}
              </span>
            )}
          </Link>
        )}

        {/* Auth Buttons */}
        {!user ? (
          <>
            <Link
              to="/login"
              className="bg-yellow-400 text-black px-4 py-2 rounded hover:bg-yellow-300"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="border border-yellow-400 text-yellow-400 px-4 py-2 rounded hover:bg-yellow-400 hover:text-black"
            >
              Register
            </Link>
          </>
        ) : (
          <div className="flex items-center gap-4">
            <span className="text-yellow-400">Hi, {user.name}</span>
            <button
              onClick={handleLogout}
              className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;