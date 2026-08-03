import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Award, Users, Globe } from 'lucide-react';

const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#F8F5F0]">
      {/* Hero */}
      <div className="bg-gradient-to-r from-[#0F4C3A] to-[#1a7a5e] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mb-6"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            About Borka Paradise Lifestyle
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl max-w-3xl mx-auto"
          >
            Redefining modest fashion with elegance, quality, and grace
          </motion.p>
        </div>
      </div>

      {/* Story */}
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
              Our Story
            </h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                Founded in 2020, Borka Paradise Lifestyle began with a simple vision: to provide Bangladeshi women with premium modest fashion that combines tradition with contemporary design.
              </p>
              <p>
                We understand that modest fashion is not just about clothing—it's about confidence, comfort, and expressing your identity. Every piece in our collection is thoughtfully designed to celebrate the modern Muslim woman.
              </p>
              <p>
                From our humble beginnings, we've grown to become one of Bangladesh's most trusted names in modest fashion, serving thousands of satisfied customers across the country.
              </p>
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=800&h=600&fit=crop"
              alt="About us"
              className="rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      </div>

      {/* Values */}
      <div className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12" style={{ fontFamily: 'Playfair Display, serif' }}>
            Our Values
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Heart,
                title: 'Quality First',
                description: 'We never compromise on the quality of our fabrics and craftsmanship'
              },
              {
                icon: Award,
                title: 'Premium Design',
                description: 'Each piece is designed with attention to detail and modern aesthetics'
              },
              {
                icon: Users,
                title: 'Customer Focus',
                description: 'Your satisfaction and comfort are at the heart of everything we do'
              },
              {
                icon: Globe,
                title: 'Ethical Practice',
                description: 'We believe in fair trade and sustainable fashion practices'
              }
            ].map((value, index) => {
              const Icon = value.icon;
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
                    <Icon size={32} className="text-[#0F4C3A]" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mission */}
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="bg-gradient-to-br from-[#0F4C3A] to-[#1a7a5e] text-white rounded-3xl p-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
            Our Mission
          </h2>
          <p className="text-xl max-w-3xl mx-auto leading-relaxed">
            To empower Muslim women with beautiful, high-quality modest fashion that makes them feel confident, elegant, and true to their values. We strive to be the first choice for modest fashion in Bangladesh and beyond.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
