import { Navigate, Route, Routes } from 'react-router-dom';
import { useUser } from './context/UserContext';
import { Layout } from './components/Layout';
import { Onboarding } from './pages/Onboarding';
import { RafflesList } from './pages/RafflesList';
import { RaffleDetail } from './pages/RaffleDetail';
import { CreateRaffle } from './pages/CreateRaffle';
import { MyTickets } from './pages/MyTickets';
import { Profile } from './pages/Profile';

// Protege as rotas que dependem de um usuário atual definido.
function RequireUser({ children }: { children: JSX.Element }) {
  const { user } = useUser();
  return user ? children : <Navigate to="/" replace />;
}

export default function App() {
  const { user } = useUser();

  return (
    <Routes>
      {/* Onboarding: se já houver usuário, vai direto para as rifas. */}
      <Route
        path="/"
        element={user ? <Navigate to="/rifas" replace /> : <Onboarding />}
      />

      <Route
        element={
          <RequireUser>
            <Layout />
          </RequireUser>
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
