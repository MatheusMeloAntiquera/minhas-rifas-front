// Tipos espelhando os modelos de domínio da minhas-rifas-api.
// A identidade do usuário é gerenciada pelo Clerk; `user_id` é o id (subject)
// do Clerk, uma string (ex.: "user_2ab...").

export interface Raffle {
  id: number;
  title: string;
  description: string;
  value_ticket: number;
  user_id: string;
  draw_date: string;
  created_at: string;
  updated_at: string;
}

// Resposta do endpoint de detalhe da rifa (GetResponse): rifa + tickets_sold.
export interface RaffleDetail extends Raffle {
  tickets_sold: number;
}

export interface Ticket {
  id: number;
  user_id: string;
  raffle_id: number;
  created_at: string;
  updated_at: string;
}

// Payloads de entrada dos endpoints. O `user_id` não é mais enviado: a API o
// deriva do token de sessão do Clerk (Authorization: Bearer).
export interface RaffleInput {
  title: string;
  description: string;
  value_ticket: number;
  draw_date: string; // ISO 8601
}

export interface TicketInput {
  raffle_id: number;
}
