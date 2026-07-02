import { useEffect } from 'react';
import { useAuth } from '@clerk/clerk-react';
import { setTokenGetter } from '../api/client';

// Conecta o cliente HTTP (módulo simples, sem React) ao Clerk: registra um getter
// que devolve o token de sessão atual sob demanda. O token é de vida curta e o
// Clerk o renova automaticamente — nada é persistido pela aplicação.
export function ClerkTokenBridge({ children }: { children: React.ReactNode }) {
  const { getToken } = useAuth();

  useEffect(() => {
    setTokenGetter(() => getToken());
    return () => setTokenGetter(null);
  }, [getToken]);

  return <>{children}</>;
}
