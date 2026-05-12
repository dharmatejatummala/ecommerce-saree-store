import { Link } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';

const WishlistPage = () => {
  const { wishlist, removeFromWishlist } = useWishlist();
  const { addToCart, isInCart } = useCart();

  const handleMoveAllToCart = () => {
    wishlist.forEach(item => {
      if (!isInCart(item.id)) addToCart(item);
    });
  };

  if (wishlist.length === 0) {
    return (
      <div className="min-h-screen bg-white dark:bg-maroon-950 pt-28 flex items-center justify-center px-6">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 mx-auto mb-6 text-gray-200 dark:text-maroon-800">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-full h-full">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
            </svg>
          </div>
          <h2 className="font-display text-3xl font-light text-maroon-800 dark:text-cream-100 mb-3">
            Your wishlist is empty
          </h2>
          <p className="font-body text-sm text-gray-400 mb-8">
            Save your favourite sarees and come back to them anytime
          </p>
          <Link to="/products" className="btn-primary">
            Discover Sarees
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-maroon-950 pt-28">
      {/* Header */}
      <div className="bg-cream-50 dark:bg-maroon-900 border-b border-cream-200 dark:border-maroon-800 py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-end justify-between flex-wrap gap-4">
          <div>
            <p className="font-body text-[10px] text-gray-400 tracking-widest uppercase mb-2">Home / Wishlist</p>
            <h1 className="font-display text-3xl md:text-5xl font-light text-maroon-800 dark:text-cream-100">
              My Wishlist
              <span className="text-xl text-gray-400 dark:text-maroon-600 font-body font-light ml-3">
                ({wishlist.length} {wishlist.length === 1 ? 'item' : 'items'})
              </span>
            </h1>
          </div>
          {wishlist.length > 1 && (
            <button
              onClick={handleMoveAllToCart}
              className="btn-outline text-xs"
            >
              Move All to Cart
            </button>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-10 py-12">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-7">
          {wishlist.map(product => (
            <div key={product.id} className="relative">
              <ProductCard product={product} />
              {/* Remove from wishlist overlay */}
              <button
                onClick={() => removeFromWishlist(product.id)}
                className="absolute top-3 left-3 z-10 bg-white/90 dark:bg-maroon-900/90 text-gray-400 hover:text-maroon-700 dark:hover:text-gold-300 w-7 h-7 rounded-full flex items-center justify-center text-xs shadow-sm transition-colors"
                title="Remove from wishlist"
              >
                ✕
              </button>
            </div>
          ))}
        </div>

        {/* Continue Shopping */}
        <div className="text-center mt-14">
          <p className="font-body text-sm text-gray-400 mb-5">Looking for more?</p>
          <Link to="/products" className="btn-primary">
            Continue Browsing
          </Link>
        </div>
      </div>
    </div>
  );
};

export default WishlistPage;
