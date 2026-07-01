// Tipos espelhando os modelos de domínio da minhas-rifas-api.

export interface User {
  id: number;
  name: string;
  email: string;
  created_at: string;
  updated_at: string;
}

export interface Raffle {
  id: number;
  title: string;
  description: string;
  value_ticket: number;
  user_id: number;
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
  user_id: number;
  raffle_id: number;
  created_at: string;
  updated_at: string;
}

// Payloads de entrada dos endpoints.
export interface UserInput {
  name: string;
  email: string;
}

export interface RaffleInput {
  title: string;
  description: string;
  value_ticket: number;
  user_id: number;
  draw_date: string; // ISO 8601
}

export interface TicketInput {
  user_id: number;
  raffle_id: number;
}
