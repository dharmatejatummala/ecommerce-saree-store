import { Link } from 'react-router-dom';

const NotFoundPage = () => (
  <div className="min-h-screen bg-white dark:bg-maroon-950 pt-28 flex items-center justify-center px-6">
    <div className="text-center max-w-lg">
      <p className="font-display text-[120px] md:text-[160px] leading-none text-cream-200 dark:text-maroon-900 select-none">
        404
      </p>
      <h1 className="font-display text-3xl md:text-4xl font-light text-maroon-800 dark:text-cream-100 -mt-6 mb-4">
        Page Not Found
      </h1>
      <p className="font-body text-sm text-gray-400 mb-10">
        The page you're looking for doesn't exist or has been moved. 
        Let us help you find something beautiful instead.
      </p>
      <div className="flex items-center justify-center gap-4 flex-wrap">
        <Link to="/" className="btn-primary">Go Home</Link>
        <Link to="/products" className="btn-outline">Browse Sarees</Link>
      </div>
    </div>
  </div>
);

export default NotFoundPage;
