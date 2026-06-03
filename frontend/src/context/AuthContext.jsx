import React, { createContext, useContext, useState, useEffect } from 'react';
import { initKeycloak, login as kcLogin, logout as kcLogout, getToken } from '../services/auth';
import api from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    initKeycloak().then(({ authenticated, keycloak }) => {
      setAuthenticated(authenticated);
      if (authenticated && keycloak.token) {
        api.setToken(keycloak.token);
        // Refresh token periodically
        setInterval(() => {
          keycloak.updateToken(30).then((refreshed) => {
            if (refreshed) {
              api.setToken(keycloak.token);
            }
          });
        }, 60000);
      }
      setLoading(false);
    });
  }, []);

  const login = () => kcLogin();

  const logout = () => {
    setUser(null);
    setAuthenticated(false);
    api.setToken(null);
    kcLogout();
  };

  // Demo login for development without Keycloak
  const demoLogin = (token) => {
    api.setToken(token);
    setAuthenticated(true);
  };

  return (
    <AuthContext.Provider value={{ user, authenticated, loading, login, logout, demoLogin }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}
