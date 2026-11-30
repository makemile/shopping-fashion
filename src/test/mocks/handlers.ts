import { http, HttpResponse } from 'msw';
import { URLAPI } from '@utils/Api';

export const mockProductsList = [
  {
    id: 1,
    title: 'Chaqueta Urbana',
    price: 120,
    description: 'Chaqueta ligera resistente al viento',
    category: { id: 1, name: 'Clothes', image: 'https://chaqueta.com' },
    images: ['https://chaqueta.com'],
  },
];

export const handlers = [
  http.get(URLAPI, () => {
    return HttpResponse.json(mockProductsList);
  }),
];
