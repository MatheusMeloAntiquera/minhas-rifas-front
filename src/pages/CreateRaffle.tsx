import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createRaffle } from '../api/raffles';
import { ApiError } from '../api/client';
import { useUser } from '../context/UserContext';
import { ArrowLeftIcon } from '../components/icons';

export function CreateRaffle() {
  const { user } = useUser();
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [valueTicket, setValueTicket] = useState('');
  const [drawDate, setDrawDate] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!user) return;
    setError('');

    const value = Number(valueTicket);
    if (!(value > 0)) {
      setError('O valor do ticket deve ser maior que zero.');
      return;
    }
    if (!drawDate) {
      setError('Informe a data do sorteio.');
      return;
    }

    setLoading(true);
    try {
      const raffle = await createRaffle({
        title: title.trim(),
        description: description.trim(),
        value_ticket: value,
        user_id: user.id,
        // Converte "datetime-local" para ISO 8601 (RFC3339) esperado pela API.
        draw_date: new Date(drawDate).toISOString(),
      });
      navigate(`/rifas/${raffle.id}`);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Erro ao criar rifa.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="page">
      <Link to="/rifas" className="link-back">
        <ArrowLeftIcon width={16} height={16} /> Voltar para rifas
      </Link>

      <div className="page-header">
        <div>
          <h1 className="page-title">Nova rifa</h1>
          <p className="page-subtitle">Preencha os dados para publicar sua rifa.</p>
        </div>
      </div>

      <div className="card panel" style={{ maxWidth: 620 }}>
        {error && <div className="alert alert-error" style={{ marginBottom: 18 }}>{error}</div>}

        <form className="form" onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="title">Título</label>
            <input
              id="title"
              className="input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ex.: Rifa do PlayStation 5"
              required
            />
          </div>

          <div className="field">
            <label htmlFor="desc">Descrição</label>
            <textarea
              id="desc"
              className="textarea"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Descreva o prêmio e as regras da rifa"
              required
            />
          </div>

          <div className="field-row">
            <div className="field">
              <label htmlFor="value">Valor do ticket (R$)</label>
              <input
                id="value"
                type="number"
                min="0.01"
                step="0.01"
                className="input"
                value={valueTicket}
                onChange={(e) => setValueTicket(e.target.value)}
                placeholder="10.00"
                required
              />
            </div>
            <div className="field">
              <label htmlFor="draw">Data do sorteio</label>
              <input
                id="draw"
                type="datetime-local"
                className="input"
                value={drawDate}
                onChange={(e) => setDrawDate(e.target.value)}
                required
              />
            </div>
          </div>

          <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
            <Link to="/rifas" className="btn btn-secondary">
              Cancelar
            </Link>
            <button className="btn btn-primary" disabled={loading}>
              {loading ? 'Publicando...' : 'Publicar rifa'}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
