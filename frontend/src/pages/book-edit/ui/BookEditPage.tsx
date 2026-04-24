import { useBook } from '@/entities/book';
import { useSessionStore } from '@/entities/session';
import { BookForm } from '@/features/book-form';
import { BackButton, Loader } from '@/shared/ui';
import { Button, Card, Result } from 'antd';
import { Navigate, useNavigate, useParams } from 'react-router-dom';

export const BookEditPage = () => {
  const { id } = useParams<{ id: string }>();
  const { data: book, isLoading, isError } = useBook(id);
  const navigate = useNavigate();
  const user = useSessionStore((s) => s.user);

  if (user?.role !== 'admin') {
    return <Navigate to="/" replace />;
  }

  if (isLoading) {
    return <Loader />;
  }

  if (isError || !book) {
    return (
      <Result
        status="404"
        title="Ошибка"
        subTitle="Не удалось загрузить данные книги"
        extra={<Button onClick={() => navigate('/')}>К списку</Button>}
      />
    );
  }

  return (
    <Card title="Редактирование книги">
      <BackButton to="/">Назад к списку</BackButton>
      <BookForm bookId={id} initialValues={book} onSuccess={() => navigate('/')} />
    </Card>
  );
};
