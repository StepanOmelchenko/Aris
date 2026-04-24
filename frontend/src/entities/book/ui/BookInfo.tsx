import { Descriptions, Tag } from 'antd';
import { BookResponse } from '@/shared/api';

interface BookInfoProps {
  book: BookResponse;
}

export const BookInfo = ({ book }: BookInfoProps) => {
  return (
    <Descriptions bordered column={1} layout="vertical">
      <Descriptions.Item label="Название">
        <span style={{ fontSize: '18px', fontWeight: 'bold' }}>{book.name}</span>
      </Descriptions.Item>

      <Descriptions.Item label="Описание">{book.description}</Descriptions.Item>

      <Descriptions.Item label="Информация об издателе">
        <Tag color="blue">Опубликовал: {book.publisher}</Tag>
      </Descriptions.Item>

      <Descriptions.Item label="Дата создания">
        {new Date(book.created_at).toLocaleString('ru-RU')}
      </Descriptions.Item>
    </Descriptions>
  );
};
