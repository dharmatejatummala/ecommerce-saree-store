import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import ProductCard from '../components/ProductCard';

const StarRating = ({ rating }) => (
  <div className="flex items-center gap-1">
    {[...Array(5)].map((_, i) => (
      <svg key={i} className={`w-4 h-4 ${i < Math.floor(rating) ? 'text-gold-300' : 'text-gray-200 dark:text-maroon-700'}`} fill="currentColor" viewBox="0 0 20 20">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))}
    <span className="text-xs text-gray-500 dark:text-cream-400 font-body ml-1">{rating} ({product?.reviews} reviews)</span>
  </div>
);

// Workaround for using product in StarRating
const RatingDisplay = ({ rating, reviews }) => (
  <div className="flex items-center gap-1">
    {[...Array(5)].map((_, i) => (
      <svg key={i} className={`w-4 h-4 ${i < Math.floor(rating) ? 'text-gold-300' : 'text-gray-200 dark:text-maroon-700'}`} fill="currentColor" viewBox="0 0 20 20">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))}
    <span className="text-xs text-gray-500 dark:text-cream-400 font-body ml-1">{rating} ({reviews} reviews)</span>
  </div>
);

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, isInCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const [selectedImage, setSelectedImage] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 0, y: 0 });
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [activeTab, setActiveTab] = useState('description');
  const [quantity, setQuantity] = useState(1);

  const product = products.find(p => p.id === parseInt(id));
  const related = products.filter(p => p.id !== product?.id && p.category === product?.category).slice(0, 4);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setSelectedImage(0);
  }, [id]);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-28">
        <div className="text-center">
          <p className="font-display text-4xl text-gray-200 mb-4">Product not found</p>
          <Link to="/products" className="btn-primary">Browse Sarees</Link>
        </div>
      </div>
    );
  }

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPos({ x, y });
  };

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) addToCart(product);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 2000);
  };

  const inCart = isInCart(product.id);
  const inWishlist = isInWishlist(product.id);
  const savings = product.originalPrice - product.price;

  return (
    <div className="min-h-screen bg-white dark:bg-maroon-950 pt-28">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 mb-8">
        <div className="flex items-center gap-2 text-[10px] font-body text-gray-400 tracking-wide">
          <Link to="/" className="hover:text-maroon-700 dark:hover:text-gold-300 transition-colors">Home</Link>
          <span>/</span>
          <Link to="/products" className="hover:text-maroon-700 dark:hover:text-gold-300 transition-colors">Collections</Link>
          <span>/</span>
          <Link to={`/products?category=${product.category}`} className="hover:text-maroon-700 dark:hover:text-gold-300 transition-colors">{product.category}</Link>
          <span>/</span>
          <span className="text-maroon-700 dark:text-cream-300">{product.name}</span>
        </div>
      </div>

      {/* Main Product Section */}
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 mb-20">
          {/* Gallery */}
          <div className="flex gap-4">
            {/* Thumbnails */}
            <div className="hidden md:flex flex-col gap-3 w-20 flex-shrink-0">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`aspect-square overflow-hidden border-2 transition-all ${i === selectedImage ? 'border-maroon-700' : 'border-transparent hover:border-cream-300'}`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            {/* Main Image */}
            <div className="flex-1">
              <div
                className="relative overflow-hidden cursor-crosshair aspect-[4/5] bg-cream-100 dark:bg-maroon-900"
                onMouseEnter={() => setZoomed(true)}
                onMouseLeave={() => setZoomed(false)}
                onMouseMove={handleMouseMove}
              >
                <img
                  src={product.images[selectedImage]}
                  alt={product.name}
                  className={`w-full h-full object-cover transition-transform duration-300 ${zoomed ? 'scale-150' : 'scale-100'}`}
                  style={zoomed ? { transformOrigin: `${zoomPos.x}% ${zoomPos.y}%` } : {}}
                />
                {/* Badges */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  {product.isNew && <span className="bg-gold-300 text-maroon-900 text-[9px] font-body font-semibold tracking-widest uppercase px-2.5 py-1">New</span>}
                  {product.isBestseller && <span className="bg-maroon-700 text-cream-100 text-[9px] font-body font-semibold tracking-widest uppercase px-2.5 py-1">Bestseller</span>}
                </div>
                {zoomed && (
                  <div className="absolute bottom-3 right-3 bg-black/40 text-white text-[9px] px-2 py-1 font-body">
                    Zoom active
                  </div>
                )}
              </div>

              {/* Mobile thumbnails */}
              <div className="flex gap-2 mt-3 md:hidden">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`w-16 aspect-square overflow-hidden border-2 transition-all flex-shrink-0 ${i === selectedImage ? 'border-maroon-700' : 'border-transparent'}`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Info */}
          <div className="pt-2">
            {/* Category */}
            <p className="font-body text-[10px] tracking-[0.35em] uppercase text-gold-300 font-medium mb-3">
              {product.category} · {product.fabric}
            </p>

            {/* Name */}
            <h1 className="font-display text-3xl md:text-4xl font-light text-maroon-800 dark:text-cream-100 leading-tight mb-4">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="mb-5">
              <RatingDisplay rating={product.rating} reviews={product.reviews} />
            </div>

            <div className="gold-divider mb-5" />

            {/* Price */}
            <div className="mb-6">
              <div className="flex items-baseline gap-3 mb-1">
                <span className="font-display text-3xl md:text-4xl text-maroon-800 dark:text-cream-100">
                  ₹{product.price.toLocaleString()}
                </span>
                {product.originalPrice > product.price && (
                  <span className="text-lg text-gray-400 line-through font-body">
                    ₹{product.originalPrice.toLocaleString()}
                  </span>
                )}
                {product.discount > 0 && (
                  <span className="bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-body font-medium px-2 py-0.5 border border-green-200 dark:border-green-800">
                    {product.discount}% OFF
                  </span>
                )}
              </div>
              {savings > 0 && (
                <p className="text-xs text-green-600 dark:text-green-400 font-body">
                  You save ₹{savings.toLocaleString()} on this purchase
                </p>
              )}
              <p className="text-[10px] text-gray-400 font-body mt-1">Inclusive of all taxes</p>
            </div>

            {/* Color */}
            <div className="mb-6">
              <p className="font-body text-xs tracking-widest uppercase text-gray-500 dark:text-cream-400 mb-2">
                Color: <span className="text-maroon-700 dark:text-gold-300 font-medium">{product.color}</span>
              </p>
              <div className="flex gap-2">
                <div
                  className="w-8 h-8 rounded-full border-2 border-maroon-700"
                  style={{ backgroundColor: product.colorHex }}
                  title={product.color}
                />
              </div>
            </div>

            {/* Quantity */}
            <div className="mb-6">
              <p className="font-body text-xs tracking-widest uppercase text-gray-500 dark:text-cream-400 mb-2">Quantity</p>
              <div className="flex items-center border border-gray-200 dark:border-maroon-700 w-fit">
                <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="w-10 h-10 flex items-center justify-center text-maroon-700 dark:text-cream-300 hover:bg-cream-100 dark:hover:bg-maroon-800 transition-colors text-lg font-body">
                  −
                </button>
                <span className="w-12 text-center text-sm font-body text-maroon-800 dark:text-cream-100 font-medium">
                  {quantity}
                </span>
                <button onClick={() => setQuantity(q => q + 1)} className="w-10 h-10 flex items-center justify-center text-maroon-700 dark:text-cream-300 hover:bg-cream-100 dark:hover:bg-maroon-800 transition-colors text-lg font-body">
                  +
                </button>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex gap-3 mb-6">
              <button
                onClick={handleAddToCart}
                className={`flex-1 py-4 text-xs font-body tracking-widest uppercase font-medium transition-all duration-300
                  ${addedFeedback
                    ? 'bg-green-600 text-white'
                    : inCart
                      ? 'bg-maroon-800 text-cream-100 hover:bg-maroon-900'
                      : 'bg-maroon-700 text-cream-100 hover:bg-maroon-800'
                  }`}
              >
                {addedFeedback ? '✓ Added to Cart' : inCart ? 'In Cart — Add More' : 'Add to Cart'}
              </button>
              <button
                onClick={() => toggleWishlist(product)}
                className={`w-14 flex items-center justify-center border transition-all duration-300
                  ${inWishlist
                    ? 'bg-maroon-700 border-maroon-700 text-cream-100'
                    : 'border-gray-200 dark:border-maroon-700 text-maroon-700 dark:text-cream-200 hover:border-maroon-700 hover:text-maroon-700'
                  }`}
              >
                <svg className="w-5 h-5" fill={inWishlist ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                </svg>
              </button>
            </div>

            <button
              onClick={() => { handleAddToCart(); navigate('/cart'); }}
              className="w-full btn-outline mb-6"
            >
              Buy Now
            </button>

            {/* Assurances */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              {[
                { icon: '🚚', label: 'Free Delivery', sub: 'On orders ₹2000+' },
                { icon: '↩', label: 'Easy Returns', sub: '15-day policy' },
                { icon: '✓', label: 'Certified Authentic', sub: 'GI Tagged' },
              ].map(a => (
                <div key={a.label} className="text-center p-3 bg-cream-50 dark:bg-maroon-900 border border-cream-200 dark:border-maroon-800">
                  <p className="text-base mb-1">{a.icon}</p>
                  <p className="font-body text-[10px] font-medium text-maroon-700 dark:text-cream-200 tracking-wide">{a.label}</p>
                  <p className="font-body text-[9px] text-gray-400">{a.sub}</p>
                </div>
              ))}
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {product.tags.map(tag => (
                <span key={tag} className="text-[10px] font-body border border-cream-300 dark:border-maroon-700 text-gray-500 dark:text-cream-400 px-2.5 py-1 tracking-wide">
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-20">
          <div className="flex border-b border-gray-100 dark:border-maroon-800 mb-8">
            {[
              { key: 'description', label: 'Description' },
              { key: 'details', label: 'Product Details' },
              { key: 'care', label: 'Care & Wash' },
            ].map(tab => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`px-6 py-3 text-xs font-body tracking-widest uppercase font-medium border-b-2 transition-all mr-4
                  ${activeTab === tab.key
                    ? 'border-maroon-700 text-maroon-700 dark:text-gold-300'
                    : 'border-transparent text-gray-400 hover:text-maroon-700 dark:hover:text-cream-200'
                  }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="max-w-2xl">
            {activeTab === 'description' && (
              <p className="font-body text-gray-600 dark:text-cream-300 leading-relaxed text-sm">
                {product.description}
              </p>
            )}

            {activeTab === 'details' && (
              <div className="space-y-3">
                {Object.entries(product.details).map(([key, value]) => (
                  <div key={key} className="flex items-start gap-6 py-3 border-b border-gray-50 dark:border-maroon-900">
                    <span className="font-body text-xs tracking-wide uppercase text-gray-400 w-36 flex-shrink-0 pt-0.5">
                      {key.replace(/([A-Z])/g, ' $1').replace(/^./, s => s.toUpperCase())}
                    </span>
                    <span className="font-body text-sm text-maroon-800 dark:text-cream-200">{value}</span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'care' && (
              <div className="space-y-4">
                {[
                  { icon: '💧', tip: product.details.washCare, detail: 'Follow the care label instructions for best results.' },
                  { icon: '🌬', tip: 'Air Dry', detail: 'Never tumble dry. Lay flat or hang on a padded hanger.' },
                  { icon: '♨️', tip: 'Iron on Low', detail: 'Iron on the reverse side or with a cloth barrier. Avoid steaming directly.' },
                  { icon: '📦', tip: 'Storage', detail: 'Store folded in a muslin or cotton cloth. Avoid plastic. Refold occasionally to prevent crease marks.' },
                ].map(c => (
                  <div key={c.tip} className="flex gap-4 p-4 bg-cream-50 dark:bg-maroon-900 border border-cream-100 dark:border-maroon-800">
                    <span className="text-xl">{c.icon}</span>
                    <div>
                      <p className="font-body text-sm font-medium text-maroon-800 dark:text-cream-100 mb-0.5">{c.tip}</p>
                      <p className="font-body text-xs text-gray-500 dark:text-cream-400">{c.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div className="mb-20">
            <div className="mb-10">
              <p className="section-subtitle mb-3">You May Also Like</p>
              <h2 className="section-title">Related Sarees</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-7">
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetailPage;
