import { api } from './client';
import type { Ticket, TicketInput } from '../types';

// POST /tickets  (o user_id vem do token de sessão)
export const createTicket = (input: TicketInput) =>
  api.post<Ticket>('/tickets', input);

// GET /tickets  (tickets do usuário autenticado; aceita query opcional ?raffle_id=)
export const listTickets = (raffleId?: number, signal?: AbortSignal) => {
  const query = raffleId ? `?raffle_id=${raffleId}` : '';
  return api.get<Ticket[]>(`/tickets${query}`, signal);
};
