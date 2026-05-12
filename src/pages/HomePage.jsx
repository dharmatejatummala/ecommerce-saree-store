import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { products, categories } from '../data/products';
import ProductCard from '../components/ProductCard';
import { SkeletonGrid } from '../components/SkeletonCard';

const HeroSlide = ({ image, tagline, heading, sub, cta, ctaHref }) => (
  <div
    className="relative min-h-screen flex items-center justify-center overflow-hidden"
    style={{
      backgroundImage: `url(${image})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
    }}
  >
    {/* Overlay */}
    <div className="absolute inset-0 bg-gradient-to-r from-maroon-900/85 via-maroon-900/50 to-transparent" />
    <div className="absolute inset-0 bg-gradient-to-t from-maroon-900/60 via-transparent to-transparent" />

    {/* Content */}
    <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 w-full pt-24">
      <div className="max-w-xl animate-slide-up">
        <p className="font-body text-gold-300 text-xs tracking-[0.4em] uppercase mb-5">{tagline}</p>
        <h1 className="font-display text-5xl md:text-7xl font-light text-cream-100 leading-none mb-6">
          {heading}
        </h1>
        <p className="font-body text-cream-300 text-base md:text-lg leading-relaxed mb-10 max-w-sm">
          {sub}
        </p>
        <div className="flex items-center gap-4 flex-wrap">
          <Link to={ctaHref} className="btn-primary shadow-gold">
            {cta}
          </Link>
          <Link to="/products?category=Bridal" className="btn-outline border-cream-300 text-cream-200 hover:bg-cream-100 hover:text-maroon-900">
            Bridal Collection
          </Link>
        </div>
      </div>
    </div>

    {/* Scroll indicator */}
    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60">
      <div className="w-px h-12 bg-gold-300 animate-pulse" />
      <p className="font-body text-[9px] text-cream-300 tracking-widest uppercase">Scroll</p>
    </div>
  </div>
);

const CategoryCard = ({ cat }) => (
  <Link to={`/products?category=${cat.slug}`} className="group relative overflow-hidden block">
    <div className="aspect-[4/5] overflow-hidden bg-cream-100 dark:bg-maroon-900">
      <img
        src={cat.image}
        alt={cat.name}
        loading="lazy"
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-maroon-900/80 via-transparent to-transparent" />
    </div>
    <div className="absolute bottom-0 left-0 right-0 p-5">
      <p className="font-body text-[10px] text-gold-300 tracking-widest uppercase mb-1">{cat.description}</p>
      <h3 className="font-display text-2xl font-light text-cream-100 group-hover:text-gold-300 transition-colors duration-300">
        {cat.name}
      </h3>
      <p className="font-body text-xs text-cream-400 mt-1">{cat.count} pieces</p>
      <div className="mt-3 flex items-center gap-2 text-cream-300 text-xs font-body opacity-0 group-hover:opacity-100 transition-opacity">
        <span>Explore</span>
        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </div>
    </div>
  </Link>
);

const TestimonialCard = ({ name, text, location, rating }) => (
  <div className="bg-cream-50 dark:bg-maroon-900 p-8 border border-cream-200 dark:border-maroon-800">
    <div className="flex mb-4">
      {[...Array(rating)].map((_, i) => (
        <svg key={i} className="w-3.5 h-3.5 text-gold-300" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
    <p className="font-body text-sm text-gray-600 dark:text-cream-300 leading-relaxed mb-4 italic">"{text}"</p>
    <div>
      <p className="font-body font-medium text-sm text-maroon-800 dark:text-cream-100">{name}</p>
      <p className="font-body text-[10px] text-gray-400 tracking-wide">{location}</p>
    </div>
  </div>
);

const HomePage = () => {
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(t);
  }, []);

  const trending = products.filter(p => p.isTrending).slice(0, 4);
  const newArrivals = products.filter(p => p.isNew).slice(0, 4);

  return (
    <div className="min-h-screen bg-white dark:bg-maroon-950">
      {/* Hero */}
      <HeroSlide
        image="https://miriyam.store/cdn/shop/files/Miriyam_Website_Banner.zip_-_1_1000x.png?v=1751348630"
        tagline="New Season Collection 2026"
        heading={"Draped in\nLegacy"}
        sub="Discover handcrafted sarees that carry the soul of India's finest weaving traditions."
        cta="Explore Collection"
        ctaHref="/products"
      />

      {/* Trust Bar */}
      <div className="bg-maroon-700 py-5">
        <div className="max-w-6xl mx-auto px-6 md:px-10 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { icon: '✦', title: 'Handloom Certified', sub: 'Authentic GI Tagged' },
            { icon: '◈', title: 'Free Shipping', sub: 'Orders above ₹2000' },
            { icon: '◉', title: '15-Day Returns', sub: 'Hassle-free returns' },
            { icon: '◇', title: 'COD Available', sub: 'Cash on Delivery' },
          ].map(item => (
            <div key={item.title} className="flex flex-col items-center">
              <span className="text-gold-300 text-xl mb-1.5">{item.icon}</span>
              <p className="font-body text-cream-100 text-xs font-medium tracking-wide">{item.title}</p>
              <p className="font-body text-cream-400 text-[10px]">{item.sub}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Categories */}
      <section className="py-20 md:py-28 px-6 md:px-10 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="section-subtitle mb-3">Curated for you</p>
          <h2 className="section-title">Shop by Category</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {categories.map(cat => <CategoryCard key={cat.id} cat={cat} />)}
        </div>
      </section>

      {/* Gold divider */}
      <div className="gold-divider mx-10 md:mx-20" />

      {/* Trending */}
      <section className="py-20 md:py-28 px-6 md:px-10 max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="section-subtitle mb-3">Most Loved</p>
            <h2 className="section-title">Trending Now</h2>
          </div>
          <Link to="/products?trending=true" className="hidden md:flex items-center gap-2 text-xs font-body text-maroon-700 dark:text-gold-300 tracking-widest uppercase hover:gap-4 transition-all">
            View All <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
          </Link>
        </div>
        {loading ? (
          <SkeletonGrid count={4} />
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-7">
            {trending.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
        <div className="text-center mt-10 md:hidden">
          <Link to="/products?trending=true" className="btn-outline">View All Trending</Link>
        </div>
      </section>

      {/* Offer Banner */}
      <section
        className="relative py-20 md:py-28 overflow-hidden"
        style={{
          backgroundImage: "url(https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=1600&q=80)",
          backgroundSize: 'cover',
          backgroundPosition: 'center 30%',
          backgroundAttachment: 'fixed',
        }}
      >
        <div className="absolute inset-0 bg-maroon-900/75" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <p className="font-body text-gold-300 text-xs tracking-[0.4em] uppercase mb-3">Limited Time Offer</p>
            <h2 className="font-display text-4xl md:text-6xl font-light text-cream-100 leading-tight">
              Up to <span className="text-gold-300">30% Off</span><br />
              Bridal Collection
            </h2>
            <p className="font-body text-cream-300 text-sm mt-4">
              Handpicked for the most special day of your life
            </p>
          </div>
          <div className="flex flex-col items-center gap-4">
            {/* Countdown-style */}
            <div className="flex gap-4 text-center">
              {[['12', 'DAYS'], ['08', 'HRS'], ['45', 'MIN']].map(([n, l]) => (
                <div key={l} className="bg-maroon-800/80 border border-maroon-600 px-5 py-3">
                  <p className="font-display text-3xl text-gold-300">{n}</p>
                  <p className="font-body text-[9px] text-cream-400 tracking-widest">{l}</p>
                </div>
              ))}
            </div>
            <Link to="/products?category=Bridal" className="btn-primary bg-gold-300 text-maroon-900 hover:bg-gold-400">
              Shop Bridal
            </Link>
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-20 md:py-28 px-6 md:px-10 max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="section-subtitle mb-3">Just Arrived</p>
            <h2 className="section-title">New Arrivals</h2>
          </div>
          <Link to="/products?new=true" className="hidden md:flex items-center gap-2 text-xs font-body text-maroon-700 dark:text-gold-300 tracking-widest uppercase hover:gap-4 transition-all">
            View All <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
          </Link>
        </div>
        {loading ? (
          <SkeletonGrid count={4} />
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-7">
            {newArrivals.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </section>

      {/* Heritage Strip */}
      <section className="bg-cream-100 dark:bg-maroon-900 py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="section-subtitle mb-4">Our Promise</p>
              <h2 className="section-title mb-6">Woven with Purpose,<br />Worn with Pride</h2>
              <p className="font-body text-gray-600 dark:text-cream-300 leading-relaxed mb-4">
                Every saree in our collection is directly sourced from master weavers across India — from the looms of Kanchipuram to the banks of the Ganga in Varanasi.
              </p>
              <p className="font-body text-gray-600 dark:text-cream-300 leading-relaxed mb-8">
                We ensure fair wages, ethical practices, and the preservation of India's dying textile traditions. When you buy from Ramadevi, you support artisans who have spent generations perfecting their craft.
              </p>
              <div className="grid grid-cols-3 gap-6">
                {[['500+', 'Artisans'], ['15+', 'States'], ['5000+', 'Sarees']].map(([num, label]) => (
                  <div key={label}>
                    <p className="font-display text-3xl text-maroon-700 dark:text-gold-300">{num}</p>
                    <p className="font-body text-xs text-gray-500 dark:text-cream-400 tracking-wide">{label}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1617731673373-9a53d0d2bfb2?w=700&q=80"
                  alt="Weaver at loom"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-maroon-700 text-cream-100 p-5 max-w-[200px]">
                <p className="font-display text-3xl mb-1">38+</p>
                <p className="font-body text-xs tracking-wide">Years of handloom expertise</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 md:py-28 px-6 md:px-10 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="section-subtitle mb-3">Loved by Many</p>
          <h2 className="section-title">Customer Stories</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { name: 'Priya Nair', location: 'Kochi, Kerala', rating: 5, text: 'The Kasavu saree arrived beautifully packaged. The quality is extraordinary — exactly as described. My mother was moved to tears. Worth every rupee.' },
            { name: 'Ananya Reddy', location: 'Hyderabad, Telangana', rating: 5, text: 'I ordered the Kanchipuram bridal silk for my wedding. The weave detail, the weight, the zari — everything is perfect. Rudraa made my special day even more beautiful.' },
            { name: 'Meera Krishnamurthy', location: 'Chennai, Tamil Nadu', rating: 5, text: 'Third order from Rudraa and they\'ve never disappointed. The authenticity is unmatched. I can tell these are real handloom, not machine-made.' },
          ].map((t, i) => <TestimonialCard key={i} {...t} />)}
        </div>
      </section>

      {/* Instagram Strip */}
      <section className="py-12 bg-cream-50 dark:bg-maroon-950">
        <div className="text-center mb-8">
          <p className="section-subtitle">@rama_silks</p>
        </div>
        <div className="grid grid-cols-4 md:grid-cols-6 gap-1 overflow-hidden">
          {[
            'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=300&q=70',
            'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=300&q=70',
            'https://images.unsplash.com/photo-1617731673373-9a53d0d2bfb2?w=300&q=70',
            'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=300&q=70',
            'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=300&q=70',
            'https://images.unsplash.com/photo-1617731673373-9a53d0d2bfb2?w=300&q=70',
          ].map((src, i) => (
            <div key={i} className="aspect-square overflow-hidden group relative">
              <img src={src} alt="" loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-maroon-900/0 group-hover:bg-maroon-900/30 transition-colors duration-300 flex items-center justify-center">
                <svg className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
