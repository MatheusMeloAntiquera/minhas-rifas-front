import { Link } from 'react-router-dom';
import { UserProfile } from '@clerk/clerk-react';
import { ArrowLeftIcon } from '../components/icons';

// O perfil é gerenciado pelo Clerk: editar dados, senha, contas conectadas e
// excluir a conta. A exclusão dispara o webhook `user.deleted` na API, que
// remove as rifas/tickets do usuário em cascata.
export function Profile() {
  return (
    <main className="page">
      <Link to="/rifas" className="link-back">
        <ArrowLeftIcon width={16} height={16} /> Voltar para rifas
      </Link>

      <div className="page-header">
        <div>
          <h1 className="page-title">Meu perfil</h1>
          <p className="page-subtitle">Gerencie seus dados e sua conta.</p>
        </div>
      </div>

      <UserProfile routing="hash" />
    </main>
  );
}
