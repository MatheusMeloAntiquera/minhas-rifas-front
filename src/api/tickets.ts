import { api } from './client';
import type { Ticket, TicketInput } from '../types';

// POST /tickets
export const createTicket = (input: TicketInput) =>
  api.post<Ticket>('/tickets', input);

// GET /users/{id}/tickets  (aceita query opcional ?raffle_id=)
export const listTicketsByUser = (
  userId: number,
  raffleId?: number,
  signal?: AbortSignal,
) => {
  const query = raffleId ? `?raffle_id=${raffleId}` : '';
  return api.get<Ticket[]>(`/users/${userId}/tickets${query}`, signal);
};
