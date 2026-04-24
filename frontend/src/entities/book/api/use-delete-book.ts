import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/shared/api';
import { message } from 'antd';

export const useDeleteBook = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => api.books.deleteBook(id),
    onSuccess: () => {
      message.success('Книга удалена');
      queryClient.invalidateQueries({ queryKey: ['books'] });
    },
    onError: () => {
      message.error('Ошибка при удалении');
    },
  });
};
