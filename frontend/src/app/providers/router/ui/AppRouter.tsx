import { Navigate, Outlet, Route, Routes } from 'react-router-dom';
import { useSessionStore } from '@/entities/session';
import { LoginForm } from '@/features/auth-by-login';
import { JSX } from 'react';
import { BookDetailsPage } from '@/pages/book-details';
import { BookListPage } from '@/pages/book-list';
import { MainLayout } from '@/widgets/layout';
import { BookCreatePage } from '@/pages/book-create';
import { BookEditPage } from '@/pages/book-edit';
import { Loader } from '@/shared/ui';

const GuestRoute = ({ children }: { children: JSX.Element }) => {
  const { isAuth, isLoading } = useSessionStore();

  if (isLoading) {
    return <Loader fullPage />;
  }

  if (isAuth) {
    return <Navigate to="/" replace />;
  }

  return children;
};

const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
  const isAuth = useSessionStore((state) => state.isAuth);
  const isLoading = useSessionStore((state) => state.isLoading);

  if (isLoading) {
    return <Loader fullPage />;
  }

  if (!isAuth) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

const AdminRoute = () => {
  const { user, isLoading } = useSessionStore();

  if (isLoading) return null;

  if (user?.role !== 'admin') {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export const AppRouter = () => {
  return (
    <Routes>
      <Route
        path="/login"
        element={
          <GuestRoute>
            <LoginForm />
          </GuestRoute>
        }
      />

      <Route
        element={
          <ProtectedRoute>
            <MainLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/" element={<BookListPage />} />

        <Route path="/books/:id" element={<BookDetailsPage />} />
        <Route element={<AdminRoute />}>
          <Route path="/books/create" element={<BookCreatePage />} />
          <Route path="/books/edit/:id" element={<BookEditPage />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};
