import { Layout, Button, Typography, Space, theme } from 'antd';
import { LogoutOutlined, BookOutlined, UserOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useSessionStore } from '@/entities/session';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/shared/api';

const { Header: AntdHeader } = Layout;
const { Text } = Typography;

export const Header = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const { user, setUserInfo } = useSessionStore();
  const { token } = theme.useToken();

  const logoutMutation = useMutation({
    mutationFn: () => api.auth.logoutUser(),
    onSuccess: () => {
      setUserInfo(null);
      queryClient.clear();
      navigate('/login', { replace: true });
    },
  });

  return (
    <AntdHeader
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        background: token.colorBgContainer,
        borderBottom: `1px solid ${token.colorBorderSecondary}`,
        padding: '0 24px',
      }}
    >
      <Space style={{ cursor: 'pointer' }} onClick={() => navigate('/')}>
        <BookOutlined style={{ fontSize: '24px', color: token.colorPrimary }} />
        <Text strong style={{ fontSize: '18px' }}>
          Книги
        </Text>
      </Space>

      <Space size="large">
        <Space>
          <UserOutlined />
          <Text strong>{user?.login}</Text>
          <Text type="secondary" style={{ fontSize: '12px' }}>
            ({user?.role})
          </Text>
        </Space>

        <Button
          type="text"
          danger
          icon={<LogoutOutlined />}
          loading={logoutMutation.isPending}
          onClick={() => logoutMutation.mutate()}
        >
          Выйти
        </Button>
      </Space>
    </AntdHeader>
  );
};
