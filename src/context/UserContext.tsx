import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { User } from '../types';

const STORAGE_KEY = 'minhas-rifas:user';

// A API não possui autenticação nem endpoint para listar/buscar usuários.
// Por isso o "usuário atual" é mantido no localStorage: ele é definido ao
// criar uma conta (POST /users) ou ao informar um ID existente.
export type StoredUser = Pick<User, 'id'> & Partial<Pick<User, 'name' | 'email'>>;

interface UserContextValue {
  user: StoredUser | null;
  setUser: (user: StoredUser) => void;
  clearUser: () => void;
}

const UserContext = createContext<UserContextValue | undefined>(undefined);

function readInitial(): StoredUser | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredUser;
    if (typeof parsed?.id === 'number') return parsed;
    return null;
  } catch {
    return null;
  }
}

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUserState] = useState<StoredUser | null>(readInitial);

  useEffect(() => {
    if (user) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [user]);

  const setUser = useCallback((next: StoredUser) => setUserState(next), []);
  const clearUser = useCallback(() => setUserState(null), []);

  const value = useMemo(
    () => ({ user, setUser, clearUser }),
    [user, setUser, clearUser],
  );

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

export function useUser(): UserContextValue {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error('useUser precisa estar dentro de UserProvider');
  return ctx;
}
