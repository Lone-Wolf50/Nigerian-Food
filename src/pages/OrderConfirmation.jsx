import React from 'react';
import { Link } from 'react-router-dom';
import { FaCheckCircle, FaShoppingBag } from 'react-icons/fa';
import usePageTitle from '../hooks/usePageTitle';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/formatPrice';
import Button from '../components/Shared/Button';

export default function OrderConfirmation() {
  usePageTitle('Order Placed');
  const { lastOrder } = useCart();

  if (!lastOrder) {
    return (
      <div className="flex flex-col items-center justify-center text-center py-20 px-6 max-w-md mx-auto z-10">
        <div className="w-16 h-16 rounded-full bg-brand-border flex items-center justify-center mb-6 text-brand-red">
          <FaShoppingBag size={24} />
        </div>
        <h3 className="font-serif font-bold text-2xl text-white mb-2">No recent order found</h3>
        <p className="text-brand-textMuted text-sm mb-8 leading-relaxed">
          It looks like you haven't placed an order recently, or your order history has expired.
        </p>
        <Button to="/">Back to Home</Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col w-full pb-20 px-6 md:px-12 py-12 md:py-16 max-w-3xl mx-auto z-10 text-left">
      
      {/* Confirmation Success Header */}
      <div className="bg-brand-card border border-brand-border/40 rounded-2xl p-6 md:p-10 flex flex-col items-center text-center gap-5 mb-8">
        <FaCheckCircle className="text-emerald-500 animate-[bounce_2s_infinite]" size={64} />
        
        <div>
          <h1 className="font-serif text-3xl font-bold text-white mb-2">
            Your Order Has Been Placed!
          </h1>
          <p className="text-brand-textMuted text-sm max-w-md">
            Thank you for ordering with Huff & Puff. We are preparing your culinary experience right now.
          </p>
        </div>

        <div className="bg-brand-elevated border border-brand-border px-6 py-3 rounded-full text-sm font-semibold text-brand-red">
          Order ID: {lastOrder.orderId}
        </div>
      </div>

      {/* Order Details Accordion/Panel */}
      <div className="bg-brand-card border border-brand-border/40 rounded-2xl p-6 md:p-8 flex flex-col gap-6 mb-8">
        
        <h2 className="font-serif text-xl font-bold text-white tracking-wide border-b border-brand-border/40 pb-4">
          Order Details
        </h2>

        {/* Customer Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
          <div className="flex flex-col gap-1">
            <span className="text-xs uppercase tracking-wider font-semibold text-brand-textMuted">Deliver To</span>
            <span className="text-white font-medium">{lastOrder.customerName}</span>
            <span className="text-brand-textMuted text-xs leading-relaxed max-w-[250px]">{lastOrder.address}</span>
          </div>

          <div className="flex flex-col gap-1">
            <span className="text-xs uppercase tracking-wider font-semibold text-brand-textMuted">Contact Info</span>
            <span className="text-white font-medium">{lastOrder.phone}</span>
            <span className="text-brand-textMuted text-xs">{lastOrder.email}</span>
          </div>
        </div>

        {lastOrder.notes && (
          <div className="flex flex-col gap-1 text-sm bg-brand-elevated/40 border border-brand-border/40 rounded-xl p-4">
            <span className="text-xs uppercase tracking-wider font-semibold text-brand-textMuted">Special Notes</span>
            <p className="text-white italic text-xs leading-relaxed">"{lastOrder.notes}"</p>
          </div>
        )}

        <hr className="border-brand-border/40" />

        {/* Items Listing */}
        <div className="flex flex-col gap-4 text-sm font-medium">
          <span className="text-xs uppercase tracking-wider font-semibold text-brand-textMuted">Dishes Ordered</span>
          <div className="flex flex-col gap-3">
            {lastOrder.items.map((item) => (
              <div key={item.id} className="flex justify-between items-center gap-4">
                <span className="text-white font-semibold">{item.qty} × {item.name}</span>
                <span className="text-white font-serif">{formatPrice(item.price * item.qty)}</span>
              </div>
            ))}
          </div>
        </div>

        <hr className="border-brand-border/40" />

        {/* Breakdown */}
        <div className="flex flex-col gap-3 text-sm font-medium">
          <div className="flex justify-between items-center text-brand-textMuted">
            <span>Subtotal</span>
            <span className="text-white font-serif">{formatPrice(lastOrder.subtotal)}</span>
          </div>
          <div className="flex justify-between items-center text-brand-textMuted">
            <span>Delivery Fee</span>
            <span className="text-white font-serif">{formatPrice(lastOrder.deliveryFee)}</span>
          </div>
          <div className="flex justify-between items-center font-bold text-lg border-t border-brand-border/40 pt-4 mt-2">
            <span className="text-white">Total Paid</span>
            <span className="text-brand-red font-serif">{formatPrice(lastOrder.total)}</span>
          </div>
        </div>

      </div>

      {/* Navigation home */}
      <div className="flex justify-center">
        <Button to="/" variant="outline" size="lg" className="px-10">
          Back to Home
        </Button>
      </div>

    </div>
  );
}
