type AxiosMockMethod = 'onGet' | 'onPost' | 'onPut' | 'onPatch' | 'onDelete';

export const axiosMockAdapterMethodMap: Record<string, AxiosMockMethod> = {
  GET: 'onGet',
  POST: 'onPost',
  PUT: 'onPut',
  PATCH: 'onPatch',
  DELETE: 'onDelete',
} as const;
