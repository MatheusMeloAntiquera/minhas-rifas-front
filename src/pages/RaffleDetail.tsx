import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useUser } from '@clerk/clerk-react';
import { getRaffle } from '../api/raffles';
import { createTicket } from '../api/tickets';
import { ApiError } from '../api/client';
import type { RaffleDetail as RaffleDetailType } from '../types';
import { Spinner, ErrorState } from '../components/ui';
import { Modal } from '../components/Modal';
import { ArrowLeftIcon, CheckIcon, TicketIcon } from '../components/icons';
import { formatCurrency, formatDateTime, isPast } from '../lib/format';

export function RaffleDetail() {
  const { raffleId } = useParams();
  const { user } = useUser();
  const navigate = useNavigate();
  const currentUserId = user?.id;

  const [raffle, setRaffle] = useState<RaffleDetailType | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [buying, setBuying] = useState(false);
  const [buyError, setBuyError] = useState('');
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [justBought, setJustBought] = useState(false);

  const id = Number(raffleId);

  const load = useCallback(
    (signal?: AbortSignal) => {
      if (!Number.isInteger(id)) return;
      setLoading(true);
      setError('');
      getRaffle(id, signal)
        .then(setRaffle)
        .catch((err) => {
          if (err instanceof DOMException && err.name === 'AbortError') return;
          setError(err instanceof ApiError ? err.message : 'Erro ao carregar a rifa.');
        })
        .finally(() => setLoading(false));
    },
    [id],
  );

  useEffect(() => {
    const ctrl = new AbortController();
    load(ctrl.signal);
    return () => ctrl.abort();
  }, [load]);

  async function handleBuy() {
    if (!raffle) return;
    setBuying(true);
    setBuyError('');
    try {
      await createTicket({ raffle_id: raffle.id });
      setConfirmOpen(false);
      setJustBought(true);
      load(); // recarrega tickets_sold
    } catch (err) {
      setBuyError(err instanceof ApiError ? err.message : 'Erro ao comprar ticket.');
    } finally {
      setBuying(false);
    }
  }

  if (loading) return <main className="page"><Spinner label="Carregando rifa..." /></main>;
  if (error || !raffle)
    return (
      <main className="page">
        <ErrorState message={error || 'Rifa não encontrada.'} onRetry={() => load()} />
      </main>
    );

  const closed = isPast(raffle.draw_date);
  const revenue = raffle.tickets_sold * raffle.value_ticket;

  return (
    <main className="page">
      <Link to="/rifas" className="link-back">
        <ArrowLeftIcon width={16} height={16} /> Voltar para rifas
      </Link>

      <section className="detail-hero">
        <span className={`badge ${closed ? 'badge-closed' : 'badge-open'}`} style={{ marginBottom: 12 }}>
          {closed ? 'Encerrada' : 'Aberta'}
        </span>
        <h1>{raffle.title}</h1>
        <p>{raffle.description}</p>
      </section>

      <div className="stat-row">
        <div className="card stat">
          <div className="stat-label">Valor do ticket</div>
          <div className="stat-value">{formatCurrency(raffle.value_ticket)}</div>
        </div>
        <div className="card stat">
          <div className="stat-label">Tickets vendidos</div>
          <div className="stat-value">{raffle.tickets_sold}</div>
        </div>
        <div className="card stat">
          <div className="stat-label">Arrecadação</div>
          <div className="stat-value">{formatCurrency(revenue)}</div>
        </div>
      </div>

      <div className="detail-grid">
        <div className="card panel">
          <h2 className="section-title">Detalhes</h2>
          <ul className="info-list">
            <li><span className="k">Data do sorteio</span><span className="v">{formatDateTime(raffle.draw_date)}</span></li>
            <li><span className="k">Criada em</span><span className="v">{formatDateTime(raffle.created_at)}</span></li>
            <li><span className="k">Última atualização</span><span className="v">{formatDateTime(raffle.updated_at)}</span></li>
            <li><span className="k">Organizador</span><span className="v">{raffle.user_id === currentUserId ? 'Você' : 'Outro usuário'}</span></li>
            <li><span className="k">ID da rifa</span><span className="v">#{raffle.id}</span></li>
          </ul>
        </div>

        <div className="card panel">
          <h2 className="section-title">Participar</h2>
          <p style={{ color: 'var(--ink-500)', fontSize: '0.9rem', marginTop: 0 }}>
            Compre um ticket desta rifa por {formatCurrency(raffle.value_ticket)}.
          </p>

          {justBought && (
            <div className="alert alert-success" style={{ marginBottom: 14, display: 'flex', gap: 8, alignItems: 'center' }}>
              <CheckIcon width={16} height={16} /> Ticket comprado com sucesso!
            </div>
          )}
          {buyError && <div className="alert alert-error" style={{ marginBottom: 14 }}>{buyError}</div>}

          <button
            className="btn btn-primary btn-block btn-lg"
            disabled={closed}
            onClick={() => {
              setJustBought(false);
              setBuyError('');
              setConfirmOpen(true);
            }}
          >
            <TicketIcon width={18} height={18} />
            {closed ? 'Rifa encerrada' : 'Comprar ticket'}
          </button>

          <div className="divider" />
          <button
            className="btn btn-ghost btn-block"
            onClick={() => navigate(`/tickets?raffle_id=${raffle.id}`)}
          >
            Ver meus tickets desta rifa
          </button>
        </div>
      </div>

      {confirmOpen && (
        <Modal title="Confirmar compra" onClose={() => !buying && setConfirmOpen(false)}>
          <p style={{ color: 'var(--ink-500)' }}>
            Você está comprando <strong>1 ticket</strong> da rifa{' '}
            <strong>{raffle.title}</strong> por{' '}
            <strong>{formatCurrency(raffle.value_ticket)}</strong>.
          </p>
          <div className="modal-actions">
            <button className="btn btn-secondary" onClick={() => setConfirmOpen(false)} disabled={buying}>
              Cancelar
            </button>
            <button className="btn btn-primary" onClick={handleBuy} disabled={buying}>
              {buying ? 'Comprando...' : 'Confirmar'}
            </button>
          </div>
        </Modal>
      )}
    </main>
  );
}
