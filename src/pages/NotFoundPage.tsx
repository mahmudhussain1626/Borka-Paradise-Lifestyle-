import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Search } from 'lucide-react';

const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#F8F5F0] flex items-center justify-center px-4">
      <div className="text-center max-w-2xl">
        <div className="mb-8">
          <h1 className="text-9xl font-bold text-[#0F4C3A] mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
            404
          </h1>
          <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
            Page Not Found
          </h2>
          <p className="text-gray-600 text-lg mb-8">
            Oops! The page you're looking for doesn't exist. It might have been moved or deleted.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#0F4C3A] text-white rounded-lg font-semibold hover:bg-[#1a7a5e] transition-colors"
          >
            <Home size={20} />
            Back to Home
          </Link>
          <Link
            to="/shop"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-[#0F4C3A] text-[#0F4C3A] rounded-lg font-semibold hover:bg-[#F8F5F0] transition-colors"
          >
            <Search size={20} />
            Browse Products
          </Link>
        </div>

        <div className="mt-12 pt-12 border-t border-gray-300">
          <p className="text-gray-600 mb-4">Popular Categories</p>
          <div className="flex flex-wrap gap-3 justify-center">
            {['Burkas', 'Abayas', 'Hijabs', 'Khimars', 'Prayer Wear'].map((category) => (
              <Link
                key={category}
                to={`/category/${category.toLowerCase()}`}
                className="px-4 py-2 bg-white hover:bg-[#0F4C3A] hover:text-white text-gray-700 rounded-lg transition-colors"
              >
                {category}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
