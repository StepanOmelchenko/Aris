import { useEffect } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { api } from '@/shared/api';
import { useSessionStore } from '@/entities/session';
import { AppRouter } from './providers/router';
import { ConfigProvider, App as AntdApp } from 'antd';
import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
      refetchOnWindowFocus: false,
    },
  },
});

const AppBootstrap = () => {
  const setUserInfo = useSessionStore((state) => state.setUserInfo);
  const finishLoading = useSessionStore((state) => state.finishLoading);

  const { data, isSuccess, isError, isFetched } = useQuery({
    queryKey: ['session'],
    queryFn: () => api.auth.getMe().then((res) => res.data),
    staleTime: Infinity,
  });

  useEffect(() => {
    if (isFetched) {
      if (isSuccess && data) {
        setUserInfo(data);
      } else if (isError) {
        setUserInfo(null);
      }
      finishLoading();
    }
  }, [isFetched, isSuccess, isError, data, setUserInfo, finishLoading]);

  return (
    <BrowserRouter>
      <AppRouter />
    </BrowserRouter>
  );
};

export const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <ConfigProvider>
        <AntdApp>
          <AppBootstrap />
        </AntdApp>
      </ConfigProvider>
    </QueryClientProvider>
  );
};
