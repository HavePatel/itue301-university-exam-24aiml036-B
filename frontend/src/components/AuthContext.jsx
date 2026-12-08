import { createContext, useCallback, useContext, useState } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [session, setSession] = useState(() => { try { return JSON.parse(localStorage.getItem('swiftparcel-session')) || {}; } catch { return {}; } });
  const { customer = null, token = null, role = null } = session;

  const login = useCallback((userData) => {
    const next = { customer: userData.name || userData.email, token: userData.token, role: userData.role };
    localStorage.setItem('swiftparcel-session', JSON.stringify(next)); setSession(next);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('swiftparcel-session'); setSession({});
  }, []);

  return (
    <AuthContext.Provider value={{ customer, token, role, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
