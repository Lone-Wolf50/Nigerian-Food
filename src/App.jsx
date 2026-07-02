import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Providers
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { ReservationProvider } from './context/ReservationContext';
import { ToastProvider } from './context/ToastContext';

// Layout
import Layout from './components/Layout/Layout';
import ScrollToTop from './components/Shared/ScrollToTop';

// Pages
import Home from './pages/Home';
import Menu from './pages/Menu';
import ItemDetail from './pages/ItemDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderConfirmation from './pages/OrderConfirmation';
import ReservationConfirmation from './pages/ReservationConfirmation';
import MyReservations from './pages/MyReservations';
import SignUp from './pages/SignUp';
import Login from './pages/Login';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import About from './pages/About';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AuthProvider>
        <CartProvider>
          <ReservationProvider>
            <ToastProvider>
              <Routes>
                <Route element={<Layout />}>
                  {/* Public Core Flows */}
                  <Route path="/" element={<Home />} />
                  <Route path="/menu" element={<Menu />} />
                  <Route path="/menu/:itemId" element={<ItemDetail />} />
                  
                  {/* Cart / Checkout */}
                  <Route path="/cart" element={<Cart />} />
                  <Route path="/checkout" element={<Checkout />} />
                  <Route path="/order-confirmation" element={<OrderConfirmation />} />
                  
                  {/* Reservation */}
                  <Route path="/reservations" element={<MyReservations />} />
                  <Route path="/reservation-confirmation" element={<ReservationConfirmation />} />
                  
                  {/* Auth Flows */}
                  <Route path="/signup" element={<SignUp />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/forgot-password" element={<ForgotPassword />} />
                  <Route path="/reset-password" element={<ResetPassword />} />
                  
                  {/* Static Content Pages */}
                  <Route path="/about" element={<About />} />
                  <Route path="/contact" element={<Contact />} />
                  
                  {/* Catch-all 404 */}
                  <Route path="*" element={<NotFound />} />
                </Route>
              </Routes>
            </ToastProvider>
          </ReservationProvider>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
