import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const ProductCard = ({ product, compact = false }) => {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imageIndex, setImageIndex] = useState(0);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const { addToCart, isInCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1800);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  const inWishlist = isInWishlist(product.id);
  const inCart = isInCart(product.id);

  return (
    <div className={`group relative bg-white dark:bg-maroon-950 card-hover ${compact ? '' : ''}`}>
      {/* Image Container */}
      <Link to={`/products/${product.id}`}>
        <div className="relative img-zoom overflow-hidden bg-cream-100 dark:bg-maroon-900">
          <div className={`${compact ? 'aspect-[3/4]' : 'aspect-[3/4]'} w-full`}>
            {!imgLoaded && (
              <div className="skeleton absolute inset-0" />
            )}
            <img
              src={product.images[imageIndex]}
              alt={product.name}
              loading="lazy"
              onLoad={() => setImgLoaded(true)}
              className={`w-full h-full object-cover transition-opacity duration-500 ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
            />
          </div>

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {product.isNew && (
              <span className="bg-gold-300 text-maroon-900 text-[9px] font-body font-semibold tracking-widest uppercase px-2 py-0.5">
                New
              </span>
            )}
            {product.isBestseller && (
              <span className="bg-maroon-700 text-cream-100 text-[9px] font-body font-semibold tracking-widest uppercase px-2 py-0.5">
                Bestseller
              </span>
            )}
            {product.discount > 0 && (
              <span className="bg-white dark:bg-maroon-800 text-maroon-700 dark:text-gold-300 text-[9px] font-body font-semibold tracking-wide uppercase px-2 py-0.5 shadow-sm">
                -{product.discount}%
              </span>
            )}
          </div>

          {/* Wishlist button */}
          <button
            onClick={handleWishlist}
            className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center shadow-sm transition-all duration-300 
              ${inWishlist ? 'bg-maroon-700 text-cream-100' : 'bg-white/90 dark:bg-maroon-900/90 text-maroon-700 dark:text-cream-100'} 
              opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0`}
          >
            <svg className="w-3.5 h-3.5" fill={inWishlist ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
            </svg>
          </button>

          {/* Thumbnail dots */}
          {product.images.length > 1 && (
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              {product.images.map((_, i) => (
                <button
                  key={i}
                  onMouseEnter={() => setImageIndex(i)}
                  onClick={(e) => { e.preventDefault(); setImageIndex(i); }}
                  className={`w-1.5 h-1.5 rounded-full transition-all ${i === imageIndex ? 'bg-gold-300 w-3' : 'bg-white/60'}`}
                />
              ))}
            </div>
          )}

          {/* Add to cart overlay */}
          <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-400 ease-luxury">
            <button
              onClick={handleAddToCart}
              className={`w-full py-3 text-xs font-body tracking-widest uppercase font-medium transition-all duration-300
                ${addedFeedback
                  ? 'bg-green-600 text-white'
                  : inCart
                    ? 'bg-maroon-800 text-cream-100'
                    : 'bg-maroon-700 text-cream-100 hover:bg-maroon-800'
                }`}
            >
              {addedFeedback ? '✓ Added to Cart' : inCart ? 'In Cart — Add More' : 'Add to Cart'}
            </button>
          </div>
        </div>
      </Link>

      {/* Info */}
      <div className={`${compact ? 'pt-3 pb-4 px-1' : 'pt-4 pb-5 px-1'}`}>
        <Link to={`/products/${product.id}`}>
          {/* Category */}
          <p className="text-gold-300 text-[10px] tracking-widest uppercase font-body font-medium mb-1">
            {product.category} · {product.fabric}
          </p>

          {/* Name */}
          <h3 className={`font-display font-light text-maroon-800 dark:text-cream-100 leading-snug mb-2 hover:text-maroon-600 transition-colors ${compact ? 'text-lg' : 'text-xl'}`}>
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1.5 mb-2.5">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className={`w-3 h-3 ${i < Math.floor(product.rating) ? 'text-gold-300' : 'text-gray-200 dark:text-maroon-700'}`} fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-[10px] text-gray-400 font-body">({product.reviews})</span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-2">
            <span className="font-display text-lg font-medium text-maroon-800 dark:text-cream-100">
              ₹{product.price.toLocaleString()}
            </span>
            {product.originalPrice > product.price && (
              <span className="text-xs text-gray-400 line-through font-body">
                ₹{product.originalPrice.toLocaleString()}
              </span>
            )}
          </div>
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;
