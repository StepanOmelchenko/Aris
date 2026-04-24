import { Button } from 'antd';
import { ArrowLeftOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';

interface BackButtonProps {
  to?: string;
  children?: React.ReactNode;
}

export const BackButton = ({ to = '/', children = 'Назад к списку' }: BackButtonProps) => {
  const navigate = useNavigate();
  return (
    <Button
      icon={<ArrowLeftOutlined />}
      onClick={() => navigate(to)}
      style={{ marginBottom: '16px' }}
    >
      {children}
    </Button>
  );
};
