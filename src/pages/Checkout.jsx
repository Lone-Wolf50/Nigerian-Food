import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaShoppingBag } from 'react-icons/fa';
import usePageTitle from '../hooks/usePageTitle';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/formatPrice';
import Button from '../components/Shared/Button';

export default function Checkout() {
  usePageTitle('Checkout');
  const navigate = useNavigate();
  const { cartItems, cartTotal, dispatch } = useCart();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    notes: '',
  });

  const [errors, setErrors] = useState({});

  if (cartItems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center text-center py-20 px-6 max-w-md mx-auto z-10">
        <div className="w-16 h-16 rounded-full bg-brand-border flex items-center justify-center mb-6 text-brand-red">
          <FaShoppingBag size={24} />
        </div>
        <h3 className="font-serif font-bold text-2xl text-white mb-2">Your cart is empty</h3>
        <p className="text-brand-textMuted text-sm mb-8 leading-relaxed">
          You must add items to your cart before proceeding to checkout.
        </p>
        <Button to="/menu">Explore Menu</Button>
      </div>
    );
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.address.trim()) newErrors.address = 'Delivery address is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const orderId = `HP-${Math.floor(10000000 + Math.random() * 90000000)}`;
    const deliveryFee = 5.00;
    
    const orderDetails = {
      orderId,
      customerName: formData.name,
      email: formData.email,
      phone: formData.phone,
      address: `${formData.address}, ${formData.city}`,
      notes: formData.notes,
      items: cartItems,
      subtotal: cartTotal,
      deliveryFee,
      total: cartTotal + deliveryFee,
      date: new Date().toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }),
    };

    // Save order snapshot in context & localStorage
    dispatch({
      type: 'SET_LAST_ORDER',
      payload: orderDetails,
    });

    // Clear cart items
    dispatch({
      type: 'CLEAR_CART',
    });

    // Go to order confirmation screen
    navigate('/order-confirmation');
  };

  const deliveryFee = 5.00;
  const grandTotal = cartTotal + deliveryFee;

  return (
    <div className="flex flex-col w-full pb-20 px-6 md:px-12 py-12 md:py-16 max-w-7xl mx-auto z-10 text-left">
      
      {/* Back button */}
      <Link
        to="/cart"
        className="inline-flex items-center gap-2 text-brand-textMuted hover:text-white mb-8 transition-colors text-sm font-medium w-fit"
      >
        <FaArrowLeft size={11} />
        <span>Back to Cart</span>
      </Link>

      <h1 className="font-serif text-3xl md:text-4xl font-bold text-white mb-10">
        Checkout
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Checkout Form Panel (cols 1-7) */}
        <form onSubmit={handleSubmit} className="lg:col-span-7 flex flex-col gap-6">
          
          <div className="bg-brand-card border border-brand-border/40 rounded-2xl p-6 md:p-8 flex flex-col gap-6">
            
            <h2 className="font-serif text-xl font-bold text-white tracking-wide border-b border-brand-border/40 pb-4">
              Delivery Details
            </h2>

            {/* Grid for Name & Email */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-xs uppercase tracking-wider font-semibold text-brand-textMuted">
                  Full Name <span className="text-brand-red">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="e.g. John Doe"
                  className={`bg-brand-elevated border px-4 py-3 rounded-xl text-sm text-white focus:outline-none focus:border-brand-red transition-colors ${
                    errors.name ? 'border-brand-red' : 'border-brand-border'
                  }`}
                />
                {errors.name && <span className="text-brand-red text-xs">{errors.name}</span>}
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-xs uppercase tracking-wider font-semibold text-brand-textMuted">
                  Email Address <span className="text-brand-red">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="e.g. john@example.com"
                  className={`bg-brand-elevated border px-4 py-3 rounded-xl text-sm text-white focus:outline-none focus:border-brand-red transition-colors ${
                    errors.email ? 'border-brand-red' : 'border-brand-border'
                  }`}
                />
                {errors.email && <span className="text-brand-red text-xs">{errors.email}</span>}
              </div>

            </div>

            {/* Phone Number */}
            <div className="flex flex-col gap-2">
              <label htmlFor="phone" className="text-xs uppercase tracking-wider font-semibold text-brand-textMuted">
                Phone Number <span className="text-brand-red">*</span>
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="e.g. +234 800 123 4567"
                className={`bg-brand-elevated border px-4 py-3 rounded-xl text-sm text-white focus:outline-none focus:border-brand-red transition-colors ${
                  errors.phone ? 'border-brand-red' : 'border-brand-border'
                }`}
              />
              {errors.phone && <span className="text-brand-red text-xs">{errors.phone}</span>}
            </div>

            {/* Address */}
            <div className="flex flex-col gap-2">
              <label htmlFor="address" className="text-xs uppercase tracking-wider font-semibold text-brand-textMuted">
                Delivery Address <span className="text-brand-red">*</span>
              </label>
              <input
                type="text"
                id="address"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                placeholder="Street address, Apartment, Suite"
                className={`bg-brand-elevated border px-4 py-3 rounded-xl text-sm text-white focus:outline-none focus:border-brand-red transition-colors ${
                  errors.address ? 'border-brand-red' : 'border-brand-border'
                }`}
              />
              {errors.address && <span className="text-brand-red text-xs">{errors.address}</span>}
            </div>

            {/* City */}
            <div className="flex flex-col gap-2">
              <label htmlFor="city" className="text-xs uppercase tracking-wider font-semibold text-brand-textMuted">
                City <span className="text-brand-red">*</span>
              </label>
              <input
                type="text"
                id="city"
                name="city"
                value={formData.city}
                onChange={handleInputChange}
                placeholder="e.g. Victoria Island, Lagos"
                className={`bg-brand-elevated border px-4 py-3 rounded-xl text-sm text-white focus:outline-none focus:border-brand-red transition-colors ${
                  errors.city ? 'border-brand-red' : 'border-brand-border'
                }`}
              />
              {errors.city && <span className="text-brand-red text-xs">{errors.city}</span>}
            </div>

            {/* Special Notes */}
            <div className="flex flex-col gap-2">
              <label htmlFor="notes" className="text-xs uppercase tracking-wider font-semibold text-brand-textMuted">
                Special Delivery Notes (Optional)
              </label>
              <textarea
                id="notes"
                name="notes"
                rows="4"
                value={formData.notes}
                onChange={handleInputChange}
                placeholder="e.g. gate code, leave at reception, spicy details..."
                className="bg-brand-elevated border border-brand-border px-4 py-3 rounded-xl text-sm text-white focus:outline-none focus:border-brand-red resize-none transition-colors"
              />
            </div>

          </div>
          
          {/* Submit Action */}
          <Button type="submit" variant="primary" size="lg" className="w-full">
            Place Order
          </Button>

        </form>

        {/* Order Summary Sidebar (cols 8-12) */}
        <div className="lg:col-span-5 bg-brand-card border border-brand-border/40 rounded-2xl p-6 md:p-8 flex flex-col gap-6">
          
          <h2 className="font-serif text-xl font-bold text-white tracking-wide border-b border-brand-border/40 pb-4">
            Items in Order
          </h2>

          {/* List of items */}
          <div className="flex flex-col gap-4 max-h-[300px] overflow-y-auto pr-2 scrollbar-thin">
            {cartItems.map((item) => (
              <div key={item.id} className="flex justify-between items-center gap-4 text-sm font-medium">
                <div className="flex flex-col text-left">
                  <span className="text-white line-clamp-1">{item.name}</span>
                  <span className="text-brand-textMuted text-xs">Qty: {item.qty} × {formatPrice(item.price)}</span>
                </div>
                <span className="text-white font-serif">{formatPrice(item.price * item.qty)}</span>
              </div>
            ))}
          </div>

          <hr className="border-brand-border/40" />

          {/* Subtotals & Final sum */}
          <div className="flex flex-col gap-3.5 text-sm font-medium border-b border-brand-border/40 pb-5">
            <div className="flex justify-between items-center text-brand-textMuted">
              <span>Subtotal</span>
              <span className="text-white font-serif">{formatPrice(cartTotal)}</span>
            </div>
            <div className="flex justify-between items-center text-brand-textMuted">
              <span>Delivery Fee</span>
              <span className="text-white font-serif">{formatPrice(deliveryFee)}</span>
            </div>
          </div>

          <div className="flex justify-between items-center font-bold text-lg">
            <span className="text-white">Total</span>
            <span className="text-brand-red font-serif">{formatPrice(grandTotal)}</span>
          </div>

        </div>

      </div>

    </div>
  );
}
