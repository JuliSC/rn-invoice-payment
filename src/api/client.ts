import { create } from 'axios';
import AxiosMockAdapter from 'axios-mock-adapter';

import { axiosMockAdapterMethodMap } from '@/mocks/axios-mock-method-map';
import { handlers } from '@/mocks/handlers';
import { API_CONFIG } from './constants';
import { mapAxiosError } from './map-axios-error';

export interface ApiClient {
  post<TResponse, TBody>(path: string, body: TBody): Promise<TResponse>;
}

const api = create({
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
    try {
      const { data } = await api.post(path, body);

      return data;
    } catch (error) {
      throw mapAxiosError(error);
    }
  },
});
