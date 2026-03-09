type AuthMode = 'login' | 'register';
import { useState } from 'react';   
import { AuthLayout } from '../components/auth/AuthLayout';
// import { useAuth } from '../hooks/useAuth';
import { LoginPage } from './LoginPage';
import { RegisterPage } from './RegisterPage';

export const AuthContainer: React.FC = () => {
  const [mode, setMode] = useState<AuthMode>('login');
   const onTabChange = (tab: AuthMode) => {
    if (tab !== mode) {
      setMode(tab);
    }
  };
  return (
    <AuthLayout
      title={mode === 'login' ? 'Login' : 'Create Account'}
      activeTab={mode}
      onTabChange={onTabChange}
    >
      {mode === 'login' ? (
        <LoginPage />
      ) : (
        <RegisterPage />
      )}
    </AuthLayout>
  );
};