import { Table, Button, Space, Tag, Modal } from 'antd';
import { BookResponse } from '@/shared/api';
import { useSessionStore } from '@/entities/session';
import { useNavigate } from 'react-router-dom';
import { useBooks, useDeleteBook } from '@/entities/book';
import { useState } from 'react';

const pageSize = 10;

export const BookTable = () => {
  const { mutate: deleteBook, isPending: isDeleting } = useDeleteBook();
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const offset = (currentPage - 1) * pageSize;

  const { data: books, isLoading } = useBooks(offset, pageSize);
  const user = useSessionStore((state) => state.user);
  const isAdmin = user?.role === 'admin';

  const handleDelete = (id: string) => {
    Modal.confirm({
      title: 'Вы уверены, что хотите удалить эту книгу?',
      okText: 'Да, удалить',
      okType: 'danger',
      cancelText: 'Отмена',
      onOk: () => deleteBook(id),
    });
  };

  const columns = [
    {
      title: 'Название',
      dataIndex: 'name',
      key: 'name',
      render: (text: string, record: BookResponse) => (
        <Button type="link" onClick={() => navigate(`/books/${record.id}`)} style={{ padding: 0 }}>
          {text}
        </Button>
      ),
    },
    {
      title: 'Издатель',
      dataIndex: 'publisher',
      key: 'publisher',
      render: (text: string) => <Tag color="blue">{text}</Tag>,
    },
    {
      title: 'Дата публикации',
      dataIndex: 'created_at',
      key: 'created_at',
      render: (date: string) => new Date(date).toLocaleDateString(),
    },
    ...(isAdmin
      ? [
          {
            title: 'Действия',
            key: 'action',
            render: (_: void, record: BookResponse) => (
              <Space size="middle">
                <Button onClick={() => navigate(`/books/edit/${record.id}`)}>Изменить</Button>
                <Button onClick={() => handleDelete(record.id)} loading={isDeleting} danger>
                  Удалить
                </Button>
              </Space>
            ),
          },
        ]
      : []),
  ];

  return (
    <Table
      dataSource={books?.items}
      columns={columns}
      loading={isLoading}
      rowKey="id"
      pagination={{
        current: currentPage,
        pageSize: pageSize,
        total: books?.total || 0,
        onChange: (page) => setCurrentPage(page),
        showSizeChanger: false,
      }}
    />
  );
};
