import { Typography, Button, Flex, Card } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { BookTable } from '@/widgets/book-list';
import { useSessionStore } from '@/entities/session';

const { Title } = Typography;

export const BookListPage = () => {
  const navigate = useNavigate();
  const user = useSessionStore((s) => s.user);
  const isAdmin = user?.role === 'admin';

  return (
    <Card>
      <Flex justify="space-between" align="center" style={{ marginBottom: '24px' }}>
        <Title level={2} style={{ margin: 0 }}>
          Каталог книг
        </Title>

        {isAdmin && (
          <Button type="primary" icon={<PlusOutlined />} onClick={() => navigate('/books/create')}>
            Добавить книгу
          </Button>
        )}
      </Flex>

      <BookTable />
    </Card>
  );
};
