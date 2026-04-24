import { Form, Input, Button, Card, message } from 'antd';
import { api, BookResponse } from '@/shared/api';
import axios from 'axios';

export const BookForm = ({
  initialValues,
  onSuccess,
  bookId,
}: {
  initialValues?: BookResponse;
  onSuccess: () => void;
  bookId?: string;
}) => {
  const [form] = Form.useForm();

  const onFinish = async (values: { name: string; description: string }) => {
    try {
      if (initialValues && bookId) {
        await api.books.updateBook(bookId, values);
        message.success('Книга обновлена');
      } else {
        await api.books.publishBook(values);
        message.success('Книга создана');
      }
      onSuccess();
    } catch (e: unknown) {
      if (axios.isAxiosError(e)) {
        message.error(e.response?.data?.message || 'Ошибка сервера');
      } else {
        message.error('Произошла непредвиденная ошибка');
      }
    }
  };

  return (
    <Card title="Новая книга" style={{ maxWidth: 600, margin: '0 auto' }}>
      <Form initialValues={initialValues} form={form} layout="vertical" onFinish={onFinish}>
        <Form.Item
          label="Название книги"
          name="name"
          rules={[{ required: true, message: 'Введите название' }]}
        >
          <Input placeholder="Например: Чистый код" />
        </Form.Item>

        <Form.Item
          label="Описание"
          name="description"
          rules={[{ required: true, message: 'Введите описание' }]}
        >
          <Input.TextArea rows={4} placeholder="О чем эта книга?" />
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit" block>
            {bookId ? 'Сохранить' : 'Опубликовать'}
          </Button>
        </Form.Item>
      </Form>
    </Card>
  );
};
