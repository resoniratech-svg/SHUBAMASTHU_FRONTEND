import { createContext, useContext, useMemo, useState } from 'react';
import { getDbSnapshot, updateUserProfile } from '../../services/mockStore';

const AUTH_KEY = 'shubamasthu_demo_session';

function loadSession() {
  try {
    const raw = sessionStorage.getItem(AUTH_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

const AuthContext = createContext({
  user: null,
  isAuthenticated: false,
  isAdmin: false,
  login: () => {},
  loginAsDemoCustomer: () => {},
  loginAsDemoAdmin: () => {},
  updateProfile: () => {},
  logout: () => {},
});

export function AuthProvider({ children }) {
  const [user, setUser] = useState(loadSession);

  const persistUser = (nextUser) => {
    setUser(nextUser);
    try {
      if (nextUser) {
        sessionStorage.setItem(AUTH_KEY, JSON.stringify(nextUser));
      } else {
        sessionStorage.removeItem(AUTH_KEY);
      }
    } catch {
      // ignore storage errors
    }
  };

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isAdmin: user?.role === 'admin',
      login: (nextUser) => persistUser(nextUser),
      loginAsDemoCustomer: () => {
        const cust = getDbSnapshot().users.find((u) => u.role === 'customer');
        if (cust) persistUser(cust);
        return cust;
      },
      loginAsDemoAdmin: () => {
        const adm = getDbSnapshot().users.find((u) => u.role === 'admin');
        if (adm) persistUser(adm);
        return adm;
      },
      updateProfile: (patch) => {
        if (!user) return;
        const nextUser = { ...user, ...patch };
        updateUserProfile(user.id, patch);
        persistUser(nextUser);
      },
      logout: () => persistUser(null),
    }),
    [user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
