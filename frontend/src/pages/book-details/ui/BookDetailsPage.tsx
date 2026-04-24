import { useParams, useNavigate } from 'react-router-dom';
import { Card, Button, Result } from 'antd';
import { BookInfo, useBook } from '@/entities/book';
import { BackButton, Loader } from '@/shared/ui';

export const BookDetailsPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: book, isLoading, isError } = useBook(id);

  if (isLoading) {
    return <Loader />;
  }

  if (isError || !book) {
    return (
      <Result
        status="404"
        title="404"
        subTitle="Извините, запрашиваемая книга не найдена."
        extra={
          <Button type="primary" onClick={() => navigate('/')}>
            Вернуться в каталог
          </Button>
        }
      />
    );
  }

  return (
    <Card title="Детальная информация о книге">
      <BackButton to="/">Назад к списку</BackButton>
      <BookInfo book={book} />
    </Card>
  );
};
