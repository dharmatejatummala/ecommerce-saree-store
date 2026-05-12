import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import CartItem from '../components/CartItem';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

const CartPage = () => {
  const { cart, totalItems, totalPrice, clearCart } = useCart();

  const shipping = totalPrice >= 2000 ? 0 : 199;
  const discount = Math.floor(totalPrice * 0.02);
  const finalTotal = totalPrice + shipping - discount;

  const cartIds = cart.map(i => i.id);
  const recommended = products.filter(p => !cartIds.includes(p.id) && p.isTrending).slice(0, 4);

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-white dark:bg-maroon-950 pt-28 flex items-center justify-center px-6">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 mx-auto mb-6 text-gray-200 dark:text-maroon-800">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-full h-full">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007z" />
            </svg>
          </div>
          <h2 className="font-display text-3xl font-light text-maroon-800 dark:text-cream-100 mb-3">Your cart is empty</h2>
          <p className="font-body text-sm text-gray-400 mb-8">Discover our exquisite collection of handcrafted sarees</p>
          <Link to="/products" className="btn-primary">Explore Collection</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-maroon-950 pt-28">
      <div className="bg-cream-50 dark:bg-maroon-900 border-b border-cream-200 dark:border-maroon-800 py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <p className="font-body text-[10px] text-gray-400 tracking-widest uppercase mb-2">Home / Cart</p>
          <h1 className="font-display text-3xl md:text-5xl font-light text-maroon-800 dark:text-cream-100">
            Your Cart
            <span className="text-xl text-gray-400 dark:text-maroon-600 font-body font-light ml-3">
              ({totalItems} {totalItems === 1 ? 'item' : 'items'})
            </span>
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-10 py-10">
        <div className="grid md:grid-cols-3 gap-10">
          <div className="md:col-span-2">
            <div className="hidden md:grid grid-cols-3 mb-2">
              <span className="col-span-2 text-[10px] font-body tracking-widest uppercase text-gray-400">Product</span>
              <span className="text-right text-[10px] font-body tracking-widest uppercase text-gray-400">Total</span>
            </div>
            <div className="gold-divider mb-2" />
            {cart.map(item => <CartItem key={item.id} item={item} />)}
            <div className="flex items-center justify-between mt-6 pt-4 flex-wrap gap-3">
              <Link to="/products" className="flex items-center gap-2 text-xs font-body text-maroon-700 dark:text-gold-300 tracking-widest uppercase hover:gap-4 transition-all">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Continue Shopping
              </Link>
              <button onClick={clearCart} className="text-xs font-body text-gray-400 hover:text-maroon-700 dark:hover:text-gold-300 tracking-widest uppercase transition-colors">
                Clear Cart
              </button>
            </div>
          </div>

          <div className="md:col-span-1">
            <div className="bg-cream-50 dark:bg-maroon-900 border border-cream-200 dark:border-maroon-800 p-6 sticky top-28">
              <h2 className="font-display text-2xl font-light text-maroon-800 dark:text-cream-100 mb-6">Order Summary</h2>
              <div className="space-y-3 mb-5">
                <div className="flex justify-between">
                  <span className="font-body text-sm text-gray-500 dark:text-cream-400">Subtotal ({totalItems} items)</span>
                  <span className="font-body text-sm text-maroon-800 dark:text-cream-100">₹{totalPrice.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-body text-sm text-gray-500 dark:text-cream-400">Shipping</span>
                  <span className={`font-body text-sm ${shipping === 0 ? 'text-green-600 dark:text-green-400' : 'text-maroon-800 dark:text-cream-100'}`}>
                    {shipping === 0 ? 'FREE' : `₹${shipping}`}
                  </span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between">
                    <span className="font-body text-sm text-gray-500 dark:text-cream-400">Loyalty Discount</span>
                    <span className="font-body text-sm text-green-600 dark:text-green-400">−₹{discount.toLocaleString()}</span>
                  </div>
                )}
              </div>

              {shipping === 0 ? (
                <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 px-3 py-2 mb-5">
                  <p className="text-[10px] text-green-700 dark:text-green-400 font-body">✓ You qualify for free shipping!</p>
                </div>
              ) : (
                <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 px-3 py-2 mb-5">
                  <p className="text-[10px] text-amber-700 dark:text-amber-400 font-body">Add ₹{(2000 - totalPrice).toLocaleString()} more for free shipping</p>
                </div>
              )}

              <div className="gold-divider mb-5" />
              <div className="flex justify-between mb-6">
                <span className="font-display text-lg text-maroon-800 dark:text-cream-100">Total</span>
                <div className="text-right">
                  <p className="font-display text-2xl text-maroon-800 dark:text-cream-100">₹{finalTotal.toLocaleString()}</p>
                  <p className="text-[10px] text-gray-400 font-body">Incl. all taxes</p>
                </div>
              </div>

              <div className="flex mb-5">
                <input type="text" placeholder="Coupon code"
                  className="flex-1 border border-gray-200 dark:border-maroon-700 bg-white dark:bg-maroon-800 px-3 py-2.5 text-xs font-body text-maroon-800 dark:text-cream-200 placeholder:text-gray-400 focus:outline-none focus:border-maroon-700 transition-colors" />
                <button className="bg-maroon-700 text-cream-100 px-4 py-2.5 text-[10px] font-body tracking-widest uppercase font-medium hover:bg-maroon-800 transition-colors flex-shrink-0">Apply</button>
              </div>

              <button onClick={() => alert('Checkout coming soon! This is a frontend demo.')} className="btn-primary w-full text-center mb-3">
                Proceed to Checkout
              </button>

              <div className="text-center">
                <p className="text-[10px] text-gray-400 font-body mb-2">Secure checkout with</p>
                <div className="flex items-center justify-center gap-3">
                  {['Visa', 'MC', 'UPI', 'GPay', 'COD'].map(p => (
                    <span key={p} className="text-[9px] border border-gray-200 dark:border-maroon-700 text-gray-400 px-1.5 py-0.5 font-body">{p}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {recommended.length > 0 && (
          <div className="mt-20">
            <div className="mb-8">
              <p className="section-subtitle mb-2">Don't Miss Out</p>
              <h2 className="font-display text-3xl font-light text-maroon-800 dark:text-cream-100">You Might Also Like</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
              {recommended.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartPage;
