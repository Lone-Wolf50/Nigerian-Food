import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    const saved = localStorage.getItem('huff_puff_auth');
    return saved ? JSON.parse(saved).isLoggedIn : false;
  });

  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('huff_puff_auth');
    return saved ? JSON.parse(saved).user : null;
  });

  useEffect(() => {
    localStorage.setItem('huff_puff_auth', JSON.stringify({ isLoggedIn, user }));
  }, [isLoggedIn, user]);

  const login = (email) => {
    setIsLoggedIn(true);
    setUser({ email, name: email.split('@')[0] });
  };

  const signup = (name, email) => {
    setIsLoggedIn(true);
    setUser({ name, email });
  };

  const logout = () => {
    setIsLoggedIn(false);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
