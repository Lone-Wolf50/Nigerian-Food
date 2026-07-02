import React, { createContext, useContext, useReducer, useEffect } from 'react';

const ReservationContext = createContext(null);

const RESERVATIONS_STORAGE_KEY = 'huff_puff_reservations';
const LAST_RESERVATION_KEY = 'huff_puff_last_reservation';

const initialState = {
  reservations: JSON.parse(localStorage.getItem(RESERVATIONS_STORAGE_KEY)) || [],
  lastReservation: JSON.parse(localStorage.getItem(LAST_RESERVATION_KEY)) || null,
  previouslyCancelled: null,
};

function reservationReducer(state, action) {
  switch (action.type) {
    case 'ADD_RESERVATION': {
      const alreadyReserved = state.reservations.some(
        (res) => res.itemId === action.payload.itemId
      );
      if (alreadyReserved) return state; // Only 1 reservation per item allowed

      const newReservations = [...state.reservations, action.payload];
      return {
        ...state,
        reservations: newReservations,
        lastReservation: action.payload,
      };
    }

    case 'CANCEL_RESERVATION': {
      const reservationToCancel = state.reservations.find((res) => res.id === action.payload);
      if (!reservationToCancel) return state;

      const newReservations = state.reservations.filter((res) => res.id !== action.payload);
      return {
        ...state,
        reservations: newReservations,
        previouslyCancelled: reservationToCancel,
      };
    }

    case 'UNDO_CANCEL': {
      if (!state.previouslyCancelled) return state;
      const alreadyReserved = state.reservations.some(
        (res) => res.itemId === state.previouslyCancelled.itemId
      );

      let newReservations = state.reservations;
      if (!alreadyReserved) {
        newReservations = [...state.reservations, state.previouslyCancelled];
      }

      return {
        ...state,
        reservations: newReservations,
        previouslyCancelled: null,
      };
    }

    case 'SET_LAST_RESERVATION': {
      return { ...state, lastReservation: action.payload };
    }

    default:
      return state;
  }
}

export function ReservationProvider({ children }) {
  const [state, dispatch] = useReducer(reservationReducer, initialState);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem(RESERVATIONS_STORAGE_KEY, JSON.stringify(state.reservations));
  }, [state.reservations]);

  useEffect(() => {
    if (state.lastReservation) {
      localStorage.setItem(LAST_RESERVATION_KEY, JSON.stringify(state.lastReservation));
    } else {
      localStorage.removeItem(LAST_RESERVATION_KEY);
    }
  }, [state.lastReservation]);

  const isItemReserved = (itemId) => {
    return state.reservations.some((res) => res.itemId === itemId);
  };

  return (
    <ReservationContext.Provider
      value={{
        reservations: state.reservations,
        lastReservation: state.lastReservation,
        isItemReserved,
        dispatch,
      }}
    >
      {children}
    </ReservationContext.Provider>
  );
}

export function useReservations() {
  const context = useContext(ReservationContext);
  if (!context) {
    throw new Error('useReservations must be used within a ReservationProvider');
  }
  return context;
}
