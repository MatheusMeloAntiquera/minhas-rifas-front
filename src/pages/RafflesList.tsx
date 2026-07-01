import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { listRafflesByUser } from '../api/raffles';
import { ApiError } from '../api/client';
import { useUser } from '../context/UserContext';
import type { Raffle } from '../types';
import { Spinner, ErrorState, EmptyState } from '../components/ui';
import { PlusIcon, TrophyIcon, CalendarIcon } from '../components/icons';
import { formatCurrency, formatDate, isPast } from '../lib/format';

export function RafflesList() {
  const { user } = useUser();
  const navigate = useNavigate();
  const [raffles, setRaffles] = useState<Raffle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(
    (signal?: AbortSignal) => {
      if (!user) return;
      setLoading(true);
      setError('');
      listRafflesByUser(user.id, signal)
        .then((data) => setRaffles(data ?? []))
        .catch((err) => {
          if (err instanceof DOMException && err.name === 'AbortError') return;
          setError(err instanceof ApiError ? err.message : 'Erro ao carregar rifas.');
        })
        .finally(() => setLoading(false));
    },
    [user],
  );

  useEffect(() => {
    const ctrl = new AbortController();
    load(ctrl.signal);
    return () => ctrl.abort();
  }, [load]);

  return (
    <main className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Minhas rifas</h1>
          <p className="page-subtitle">Gerencie as rifas que você criou.</p>
        </div>
        <Link to="/rifas/nova" className="btn btn-primary">
          <PlusIcon width={18} height={18} /> Nova rifa
        </Link>
      </div>

      {loading ? (
        <Spinner label="Carregando rifas..." />
      ) : error ? (
        <ErrorState message={error} onRetry={() => load()} />
      ) : raffles.length === 0 ? (
        <EmptyState
          icon={<TrophyIcon width={28} height={28} />}
          title="Nenhuma rifa ainda"
          description="Crie sua primeira rifa para começar a vender tickets."
          action={
            <Link to="/rifas/nova" className="btn btn-primary">
              <PlusIcon width={18} height={18} /> Criar rifa
            </Link>
          }
        />
      ) : (
        <div className="grid">
          {raffles.map((raffle) => {
            const closed = isPast(raffle.draw_date);
            return (
              <article
                key={raffle.id}
                className="card raffle-card"
                onClick={() => navigate(`/rifas/${raffle.id}`)}
              >
                <div className="raffle-card-banner">
                  <span className="ticket-price">{formatCurrency(raffle.value_ticket)}</span>
                </div>
                <div className="raffle-card-body">
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <span className={`badge ${closed ? 'badge-closed' : 'badge-open'}`}>
                      {closed ? 'Encerrada' : 'Aberta'}
                    </span>
                  </div>
                  <h2 className="raffle-card-title">{raffle.title}</h2>
                  <p className="raffle-card-desc">{raffle.description}</p>
                  <div className="raffle-card-meta">
                    <span>
                      <CalendarIcon width={13} height={13} style={{ verticalAlign: '-2px' }} />{' '}
                      Sorteio {formatDate(raffle.draw_date)}
                    </span>
                    <span>#{raffle.id}</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </main>
  );
}
