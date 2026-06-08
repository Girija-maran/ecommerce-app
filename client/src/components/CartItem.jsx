import { useCart } from '../context/CartContext';

const CartItem = ({ item }) => {
  const { removeFromCart, updateQuantity } = useCart();
  return (
    <div className="bg-white rounded-lg shadow p-4 flex gap-4 items-center">
      <img src={item.imageUrl || 'https://via.placeholder.com/100'}
        alt={item.name} className="w-24 h-24 object-cover rounded" />
      <div className="flex-1">
        <h3 className="text-lg font-semibold">{item.name}</h3>
        <p className="text-yellow-500 font-bold">₹{item.price}</p>
      </div>
      <div className="flex items-center border rounded">
        <button onClick={() => updateQuantity(item.id, item.quantity - 1)}
          className="px-3 py-1 text-xl hover:bg-gray-100">-</button>
        <span className="px-4 py-1">{item.quantity}</span>
        <button onClick={() => updateQuantity(item.id, item.quantity + 1)}
          className="px-3 py-1 text-xl hover:bg-gray-100">+</button>
      </div>
      <p className="font-semibold w-20 text-right">
        ₹{(item.price * item.quantity).toFixed(2)}
      </p>
      <button onClick={() => removeFromCart(item.id)}
        className="text-red-500 hover:text-red-700 text-xl">🗑️</button>
    </div>
  );
};

export default CartItem;