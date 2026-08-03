import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface FAQItem {
  question: string;
  answer: string;
}

const FAQPage: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: FAQItem[] = [
    {
      question: 'How do I place an order?',
      answer: 'Simply browse our collection, select your desired items, choose your size and color, and add them to cart. Then proceed to checkout, fill in your shipping details, and place your order. It\'s that easy!'
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept Cash on Delivery (COD), bKash, Nagad, and Rocket. You can choose your preferred payment method during checkout.'
    },
    {
      question: 'How long does delivery take?',
      answer: 'Delivery within Dhaka typically takes 2-3 business days. For areas outside Dhaka, delivery takes 4-7 business days. You\'ll receive a tracking number once your order is shipped.'
    },
    {
      question: 'What is your return policy?',
      answer: 'We offer a 7-day easy return policy. If you\'re not satisfied with your purchase, you can return it within 7 days of delivery for a full refund or exchange. The item must be unused and in original condition with tags attached.'
    },
    {
      question: 'Do you offer free shipping?',
      answer: 'Yes! We offer free shipping on all orders above ৳3000. For orders below ৳3000, a delivery charge of ৳100 applies.'
    },
    {
      question: 'How do I know my size?',
      answer: 'Please refer to our Size Guide page for detailed measurements. If you\'re still unsure, feel free to contact our customer support team for personalized assistance.'
    },
    {
      question: 'Can I cancel or modify my order?',
      answer: 'Yes, you can cancel or modify your order within 2 hours of placing it. After that, the order goes into processing and cannot be changed. Please contact us immediately if you need to make changes.'
    },
    {
      question: 'Are your products authentic?',
      answer: 'Absolutely! All our products are 100% authentic and made with premium quality fabrics. We work directly with trusted manufacturers to ensure the highest standards.'
    },
    {
      question: 'How do I track my order?',
      answer: 'Once your order is shipped, you\'ll receive a tracking number via SMS and email. You can use this number on our Order Tracking page to see the current status of your delivery.'
    },
    {
      question: 'Do you have a physical store?',
      answer: 'Currently, we operate primarily online. However, we have a showroom in Dhanmondi, Dhaka where you can visit by appointment. Please contact us to schedule a visit.'
    },
    {
      question: 'How do I care for my products?',
      answer: 'Each product comes with specific care instructions on the product page and label. Generally, we recommend hand washing or gentle machine wash, avoiding harsh detergents, and air drying in shade.'
    },
    {
      question: 'What if I receive a damaged item?',
      answer: 'We carefully inspect all items before shipping, but if you receive a damaged product, please contact us immediately with photos. We\'ll arrange for a replacement or full refund at no extra cost to you.'
    }
  ];

  return (
    <div className="min-h-screen bg-[#F8F5F0]">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#0F4C3A] to-[#1a7a5e] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
            Frequently Asked Questions
          </h1>
          <p className="text-xl">Find answers to common questions</p>
        </div>
      </div>

      {/* FAQ List */}
      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white rounded-lg overflow-hidden shadow-sm">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-[#F8F5F0] transition-colors"
              >
                <span className="font-semibold text-lg pr-4">{faq.question}</span>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown className="text-[#0F4C3A] flex-shrink-0" size={24} />
                </motion.div>
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-5 text-gray-700 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {/* Contact Section */}
        <div className="mt-12 bg-white rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
            Still have questions?
          </h2>
          <p className="text-gray-600 mb-6">
            Can't find the answer you're looking for? Our customer support team is here to help.
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-4 bg-[#0F4C3A] text-white rounded-lg font-semibold hover:bg-[#1a7a5e] transition-colors"
          >
            Contact Support
          </a>
        </div>
      </div>
    </div>
  );
};

export default FAQPage;
