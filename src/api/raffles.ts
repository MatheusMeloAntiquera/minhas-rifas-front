import { api } from './client';
import type { Raffle, RaffleDetail, RaffleInput } from '../types';

// POST /raffles
export const createRaffle = (input: RaffleInput) =>
  api.post<Raffle>('/raffles', input);

// GET /users/{id}/raffles
export const listRafflesByUser = (userId: number, signal?: AbortSignal) =>
  api.get<Raffle[]>(`/users/${userId}/raffles`, signal);

// GET /users/{id}/raffles/{raffle_id}
export const getRaffle = (userId: number, raffleId: number, signal?: AbortSignal) =>
  api.get<RaffleDetail>(`/users/${userId}/raffles/${raffleId}`, signal);
