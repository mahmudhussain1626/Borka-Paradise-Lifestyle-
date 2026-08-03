import React from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

const CartPage: React.FC = () => {
  const { cart, updateCartItemQuantity, removeFromCart, cartTotal } = useApp();

  const shippingCost = cartTotal >= 3000 ? 0 : 100;
  const total = cartTotal + shippingCost;

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-[#F8F5F0] flex items-center justify-center">
        <div className="text-center">
          <ShoppingBag size={80} className="text-gray-300 mx-auto mb-6" />
          <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
            Your cart is empty
          </h2>
          <p className="text-gray-600 mb-8">Start shopping to add items to your cart</p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#0F4C3A] text-white rounded-lg font-semibold hover:bg-[#1a7a5e] transition-colors"
          >
            Continue Shopping <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F5F0]">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <h1 className="text-3xl md:text-4xl font-bold mb-8" style={{ fontFamily: 'Playfair Display, serif' }}>
          Shopping Cart
        </h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <div key={`${item.product.id}-${item.selectedColor.name}-${item.selectedSize.name}`} 
                className="bg-white rounded-lg p-6 flex gap-6">
                {/* Image */}
                <Link to={`/product/${item.product.slug}`} className="flex-shrink-0">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-32 h-40 object-cover rounded-lg"
                  />
                </Link>

                {/* Details */}
                <div className="flex-1">
                  <div className="flex justify-between">
                    <div>
                      <Link to={`/product/${item.product.slug}`}>
                        <h3 className="text-lg font-semibold mb-2 hover:text-[#0F4C3A]">
                          {item.product.name}
                        </h3>
                      </Link>
                      <p className="text-sm text-gray-600 mb-1">
                        Color: {item.selectedColor.name}
                      </p>
                      <p className="text-sm text-gray-600 mb-4">
                        Size: {item.selectedSize.name}
                      </p>
                      <p className="text-2xl font-bold text-[#0F4C3A]">
                        ৳{item.product.price.toLocaleString()}
                      </p>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.product.id)}
                      className="text-gray-400 hover:text-red-500 transition-colors h-fit"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-4 mt-4">
                    <span className="text-sm text-gray-600">Quantity:</span>
                    <div className="flex items-center border-2 rounded-lg">
                      <button
                        onClick={() => updateCartItemQuantity(item.product.id, item.quantity - 1)}
                        className="px-4 py-2 hover:bg-gray-100 transition-colors"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="px-6 py-2 font-semibold border-x-2">{item.quantity}</span>
                      <button
                        onClick={() => updateCartItemQuantity(item.product.id, item.quantity + 1)}
                        className="px-4 py-2 hover:bg-gray-100 transition-colors"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                    <span className="text-sm text-gray-600">
                      Subtotal: <span className="font-semibold">৳{(item.product.price * item.quantity).toLocaleString()}</span>
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg p-6 sticky top-24">
              <h2 className="text-xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
                Order Summary
              </h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-semibold">৳{cartTotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span className="font-semibold">
                    {shippingCost === 0 ? (
                      <span className="text-green-600">FREE</span>
                    ) : (
                      `৳${shippingCost}`
                    )}
                  </span>
                </div>
                {cartTotal < 3000 && (
                  <p className="text-sm text-gray-500">
                    Add ৳{(3000 - cartTotal).toLocaleString()} more for free shipping!
                  </p>
                )}
                <div className="border-t pt-4">
                  <div className="flex justify-between text-lg">
                    <span className="font-bold">Total</span>
                    <span className="font-bold text-[#0F4C3A]">৳{total.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <Link
                to="/checkout"
                className="block w-full py-4 bg-[#0F4C3A] text-white text-center rounded-lg font-semibold hover:bg-[#1a7a5e] transition-colors mb-3"
              >
                Proceed to Checkout
              </Link>
              <Link
                to="/shop"
                className="block w-full py-4 border-2 border-[#0F4C3A] text-[#0F4C3A] text-center rounded-lg font-semibold hover:bg-[#F8F5F0] transition-colors"
              >
                Continue Shopping
              </Link>

              <div className="mt-6 pt-6 border-t space-y-3 text-sm text-gray-600">
                <p className="flex items-center gap-2">
                  ✓ Cash on Delivery available
                </p>
                <p className="flex items-center gap-2">
                  ✓ Easy 7-day returns
                </p>
                <p className="flex items-center gap-2">
                  ✓ Secure checkout
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
