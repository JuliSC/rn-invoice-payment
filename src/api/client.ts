import axios from 'axios';
import AxiosMockAdapter from 'axios-mock-adapter';

import { axiosMockAdapterMethodMap } from '@/mocks/axios-mock-method-map';
import { handlers } from '@/mocks/handlers';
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

if (__DEV__) {
  const mockClient = new AxiosMockAdapter(api);

  handlers.forEach((handler) => {
    mockClient[axiosMockAdapterMethodMap[handler.method]](
      handler.endpoint,
    ).reply((config) => {
      return handler.response(config);
    });
  });
}

export const createApiClient = (): ApiClient => ({
  async post(path, body) {
    const { data } = await api.post(path, body);
    return data;
  },
});
