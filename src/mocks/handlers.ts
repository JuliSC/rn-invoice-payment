import { AxiosRequestConfig } from 'axios';

interface MockHandler {
  endpoint: string;
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  response: (config: AxiosRequestConfig) => [number, unknown];
}

export const handlers: MockHandler[] = [
  {
    endpoint: '/default/CaseStudy_Dummy_Endpoint',
    method: 'POST',
    response: (config) => {
      const data = JSON.parse(config.data);

      return [
        200,
        {
          success: true,
          paymentId: Math.floor(Math.random() * 1000000),
          receiverName: data.receiverName,
          amount: data.amount,
          dueDate: data.dueDate,
          paymentOption: data.paymentOption,
        },
      ];
    },
  },
];
