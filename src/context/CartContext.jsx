import React, { createContext, useContext, useReducer, useEffect } from 'react';

const CartContext = createContext(null);

const CART_STORAGE_KEY = 'huff_puff_cart';
const LAST_ORDER_KEY = 'huff_puff_last_order';

const initialState = {
  items: JSON.parse(localStorage.getItem(CART_STORAGE_KEY)) || [],
  lastOrder: JSON.parse(localStorage.getItem(LAST_ORDER_KEY)) || null,
  previouslyRemoved: null,
};

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existingItemIndex = state.items.findIndex(
        (item) => item.id === action.payload.id
      );

      let newItems;
      if (existingItemIndex > -1) {
        newItems = state.items.map((item, idx) =>
          idx === existingItemIndex
            ? { ...item, qty: item.qty + (action.payload.qty || 1) }
            : item
        );
      } else {
        newItems = [...state.items, { ...action.payload, qty: action.payload.qty || 1 }];
      }

      return { ...state, items: newItems };
    }

    case 'REMOVE_ITEM': {
      const itemToRemove = state.items.find((item) => item.id === action.payload);
      if (!itemToRemove) return state;

      const newItems = state.items.filter((item) => item.id !== action.payload);
      return {
        ...state,
        items: newItems,
        previouslyRemoved: itemToRemove,
      };
    }

    case 'UNDO_REMOVE': {
      if (!state.previouslyRemoved) return state;
      const alreadyExists = state.items.some((item) => item.id === state.previouslyRemoved.id);
      
      let newItems;
      if (alreadyExists) {
        // If it was somehow added again, just increment quantity
        newItems = state.items.map((item) =>
          item.id === state.previouslyRemoved.id
            ? { ...item, qty: item.qty + state.previouslyRemoved.qty }
            : item
        );
      } else {
        newItems = [...state.items, state.previouslyRemoved];
      }

      return {
        ...state,
        items: newItems,
        previouslyRemoved: null,
      };
    }

    case 'UPDATE_QTY': {
      const newItems = state.items.map((item) =>
        item.id === action.payload.id
          ? { ...item, qty: Math.max(1, action.payload.qty) }
          : item
      );
      return { ...state, items: newItems };
    }

    case 'CLEAR_CART': {
      return { ...state, items: [] };
    }

    case 'SET_LAST_ORDER': {
      return { ...state, lastOrder: action.payload };
    }

    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // Sync cart items to localStorage
  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.items));
  }, [state.items]);

  // Sync last order to localStorage
  useEffect(() => {
    if (state.lastOrder) {
      localStorage.setItem(LAST_ORDER_KEY, JSON.stringify(state.lastOrder));
    } else {
      localStorage.removeItem(LAST_ORDER_KEY);
    }
  }, [state.lastOrder]);

  const cartCount = state.items.reduce((total, item) => total + item.qty, 0);
  const cartTotal = state.items.reduce((total, item) => total + item.price * item.qty, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems: state.items,
        lastOrder: state.lastOrder,
        cartCount,
        cartTotal,
        dispatch,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
