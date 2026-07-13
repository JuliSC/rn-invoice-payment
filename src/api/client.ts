import axios from 'axios';

import { API_CONFIG } from './constants';

export interface ApiClient {
  post<TResponse, TBody>(path: string, body: TBody): Promise<TResponse>;
}

const api = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
});

export const createApiClient = (): ApiClient => ({
  async post(path, body) {
    const { data } = await api.post(path, body);
    return data;
  },
});
