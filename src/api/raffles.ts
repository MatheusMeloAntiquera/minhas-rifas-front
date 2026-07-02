import { api } from './client';
import type { Raffle, RaffleDetail, RaffleInput } from '../types';

// POST /raffles  (o user_id vem do token de sessão)
export const createRaffle = (input: RaffleInput) =>
  api.post<Raffle>('/raffles', input);

// GET /raffles  (rifas do usuário autenticado)
export const listRaffles = (signal?: AbortSignal) =>
  api.get<Raffle[]>('/raffles', signal);

// GET /raffles/{raffle_id}
export const getRaffle = (raffleId: number, signal?: AbortSignal) =>
  api.get<RaffleDetail>(`/raffles/${raffleId}`, signal);
