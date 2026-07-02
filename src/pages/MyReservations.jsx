import React from 'react';
import { Link } from 'react-router-dom';
import { FaCalendarCheck, FaTrash, FaArrowLeft } from 'react-icons/fa';
import usePageTitle from '../hooks/usePageTitle';
import { useReservations } from '../context/ReservationContext';
import { useToast } from '../context/ToastContext';
import Button from '../components/Shared/Button';

export default function MyReservations() {
  usePageTitle('My Reservations');
  const { reservations, dispatch } = useReservations();
  const { showToast } = useToast();

  const handleCancelReservation = (id, name) => {
    dispatch({
      type: 'CANCEL_RESERVATION',
      payload: id,
    });

    const handleUndo = () => {
      dispatch({
        type: 'UNDO_CANCEL',
      });
    };

    showToast(`Cancelled reservation for ${name}.`, 'info', handleUndo);
  };

  return (
    <div className="flex flex-col w-full pb-20 px-6 md:px-12 py-12 md:py-16 max-w-4xl mx-auto z-10 text-left">
      
      <h1 className="font-serif text-3xl md:text-4xl font-bold text-white mb-10">
        My Reservations
      </h1>

      {reservations.length === 0 ? (
        /* Empty State */
        <div className="flex flex-col items-center justify-center text-center py-20 bg-brand-card border border-brand-border rounded-2xl p-8 max-w-md mx-auto w-full">
          <div className="w-16 h-16 rounded-full bg-brand-border flex items-center justify-center mb-6 text-brand-red">
            <FaCalendarCheck size={24} />
          </div>
          <h3 className="font-serif font-bold text-xl text-white mb-2">
            No active reservations
          </h3>
          <p className="text-brand-textMuted text-sm leading-relaxed mb-8 max-w-xs">
            Reserve select limited-stock dishes to hold your portions ahead of time.
          </p>
          <Button to="/menu">Explore Menu</Button>
        </div>
      ) : (
        /* Reservations list */
        <div className="flex flex-col gap-4">
          {reservations.map((res) => (
            <div
              key={res.id}
              className="bg-brand-card border border-brand-border/40 hover:border-brand-border rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-5 transition-all duration-300 group"
            >
              <div className="flex items-center gap-4">
                {/* Image */}
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-brand-border/80 flex-shrink-0">
                  <img
                    src={res.image}
                    alt={res.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=100&auto=format&fit=crop&q=80';
                    }}
                  />
                </div>
                {/* Details */}
                <div className="flex flex-col text-left">
                  <h3 className="font-serif font-bold text-white text-base md:text-lg hover:text-brand-red transition-colors">
                    <Link to={`/menu/${res.itemId}`}>{res.name}</Link>
                  </h3>
                  <span className="text-brand-textMuted text-xs font-semibold uppercase tracking-wider mt-1">
                    Held on {res.dateReserved}
                  </span>
                </div>
              </div>

              {/* Cancel Button */}
              <button
                onClick={() => handleCancelReservation(res.id, res.name)}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-brand-border hover:border-brand-red hover:bg-brand-red/10 text-brand-textMuted hover:text-brand-red text-sm font-semibold transition-all duration-300 cursor-pointer w-fit"
              >
                <FaTrash size={12} />
                <span>Cancel Reservation</span>
              </button>

            </div>
          ))}

          {/* Back link */}
          <Link
            to="/menu"
            className="inline-flex items-center gap-2 text-brand-textMuted hover:text-white mt-4 transition-colors text-sm font-medium w-fit"
          >
            <FaArrowLeft size={11} />
            <span>Back to Menu</span>
          </Link>
        </div>
      )}

    </div>
  );
}
