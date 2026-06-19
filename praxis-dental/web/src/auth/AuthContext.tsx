import { createContext, useContext, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { api, clearToken, getToken, setToken } from '../api/client';
import type { AuthUser, LoginResponse } from '../api/types';

const USER_KEY = 'praxis.user';

interface AuthState {
  user: AuthUser | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthState | undefined>(undefined);

function loadUser(): AuthUser | null {
  const raw = localStorage.getItem(USER_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as AuthUser;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(() => loadUser());

  const value = useMemo<AuthState>(() => {
    return {
      user,
      isAuthenticated: Boolean(user && getToken()),
      async login(email: string, password: string) {
        const res = await api.post<LoginResponse>(
          '/auth/login',
          { email, password },
          { anonymous: true },
        );
        setToken(res.token);
        // The API returns a flat payload; build the AuthUser the console works with.
        const u: AuthUser = {
          id: res.userId,
          name: res.displayName ?? res.email,
          email: res.email,
          role: res.role.toLowerCase() as AuthUser['role'],
        };
        localStorage.setItem(USER_KEY, JSON.stringify(u));
        setUser(u);
      },
      logout() {
        clearToken();
        localStorage.removeItem(USER_KEY);
        setUser(null);
      },
    };
  }, [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth(): AuthState {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
