import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  return (
    <div className="bg-white rounded-lg shadow hover:shadow-md transition">
      <img
        src={product.imageUrl || 'https://via.placeholder.com/300'}
        alt={product.name}
        className="w-full h-48 object-cover rounded-t-lg"
      />
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-1">{product.name}</h3>
        <p className="text-gray-500 text-sm mb-2">{product.category}</p>
        <p className="text-yellow-500 font-bold text-xl mb-4">₹{product.price}</p>
        <div className="flex gap-2">
          <Link to={`/products/${product.id}`}
            className="flex-1 text-center border border-yellow-400 text-yellow-500 py-2 rounded hover:bg-yellow-50">
            View
          </Link>
          <button onClick={() => addToCart(product)}
            className="flex-1 bg-yellow-400 text-black py-2 rounded hover:bg-yellow-300">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;