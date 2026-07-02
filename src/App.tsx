import { Navigate, Route, Routes } from 'react-router-dom';
import {
  SignedIn,
  SignedOut,
  SignIn,
  SignUp,
  useAuth,
} from '@clerk/clerk-react';
import { Layout } from './components/Layout';
import { RafflesList } from './pages/RafflesList';
import { RaffleDetail } from './pages/RaffleDetail';
import { CreateRaffle } from './pages/CreateRaffle';
import { MyTickets } from './pages/MyTickets';
import { Profile } from './pages/Profile';
import { Spinner } from './components/ui';

// Exige sessão do Clerk; sem ela, manda para a tela de login.
function RequireAuth({ children }: { children: JSX.Element }) {
  return (
    <>
      <SignedIn>{children}</SignedIn>
      <SignedOut>
        <Navigate to="/entrar" replace />
      </SignedOut>
    </>
  );
}

// Rotas públicas de auth: se já estiver logado, vai direto para as rifas.
function RedirectIfSignedIn({ children }: { children: JSX.Element }) {
  return (
    <>
      <SignedIn>
        <Navigate to="/rifas" replace />
      </SignedIn>
      <SignedOut>{children}</SignedOut>
    </>
  );
}

export default function App() {
  const { isLoaded } = useAuth();

  // Evita "flicker" enquanto o Clerk resolve o estado da sessão.
  if (!isLoaded) {
    return (
      <div className="auth-wrap">
        <Spinner label="Carregando..." />
      </div>
    );
  }

  return (
    <Routes>
      {/* Login e cadastro usam os componentes prontos do Clerk (e-mail+senha e
          Google). O catch-all (/*) cobre os passos internos do fluxo. */}
      <Route
        path="/entrar/*"
        element={
          <RedirectIfSignedIn>
            <div className="auth-wrap">
              <SignIn
                routing="path"
                path="/entrar"
                signUpUrl="/cadastro"
                forceRedirectUrl="/rifas"
              />
            </div>
          </RedirectIfSignedIn>
        }
      />
      <Route
        path="/cadastro/*"
        element={
          <RedirectIfSignedIn>
            <div className="auth-wrap">
              <SignUp
                routing="path"
                path="/cadastro"
                signInUrl="/entrar"
                forceRedirectUrl="/rifas"
              />
            </div>
          </RedirectIfSignedIn>
        }
      />

      {/* Raiz: decide o destino conforme o estado de autenticação. */}
      <Route
        path="/"
        element={
          <>
            <SignedIn>
              <Navigate to="/rifas" replace />
            </SignedIn>
            <SignedOut>
              <Navigate to="/entrar" replace />
            </SignedOut>
          </>
        }
      />

      {/* Rotas protegidas. */}
      <Route
        element={
          <RequireAuth>
            <Layout />
          </RequireAuth>
        }
      >
        <Route path="/rifas" element={<RafflesList />} />
        <Route path="/rifas/nova" element={<CreateRaffle />} />
        <Route path="/rifas/:raffleId" element={<RaffleDetail />} />
        <Route path="/tickets" element={<MyTickets />} />
        <Route path="/perfil" element={<Profile />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
