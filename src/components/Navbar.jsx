import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useTheme } from '../context/ThemeContext';
import { products } from '../data/products';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const { totalItems } = useCart();
  const { totalWishlist } = useWishlist();
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const searchRef = useRef(null);

  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
    setSearchQuery('');
  }, [location.pathname]);

  useEffect(() => {
    if (searchQuery.length > 1) {
      const results = products
        .filter(p =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.tags.some(t => t.includes(searchQuery.toLowerCase()))
        )
        .slice(0, 5);
      setSearchResults(results);
    } else {
      setSearchResults([]);
    }
  }, [searchQuery]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  const navBg = scrolled || !isHome || isDark
    ? 'bg-white dark:bg-maroon-900 shadow-sm'
    : 'bg-transparent';

  const textColor = scrolled || !isHome || isDark
    ? 'text-maroon-800 dark:text-cream-100'
    : 'text-white';

  const navLinks = [
    { label: 'Collections', href: '/products' },
    { label: 'Silk', href: '/products?category=Silk' },
    { label: 'Bridal', href: '/products?category=Bridal' },
    { label: 'Designer', href: '/products?category=Designer' },
  ];

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-maroon-700 text-cream-100 text-center py-2 text-xs font-body tracking-widest">
        <div className="marquee-inner inline-flex gap-20 whitespace-nowrap">
          {['Free shipping on orders above ₹2000', '✦', 'Authentic handloom certified', '✦', 'Easy 15-day returns', '✦', 'COD available', '✦',
            'Free shipping on orders above ₹2000', '✦', 'Authentic handloom certified', '✦', 'Easy 15-day returns', '✦', 'COD available', '✦'].map((t, i) => (
            <span key={i}>{t}</span>
          ))}
        </div>
      </div>

      <nav className={`fixed top-8 left-0 right-0 z-50 transition-all duration-500 ${navBg}`} style={{ top: '32px' }}>
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link to="/" className="flex flex-col leading-none">
              <span className={`font-display text-2xl md:text-3xl font-light tracking-widest uppercase ${textColor}`}>
                Ramadevi
              </span>
              <span className={`text-[9px] tracking-[0.4em] uppercase font-body ${scrolled || !isHome || isDark ? 'text-gold-300' : 'text-gold-300'}`}>
                Premium Silks
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map(link => (
                <Link
                  key={link.label}
                  to={link.href}
                  className={`nav-link text-xs ${textColor} hover:text-gold-300 transition-colors duration-300`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-4 md:gap-5">
              {/* Search */}
              <button onClick={() => setSearchOpen(!searchOpen)} className={`${textColor} hover:text-gold-300 transition-colors`}>
                <svg className="w-4.5 h-4.5 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                </svg>
              </button>

              {/* Dark Mode */}
              <button onClick={toggleTheme} className={`${textColor} hover:text-gold-300 transition-colors`}>
                {isDark ? (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
                  </svg>
                )}
              </button>

              {/* Wishlist */}
              <Link to="/wishlist" className={`relative ${textColor} hover:text-gold-300 transition-colors`}>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                </svg>
                {totalWishlist > 0 && (
                  <span className="absolute -top-2 -right-2 bg-gold-300 text-maroon-900 text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                    {totalWishlist}
                  </span>
                )}
              </Link>

              {/* Cart */}
              <Link to="/cart" className={`relative ${textColor} hover:text-gold-300 transition-colors`}>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                </svg>
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-maroon-700 text-cream-100 text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                    {totalItems}
                  </span>
                )}
              </Link>

              {/* Mobile Menu */}
              <button className={`md:hidden ${textColor}`} onClick={() => setMenuOpen(!menuOpen)}>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {menuOpen
                    ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                    : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                  }
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Search Dropdown */}
        {searchOpen && (
          <div className="absolute top-full left-0 right-0 bg-white dark:bg-maroon-900 shadow-lg border-t border-cream-200 dark:border-maroon-800 animate-fade-in">
            <div className="max-w-2xl mx-auto px-6 py-4">
              <form onSubmit={handleSearch} className="relative">
                <input
                  ref={searchRef}
                  autoFocus
                  type="text"
                  placeholder="Search sarees by name, fabric, occasion..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="w-full border-b border-maroon-700 bg-transparent py-2 pr-10 text-maroon-900 dark:text-cream-100 font-body text-sm focus:outline-none placeholder:text-gray-400"
                />
                <button type="submit" className="absolute right-0 top-2 text-maroon-700">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                  </svg>
                </button>
              </form>
              {searchResults.length > 0 && (
                <div className="mt-3 space-y-1">
                  {searchResults.map(p => (
                    <Link
                      key={p.id}
                      to={`/products/${p.id}`}
                      onClick={() => { setSearchOpen(false); setSearchQuery(''); }}
                      className="flex items-center gap-3 p-2 hover:bg-cream-100 dark:hover:bg-maroon-800 rounded transition-colors"
                    >
                      <img src={p.images[0]} alt={p.name} className="w-10 h-10 object-cover rounded" />
                      <div>
                        <p className="text-sm font-body text-maroon-800 dark:text-cream-100">{p.name}</p>
                        <p className="text-xs text-gold-300">₹{p.price.toLocaleString()}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden bg-white dark:bg-maroon-900 border-t border-cream-200 dark:border-maroon-800 animate-fade-in">
            <div className="px-6 py-6 space-y-4">
              {navLinks.map(link => (
                <Link
                  key={link.label}
                  to={link.href}
                  className="block font-body text-sm text-maroon-800 dark:text-cream-100 tracking-widest uppercase py-1"
                >
                  {link.label}
                </Link>
              ))}
              <div className="gold-divider my-4" />
              <Link to="/wishlist" className="block font-body text-sm text-maroon-800 dark:text-cream-100 tracking-widest uppercase py-1">Wishlist ({totalWishlist})</Link>
              <Link to="/cart" className="block font-body text-sm text-maroon-800 dark:text-cream-100 tracking-widest uppercase py-1">Cart ({totalItems})</Link>
            </div>
          </div>
        )}
      </nav>

      {/* Spacer for announcement bar */}
      <div className="h-8" />
    </>
  );
};

export default Navbar;
