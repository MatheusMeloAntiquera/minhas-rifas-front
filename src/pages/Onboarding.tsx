import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { createUser } from '../api/users';
import { ApiError } from '../api/client';
import { useUser } from '../context/UserContext';

type Tab = 'create' | 'existing';

export function Onboarding() {
  const { setUser } = useUser();
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>('create');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [existingId, setExistingId] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleCreate(e: FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const user = await createUser({ name: name.trim(), email: email.trim() });
      setUser({ id: user.id, name: user.name, email: user.email });
      navigate('/rifas');
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Erro inesperado ao criar conta.');
    } finally {
      setLoading(false);
    }
  }

  function handleExisting(e: FormEvent) {
    e.preventDefault();
    setError('');
    const id = Number(existingId);
    if (!Number.isInteger(id) || id <= 0) {
      setError('Informe um ID de usuário válido.');
      return;
    }
    setUser({ id });
    navigate('/rifas');
  }

  return (
    <div className="auth-wrap">
      <div className="card auth-card">
        <div className="auth-logo">
          <img src="/favicon.svg" width={32} height={32} alt="" />
          Minhas Rifas
        </div>
        <p className="auth-sub">Crie e gerencie suas rifas em um só lugar.</p>

        <div className="tabs">
          <button
            className={`tab ${tab === 'create' ? 'active' : ''}`}
            onClick={() => {
              setTab('create');
              setError('');
            }}
          >
            Criar conta
          </button>
          <button
            className={`tab ${tab === 'existing' ? 'active' : ''}`}
            onClick={() => {
              setTab('existing');
              setError('');
            }}
          >
            Já tenho conta
          </button>
        </div>

        {error && <div className="alert alert-error" style={{ marginBottom: 16 }}>{error}</div>}

        {tab === 'create' ? (
          <form className="form" onSubmit={handleCreate}>
            <div className="field">
              <label htmlFor="name">Nome</label>
              <input
                id="name"
                className="input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Seu nome"
                required
              />
            </div>
            <div className="field">
              <label htmlFor="email">E-mail</label>
              <input
                id="email"
                type="email"
                className="input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="voce@exemplo.com"
                required
              />
            </div>
            <button className="btn btn-primary btn-block btn-lg" disabled={loading}>
              {loading ? 'Criando...' : 'Criar conta'}
            </button>
          </form>
        ) : (
          <form className="form" onSubmit={handleExisting}>
            <div className="field">
              <label htmlFor="uid">ID do usuário</label>
              <input
                id="uid"
                type="number"
                min={1}
                className="input"
                value={existingId}
                onChange={(e) => setExistingId(e.target.value)}
                placeholder="Ex.: 1"
                required
              />
              <span className="hint">
                A API não possui login. Informe o ID retornado quando sua conta foi criada.
              </span>
            </div>
            <button className="btn btn-primary btn-block btn-lg">Entrar</button>
          </form>
        )}
      </div>
    </div>
  );
}
