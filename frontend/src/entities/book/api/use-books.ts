import { useQuery } from '@tanstack/react-query';
import { api } from '@/shared/api';

export const useBooks = (offset = 0, count = 10) => {
  return useQuery({
    queryKey: ['books', { offset, count }],
    queryFn: async () => {
      const response = await api.books.getBooks(offset, count);
      const total = Number(response.headers['x-total-count'] || response?.data?.length || 0);

      return {
        items: response.data,
        total,
      };
    },
  });
};
