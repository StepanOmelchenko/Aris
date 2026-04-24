import { Card } from 'antd';
import { useNavigate } from 'react-router-dom';
import { BookForm } from '@/features/book-form';
import { BackButton } from '@/shared/ui';

export const BookCreatePage = () => {
  const navigate = useNavigate();

  return (
    <Card title="Создание книги">
      <BackButton to="/">Назад к списку</BackButton>
      <BookForm onSuccess={() => navigate('/')} />
    </Card>
  );
};
