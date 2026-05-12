import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div className="flex gap-5 py-6 border-b border-gray-100 dark:border-maroon-800 group animate-fade-in">
      {/* Image */}
      <Link to={`/products/${item.id}`} className="flex-shrink-0">
        <div className="img-zoom w-24 h-32 overflow-hidden bg-cream-100 dark:bg-maroon-900">
          <img
            src={item.images[0]}
            alt={item.name}
            className="w-full h-full object-cover"
          />
        </div>
      </Link>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-start gap-3">
          <div>
            <p className="text-gold-300 text-[10px] tracking-widest uppercase font-body font-medium mb-0.5">
              {item.category} · {item.fabric}
            </p>
            <Link to={`/products/${item.id}`}>
              <h3 className="font-display text-lg font-light text-maroon-800 dark:text-cream-100 leading-tight hover:text-maroon-600 transition-colors">
                {item.name}
              </h3>
            </Link>
          </div>
          <button
            onClick={() => removeFromCart(item.id)}
            className="text-gray-300 dark:text-maroon-700 hover:text-maroon-700 dark:hover:text-gold-300 transition-colors flex-shrink-0 mt-1"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex items-end justify-between mt-4">
          {/* Quantity */}
          <div className="flex items-center border border-gray-200 dark:border-maroon-700">
            <button
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              className="w-8 h-8 flex items-center justify-center text-maroon-700 dark:text-cream-300 hover:bg-cream-100 dark:hover:bg-maroon-800 transition-colors font-body text-lg"
            >
              −
            </button>
            <span className="w-10 text-center text-sm font-body text-maroon-800 dark:text-cream-100 font-medium">
              {item.quantity}
            </span>
            <button
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
              className="w-8 h-8 flex items-center justify-center text-maroon-700 dark:text-cream-300 hover:bg-cream-100 dark:hover:bg-maroon-800 transition-colors font-body text-lg"
            >
              +
            </button>
          </div>

          {/* Price */}
          <div className="text-right">
            <p className="font-display text-xl font-medium text-maroon-800 dark:text-cream-100">
              ₹{(item.price * item.quantity).toLocaleString()}
            </p>
            {item.quantity > 1 && (
              <p className="text-xs text-gray-400 font-body">
                ₹{item.price.toLocaleString()} each
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
