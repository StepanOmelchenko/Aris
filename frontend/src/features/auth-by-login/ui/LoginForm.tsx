import { Form, Input, Button, Card, message } from 'antd';
import { useNavigate } from 'react-router-dom';
import { api } from '@/shared/api';
import { useSessionStore } from '@/entities/session';
import { useEffect } from 'react';
import { useMutation } from '@tanstack/react-query';

interface FormValues {
  login: string;
  password: string;
}

export const LoginForm = () => {
  const navigate = useNavigate();
  const { setUserInfo, isAuth, isLoading: isSessionLoading } = useSessionStore();
  const [form] = Form.useForm();
  const finishLoading = useSessionStore((state) => state.finishLoading);

  const loginMutation = useMutation({
    mutationFn: (values: FormValues) => api.auth.authenticateUser(values),
    onSuccess: (response) => {
      setUserInfo(response.data);
      message.success('Успешный вход!');
      finishLoading();
      navigate('/');
    },
    onError: () => message.error('Ошибка аутентификации'),
  });

  useEffect(() => {
    if (isAuth && !isSessionLoading) {
      navigate('/', { replace: true });
    }
  }, [isAuth, isSessionLoading, navigate]);

  const onFinish = (values: FormValues) => loginMutation.mutate(values);

  if (isSessionLoading) return <></>;

  return (
    <Card title="Вход в систему" style={{ maxWidth: 400, margin: '100px auto' }}>
      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        initialValues={{ login: 'user', password: 'user' }}
      >
        <Form.Item
          label="Логин"
          name="login"
          rules={[{ required: true, message: 'Введите логин' }]}
        >
          <Input placeholder="user" />
        </Form.Item>

        <Form.Item
          label="Пароль"
          name="password"
          rules={[{ required: true, message: 'Введите пароль' }]}
        >
          <Input.Password placeholder="user" />
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit" block loading={loginMutation.isPending}>
            Войти
          </Button>
        </Form.Item>
      </Form>
    </Card>
  );
};
