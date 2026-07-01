import { api } from './client';
import type { User, UserInput } from '../types';

// POST /users
export const createUser = (input: UserInput) => api.post<User>('/users', input);

// PUT /users/{id}
export const updateUser = (id: number, input: UserInput) =>
  api.put<User>(`/users/${id}`, input);

// DELETE /users/{id}
export const deleteUser = (id: number) => api.del(`/users/${id}`);
