import React from 'react';
import { Link } from 'react-router-dom';
import { FaTrash, FaPlus, FaMinus, FaShoppingBag, FaArrowLeft, FaArrowRight } from 'react-icons/fa';
import usePageTitle from '../hooks/usePageTitle';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import PriceTag from '../components/Shared/PriceTag';
import Button from '../components/Shared/Button';
import { formatPrice } from '../utils/formatPrice';

export default function Cart() {
  usePageTitle('Cart');
  const { cartItems, cartTotal, dispatch } = useCart();
  const { showToast } = useToast();

  const handleUpdateQty = (id, currentQty, amount) => {
    const newQty = currentQty + amount;
    if (newQty < 1) return;
    dispatch({
      type: 'UPDATE_QTY',
      payload: { id, qty: newQty },
    });
  };

  const handleRemoveItem = (id, name) => {
    dispatch({
      type: 'REMOVE_ITEM',
      payload: id,
    });

    // Fire Undo Toast
    const handleUndo = () => {
      dispatch({
        type: 'UNDO_REMOVE',
      });
    };

    showToast(`Removed ${name} from cart.`, 'info', handleUndo);
  };

  const deliveryFee = cartItems.length > 0 ? 5.00 : 0;
  const grandTotal = cartTotal + deliveryFee;

  return (
    <div className="flex flex-col w-full pb-20 px-6 md:px-12 py-12 md:py-16 max-w-7xl mx-auto z-10 text-left">
      
      <h1 className="font-serif text-3xl md:text-4xl font-bold text-white mb-10">
        Your Cart
      </h1>

      {cartItems.length === 0 ? (
        /* Empty Cart State */
        <div className="flex flex-col items-center justify-center text-center py-20 bg-brand-card border border-brand-border rounded-2xl p-8 max-w-md mx-auto w-full">
          <div className="w-16 h-16 rounded-full bg-brand-border flex items-center justify-center mb-6 text-brand-red">
            <FaShoppingBag size={24} />
          </div>
          <h3 className="font-serif font-bold text-xl text-white mb-2">
            Your cart is empty
          </h3>
          <p className="text-brand-textMuted text-sm leading-relaxed mb-8 max-w-xs">
            Add delectable dishes from our curated menu to get started on your experience.
          </p>
          <Button to="/menu">Explore Menu</Button>
        </div>
      ) : (
        /* Cart List Grid */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Cart Items List Table (cols 1-8) */}
          <div className="lg:col-span-8 flex flex-col gap-4">
            
            {/* Header Labels (Desktop) */}
            <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-3 border-b border-brand-border/40 text-xs font-semibold uppercase tracking-wider text-brand-textMuted">
              <div className="col-span-6">Dish</div>
              <div className="col-span-2 text-center">Price</div>
              <div className="col-span-2 text-center">Quantity</div>
              <div className="col-span-2 text-right">Total</div>
            </div>

            {/* Item Rows */}
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="bg-brand-card border border-brand-border/40 hover:border-brand-border rounded-2xl p-4 md:p-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-center transition-all duration-300 relative group"
              >
                {/* Dish Info (Image & Name) */}
                <div className="col-span-1 md:col-span-6 flex items-center gap-4">
                  
                  {/* Dish Thumbnail */}
                  <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-brand-border/80 flex-shrink-0 relative">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=100&auto=format&fit=crop&q=80';
                      }}
                    />
                  </div>

                  {/* Details */}
                  <div className="flex flex-col">
                    <h3 className="font-serif font-bold text-white text-base md:text-lg hover:text-brand-red transition-colors">
                      <Link to={`/menu/${item.id}`}>{item.name}</Link>
                    </h3>
                  </div>

                </div>

                {/* Price (Mobile label + Price tag) */}
                <div className="col-span-1 md:col-span-2 flex md:justify-center justify-between items-center text-sm">
                  <span className="md:hidden text-xs uppercase tracking-wider font-semibold text-brand-textMuted">Unit Price</span>
                  <PriceTag price={item.price} size="sm" />
                </div>

                {/* Quantity Adjustment Selector */}
                <div className="col-span-1 md:col-span-2 flex md:justify-center justify-between items-center">
                  <span className="md:hidden text-xs uppercase tracking-wider font-semibold text-brand-textMuted">Quantity</span>
                  <div className="flex items-center justify-between border border-brand-border rounded-full p-1 bg-brand-elevated w-[110px]">
                    <button
                      onClick={() => handleUpdateQty(item.id, item.qty, -1)}
                      className="w-7 h-7 rounded-full hover:bg-zinc-800 flex items-center justify-center text-brand-textMuted hover:text-white transition-colors cursor-pointer"
                      aria-label="Decrease quantity"
                    >
                      <FaMinus size={9} />
                    </button>
                    <span className="text-white text-xs font-semibold select-none w-6 text-center">
                      {item.qty}
                    </span>
                    <button
                      onClick={() => handleUpdateQty(item.id, item.qty, 1)}
                      className="w-7 h-7 rounded-full hover:bg-zinc-800 flex items-center justify-center text-brand-textMuted hover:text-white transition-colors cursor-pointer"
                      aria-label="Increase quantity"
                    >
                      <FaPlus size={9} />
                    </button>
                  </div>
                </div>

                {/* Line Total & Remove button */}
                <div className="col-span-1 md:col-span-2 flex md:justify-end justify-between items-center text-right font-serif">
                  <span className="md:hidden text-xs uppercase tracking-wider font-semibold text-brand-textMuted">Total</span>
                  <div className="flex items-center gap-3.5 md:ml-auto">
                    <span className="text-white font-medium text-sm font-serif">
                      {formatPrice(item.price * item.qty)}
                    </span>
                    <button
                      onClick={() => handleRemoveItem(item.id, item.name)}
                      className="text-zinc-600 hover:text-brand-red p-1.5 rounded-full hover:bg-red-500/10 transition-all cursor-pointer opacity-100 md:opacity-0 md:group-hover:opacity-100 focus:opacity-100"
                      aria-label={`Remove ${item.name} from cart`}
                    >
                      <FaTrash size={13} />
                    </button>
                  </div>
                </div>

              </div>
            ))}

            {/* Back action */}
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 text-brand-textMuted hover:text-white mt-4 transition-colors text-sm font-medium w-fit"
            >
              <FaArrowLeft size={11} />
              <span>Continue Shopping</span>
            </Link>

          </div>

          {/* Cart Summary Sidebar (cols 9-12) */}
          <div className="lg:col-span-4 bg-brand-card border border-brand-border/40 rounded-2xl p-6 md:p-8 flex flex-col gap-6">
            
            <h2 className="font-serif text-xl font-bold text-white tracking-wide border-b border-brand-border/40 pb-4">
              Order Summary
            </h2>

            {/* Details Grid */}
            <div className="flex flex-col gap-4 text-sm font-medium border-b border-brand-border/40 pb-5">
              
              <div className="flex justify-between items-center text-brand-textMuted">
                <span>Subtotal</span>
                <span className="text-white font-serif">{formatPrice(cartTotal)}</span>
              </div>
              
              <div className="flex justify-between items-center text-brand-textMuted">
                <span>Delivery Fee</span>
                <span className="text-white font-serif">{formatPrice(deliveryFee)}</span>
              </div>

            </div>

            {/* Final Total */}
            <div className="flex justify-between items-center font-bold text-base md:text-lg mb-2">
              <span className="text-white">Total</span>
              <span className="text-brand-red font-serif">{formatPrice(grandTotal)}</span>
            </div>

            {/* Checkout Action */}
            <Button to="/checkout" variant="primary" size="lg" className="w-full group">
              <span>Proceed to Checkout</span>
              <FaArrowRight className="ml-2 text-sm group-hover:translate-x-1 transition-transform" />
            </Button>

          </div>

        </div>
      )}

    </div>
  );
}
