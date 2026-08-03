import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Truck, RefreshCw, Award, Shield, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import ProductCard from '../components/ProductCard';
import { categories, getBestSellers, getNewArrivals } from '../data/products';

const HomePage: React.FC = () => {
  const bestSellers = getBestSellers();
  const newArrivals = getNewArrivals();

  const features = [
    {
      icon: Award,
      title: 'Premium Fabric',
      description: 'Highest quality materials for lasting comfort'
    },
    {
      icon: Star,
      title: 'Elegant Design',
      description: 'Modern styles that celebrate modest fashion'
    },
    {
      icon: Truck,
      title: 'Fast Delivery',
      description: 'Quick shipping across Bangladesh'
    },
    {
      icon: RefreshCw,
      title: 'Easy Exchange',
      description: '7-day hassle-free returns'
    },
    {
      icon: Shield,
      title: 'Trusted Quality',
      description: 'Loved by thousands of women'
    }
  ];

  const testimonials = [
    {
      name: 'Fatima Rahman',
      location: 'Dhaka',
      rating: 5,
      comment: 'The quality is exceptional! The burka fits perfectly and the fabric is so comfortable. Highly recommend!',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop'
    },
    {
      name: 'Ayesha Khan',
      location: 'Chittagong',
      rating: 5,
      comment: 'Beautiful abayas with amazing embroidery. The customer service is also excellent. Will order again!',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop'
    },
    {
      name: 'Nusrat Jahan',
      location: 'Sylhet',
      rating: 5,
      comment: 'Fast delivery and premium quality hijabs. The silk touch collection is my favorite!',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[600px] md:h-[700px] bg-gradient-to-br from-[#0F4C3A] to-[#1a7a5e] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1583391733981-3df85f9c4c65?w=1920&h=1080&fit=crop"
            alt="Hero"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 h-full flex items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl text-white"
          >
            <p className="text-[#C8A24D] text-sm md:text-base uppercase tracking-widest mb-4">
              New Collection 2024
            </p>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
              Elegance in Every Thread
            </h1>
            <p className="text-lg md:text-xl mb-8 text-gray-100">
              Discover premium burkas, abayas, and modest fashion designed for the modern Muslim woman.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/shop"
                className="px-8 py-4 bg-white text-[#0F4C3A] rounded-lg font-semibold hover:bg-[#F8F5F0] transition-colors inline-flex items-center justify-center gap-2"
              >
                Shop Collection <ArrowRight size={20} />
              </Link>
              <Link
                to="/new-arrivals"
                className="px-8 py-4 border-2 border-white text-white rounded-lg font-semibold hover:bg-white/10 transition-colors inline-flex items-center justify-center"
              >
                New Arrivals
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-20 bg-[#F8F5F0]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              Shop by Category
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Explore our curated collections of premium modest fashion
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
            {categories.map((category, index) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link
                  to={`/category/${category.slug}`}
                  className="group block"
                >
                  <div className="relative overflow-hidden rounded-2xl aspect-[3/4] mb-3">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
                      <div className="text-white">
                        <h3 className="font-semibold text-sm md:text-base mb-1">{category.name}</h3>
                        <p className="text-xs text-gray-200">{category.productCount} items</p>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                New Arrivals
              </h2>
              <p className="text-gray-600">Fresh styles just for you</p>
            </div>
            <Link
              to="/new-arrivals"
              className="text-[#0F4C3A] hover:text-[#1a7a5e] font-semibold flex items-center gap-2"
            >
              View All <ArrowRight size={20} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newArrivals.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Limited Collection Banner */}
      <section className="py-20 bg-gradient-to-r from-[#0F4C3A] to-[#1a7a5e]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center text-white">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-[#C8A24D] uppercase tracking-widest mb-4">Limited Time Offer</p>
              <h2 className="text-3xl md:text-5xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
                Eid Collection 2024
              </h2>
              <p className="text-xl mb-8 max-w-2xl mx-auto">
                Exclusive designs with up to 30% off. Elevate your Eid style with our premium collection.
              </p>
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#0F4C3A] rounded-lg font-semibold hover:bg-[#F8F5F0] transition-colors"
              >
                Shop Now <ArrowRight size={20} />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-20 bg-[#F8F5F0]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              Best Sellers
            </h2>
            <p className="text-gray-600">Our most loved pieces</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestSellers.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/best-sellers"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#0F4C3A] text-white rounded-lg font-semibold hover:bg-[#1a7a5e] transition-colors"
            >
              View All Best Sellers <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 bg-[#F8F5F0] rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon size={28} className="text-[#0F4C3A]" />
                  </div>
                  <h3 className="font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-600">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-[#F8F5F0]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              What Our Customers Say
            </h2>
            <p className="text-gray-600">Join thousands of satisfied customers</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6 rounded-2xl shadow-sm"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={18} className="text-[#C8A24D] fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic">"{testimonial.comment}"</p>
                <div className="flex items-center gap-3">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-semibold">{testimonial.name}</h4>
                    <p className="text-sm text-gray-500">{testimonial.location}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 bg-[#0F4C3A]">
        <div className="max-w-4xl mx-auto px-4 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
            Join Our Community
          </h2>
          <p className="text-lg mb-8">
            Subscribe to get exclusive offers, style tips, and early access to new collections
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-lg text-[#111111] focus:outline-none focus:ring-2 focus:ring-[#C8A24D]"
            />
            <button
              type="submit"
              className="px-8 py-4 bg-[#C8A24D] hover:bg-[#d4b56a] rounded-lg font-semibold transition-colors"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
