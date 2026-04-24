import { useQuery } from '@tanstack/react-query';
import { api } from '@/shared/api';

export const useBook = (id?: string) => {
  return useQuery({
    queryKey: ['book', id],
    queryFn: () => api.books.getBook(id!).then((res) => res.data),
    enabled: !!id,
    retry: false,
  });
};
