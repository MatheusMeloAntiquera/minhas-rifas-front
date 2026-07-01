import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { updateUser, deleteUser } from '../api/users';
import { ApiError } from '../api/client';
import { useUser } from '../context/UserContext';
import { Modal } from '../components/Modal';

export function Profile() {
  const { user, setUser, clearUser } = useUser();
  const navigate = useNavigate();

  const [name, setName] = useState(user?.name ?? '');
  const [email, setEmail] = useState(user?.email ?? '');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  if (!user) return null;

  async function handleSave(e: FormEvent) {
    e.preventDefault();
    if (!user) return;
    setError('');
    setSuccess('');
    setSaving(true);
    try {
      const updated = await updateUser(user.id, { name: name.trim(), email: email.trim() });
      setUser({ id: updated.id, name: updated.name, email: updated.email });
      setSuccess('Dados atualizados com sucesso.');
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Erro ao atualizar dados.');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!user) return;
    setDeleting(true);
    try {
      await deleteUser(user.id);
      clearUser();
      navigate('/');
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Erro ao excluir conta.');
      setDeleteOpen(false);
    } finally {
      setDeleting(false);
    }
  }

  function handleLogout() {
    clearUser();
    navigate('/');
  }

  return (
    <main className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Meu perfil</h1>
          <p className="page-subtitle">Usuário #{user.id}</p>
        </div>
        <button className="btn btn-secondary" onClick={handleLogout}>
          Sair
        </button>
      </div>

      <div className="card panel" style={{ maxWidth: 560, marginBottom: 20 }}>
        {error && <div className="alert alert-error" style={{ marginBottom: 16 }}>{error}</div>}
        {success && <div className="alert alert-success" style={{ marginBottom: 16 }}>{success}</div>}

        <form className="form" onSubmit={handleSave}>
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
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button className="btn btn-primary" disabled={saving}>
              {saving ? 'Salvando...' : 'Salvar alterações'}
            </button>
          </div>
        </form>
      </div>

      <div className="card panel" style={{ maxWidth: 560, borderColor: '#f3c8c8' }}>
        <h2 className="section-title" style={{ color: 'var(--danger)' }}>Zona de perigo</h2>
        <p style={{ color: 'var(--ink-500)', fontSize: '0.9rem', marginTop: 0 }}>
          Excluir sua conta é uma ação permanente e não pode ser desfeita.
        </p>
        <button className="btn btn-danger" onClick={() => setDeleteOpen(true)}>
          Excluir minha conta
        </button>
      </div>

      {deleteOpen && (
        <Modal title="Excluir conta" onClose={() => !deleting && setDeleteOpen(false)}>
          <p style={{ color: 'var(--ink-500)' }}>
            Tem certeza que deseja excluir a conta <strong>#{user.id}</strong>? Esta ação é permanente.
          </p>
          <div className="modal-actions">
            <button className="btn btn-secondary" onClick={() => setDeleteOpen(false)} disabled={deleting}>
              Cancelar
            </button>
            <button className="btn btn-danger" onClick={handleDelete} disabled={deleting}>
              {deleting ? 'Excluindo...' : 'Excluir conta'}
            </button>
          </div>
        </Modal>
      )}
    </main>
  );
}
