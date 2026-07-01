import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { listTicketsByUser } from '../api/tickets';
import { listRafflesByUser } from '../api/raffles';
import { ApiError } from '../api/client';
import { useUser } from '../context/UserContext';
import type { Raffle, Ticket } from '../types';
import { Spinner, ErrorState, EmptyState } from '../components/ui';
import { TicketIcon } from '../components/icons';
import { formatCurrency, formatDateTime } from '../lib/format';

export function MyTickets() {
  const { user } = useUser();
  const [searchParams, setSearchParams] = useSearchParams();
  const raffleFilter = searchParams.get('raffle_id') ?? '';

  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [raffles, setRaffles] = useState<Raffle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Mapa raffle_id -> rifa, para exibir título e valor de cada ticket.
  const raffleMap = useMemo(() => {
    const map = new Map<number, Raffle>();
    raffles.forEach((r) => map.set(r.id, r));
    return map;
  }, [raffles]);

  // Carrega as rifas do usuário uma vez (para o filtro e para os títulos).
  useEffect(() => {
    if (!user) return;
    const ctrl = new AbortController();
    listRafflesByUser(user.id, ctrl.signal)
      .then((data) => setRaffles(data ?? []))
      .catch(() => {
        /* filtro/títulos são complementares; ignoramos falhas aqui */
      });
    return () => ctrl.abort();
  }, [user]);

  const load = useCallback(
    (signal?: AbortSignal) => {
      if (!user) return;
      setLoading(true);
      setError('');
      const raffleId = raffleFilter ? Number(raffleFilter) : undefined;
      listTicketsByUser(user.id, raffleId, signal)
        .then((data) => setTickets(data ?? []))
        .catch((err) => {
          if (err instanceof DOMException && err.name === 'AbortError') return;
          setError(err instanceof ApiError ? err.message : 'Erro ao carregar tickets.');
        })
        .finally(() => setLoading(false));
    },
    [user, raffleFilter],
  );

  useEffect(() => {
    const ctrl = new AbortController();
    load(ctrl.signal);
    return () => ctrl.abort();
  }, [load]);

  function onFilterChange(value: string) {
    const next = new URLSearchParams(searchParams);
    if (value) next.set('raffle_id', value);
    else next.delete('raffle_id');
    setSearchParams(next, { replace: true });
  }

  const totalSpent = tickets.reduce((sum, t) => {
    const r = raffleMap.get(t.raffle_id);
    return sum + (r?.value_ticket ?? 0);
  }, 0);

  return (
    <main className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Meus tickets</h1>
          <p className="page-subtitle">Tickets que você comprou.</p>
        </div>
      </div>

      <div className="toolbar">
        <label htmlFor="filter" style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--ink-700)' }}>
          Filtrar por rifa:
        </label>
        <select
          id="filter"
          className="select"
          value={raffleFilter}
          onChange={(e) => onFilterChange(e.target.value)}
        >
          <option value="">Todas as rifas</option>
          {raffles.map((r) => (
            <option key={r.id} value={r.id}>
              {r.title}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <Spinner label="Carregando tickets..." />
      ) : error ? (
        <ErrorState message={error} onRetry={() => load()} />
      ) : tickets.length === 0 ? (
        <EmptyState
          icon={<TicketIcon width={28} height={28} />}
          title="Nenhum ticket encontrado"
          description={
            raffleFilter
              ? 'Você ainda não comprou tickets desta rifa.'
              : 'Compre um ticket em alguma rifa para vê-lo aqui.'
          }
          action={
            <Link to="/rifas" className="btn btn-primary">
              Ver rifas
            </Link>
          }
        />
      ) : (
        <div className="card" style={{ overflow: 'hidden' }}>
          <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
            <span><strong>{tickets.length}</strong> ticket(s)</span>
            {totalSpent > 0 && (
              <span style={{ color: 'var(--ink-500)' }}>
                Total: <strong style={{ color: 'var(--brand-700)' }}>{formatCurrency(totalSpent)}</strong>
              </span>
            )}
          </div>
          <table className="table">
            <thead>
              <tr>
                <th>Ticket</th>
                <th>Rifa</th>
                <th>Valor</th>
                <th>Comprado em</th>
              </tr>
            </thead>
            <tbody>
              {tickets.map((t) => {
                const r = raffleMap.get(t.raffle_id);
                return (
                  <tr key={t.id}>
                    <td>#{t.id}</td>
                    <td>
                      {r ? (
                        <Link to={`/rifas/${r.id}`}>{r.title}</Link>
                      ) : (
                        `Rifa #${t.raffle_id}`
                      )}
                    </td>
                    <td>{r ? formatCurrency(r.value_ticket) : '—'}</td>
                    <td>{formatDateTime(t.created_at)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}
