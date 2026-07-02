import React from 'react';
import { Link } from 'react-router-dom';
import { FaCheckCircle, FaCalendarCheck } from 'react-icons/fa';
import usePageTitle from '../hooks/usePageTitle';
import { useReservations } from '../context/ReservationContext';
import Button from '../components/Shared/Button';

export default function ReservationConfirmation() {
  usePageTitle('Reservation Placed');
  const { lastReservation } = useReservations();

  if (!lastReservation) {
    return (
      <div className="flex flex-col items-center justify-center text-center py-20 px-6 max-w-md mx-auto z-10">
        <div className="w-16 h-16 rounded-full bg-brand-border flex items-center justify-center mb-6 text-brand-red">
          <FaCalendarCheck size={24} />
        </div>
        <h3 className="font-serif font-bold text-2xl text-white mb-2">No recent reservation found</h3>
        <p className="text-brand-textMuted text-sm mb-8 leading-relaxed">
          It looks like you haven't reserved any items recently.
        </p>
        <Button to="/">Back to Home</Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col w-full pb-20 px-6 md:px-12 py-12 md:py-16 max-w-2xl mx-auto z-10 text-left">
      
      {/* Success Block */}
      <div className="bg-brand-card border border-brand-border/40 rounded-2xl p-6 md:p-10 flex flex-col items-center text-center gap-5 mb-8">
        <FaCheckCircle className="text-emerald-500 animate-[bounce_2s_infinite]" size={64} />
        
        <div>
          <h1 className="font-serif text-3xl font-bold text-white mb-2">
            Your Dish Has Been Reserved!
          </h1>
          <p className="text-brand-textMuted text-sm max-w-md">
            Your portion has been held successfully. You can complete your order when it becomes available.
          </p>
        </div>
      </div>

      {/* Reservation Details */}
      <div className="bg-brand-card border border-brand-border/40 rounded-2xl p-6 md:p-8 flex flex-col items-center gap-6 mb-8 text-center">
        
        <h2 className="font-serif text-xl font-bold text-white tracking-wide border-b border-brand-border/40 pb-4 w-full">
          Reservation Details
        </h2>

        {/* Circular food thumbnail */}
        <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-brand-border/80 shadow-lg">
          <img
            src={lastReservation.image}
            alt={lastReservation.name}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=100&auto=format&fit=crop&q=80';
            }}
          />
        </div>

        <div>
          <h3 className="font-serif font-bold text-xl text-white mb-1">
            {lastReservation.name}
          </h3>
          <span className="text-brand-textMuted text-xs font-semibold uppercase tracking-wider">
            Reserved on {lastReservation.dateReserved}
          </span>
        </div>

        <div className="bg-brand-elevated/50 border border-brand-border/40 p-4 rounded-xl text-xs text-brand-textMuted leading-relaxed max-w-md">
          Important: This holds 1 portion of the item. It is not an order and has not been charged.
        </div>

      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <Button to="/reservations" variant="outline" size="lg" className="w-full sm:w-auto px-8">
          View My Reservations
        </Button>
        <Button to="/" variant="primary" size="lg" className="w-full sm:w-auto px-8">
          Back to Home
        </Button>
      </div>

    </div>
  );
}
