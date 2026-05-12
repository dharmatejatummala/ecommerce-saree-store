import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-maroon-900 dark:bg-black text-cream-200 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="block mb-4">
              <p className="font-display text-3xl font-light tracking-widest text-cream-100">Ramadevi</p>
              <p className="text-[9px] tracking-[0.4em] uppercase text-gold-300 font-body">Premium Silks</p>
            </Link>
            <p className="text-cream-400 text-sm font-body leading-relaxed mb-6">
              Celebrating India's rich textile heritage through authentic handloom sarees since 1987.
            </p>
            <div className="flex items-center gap-4">
              {['instagram', 'facebook', 'pinterest', 'youtube'].map(s => (
                <a key={s} href="#" className="w-8 h-8 rounded-full border border-maroon-700 flex items-center justify-center text-cream-400 hover:border-gold-300 hover:text-gold-300 transition-colors">
                  <span className="text-[10px] capitalize">{s[0].toUpperCase()}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-body text-xs tracking-widest uppercase text-gold-300 mb-5">Collections</h4>
            <ul className="space-y-3">
              {[
                { label: 'Silk Sarees', to: '/products?category=Silk' },
                { label: 'Cotton Sarees', to: '/products?category=Cotton' },
                { label: 'Bridal Collection', to: '/products?category=Bridal' },
                { label: 'Designer Sarees', to: '/products?category=Designer' },
                { label: 'New Arrivals', to: '/products?new=true' },
                { label: 'Trending Now', to: '/products?trending=true' },
              ].map(l => (
                <li key={l.label}>
                  <Link to={l.to} className="text-cream-400 text-sm font-body hover:text-cream-100 transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="font-body text-xs tracking-widest uppercase text-gold-300 mb-5">Help</h4>
            <ul className="space-y-3">
              {['Track Your Order', 'Shipping Policy', 'Return & Exchange', 'Size Guide', 'Care Instructions', 'FAQs'].map(l => (
                <li key={l}>
                  <a href="#" className="text-cream-400 text-sm font-body hover:text-cream-100 transition-colors">{l}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-body text-xs tracking-widest uppercase text-gold-300 mb-5">Stay Connected</h4>
            <p className="text-cream-400 text-sm font-body mb-4">
              Subscribe for exclusive offers, new arrivals, and styling inspiration.
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 bg-maroon-800 border border-maroon-700 px-4 py-2.5 text-sm text-cream-100 placeholder:text-cream-500 focus:outline-none focus:border-gold-300 transition-colors font-body"
              />
              <button className="bg-gold-300 text-maroon-900 px-4 py-2.5 font-body text-xs tracking-widest uppercase font-medium hover:bg-gold-400 transition-colors">
                Join
              </button>
            </div>
            <div className="mt-6">
              <p className="text-cream-400 text-xs font-body mb-2">We Accept</p>
              <div className="flex gap-2">
                {['Visa', 'MC', 'UPI', 'COD'].map(p => (
                  <span key={p} className="text-[10px] border border-maroon-700 text-cream-500 px-2 py-1 font-body">{p}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="gold-divider mb-6" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-cream-500 text-xs font-body">
            © 2025 Radadevi Premium Silks. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map(l => (
              <a key={l} href="#" className="text-cream-500 text-xs font-body hover:text-cream-300 transition-colors">
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
