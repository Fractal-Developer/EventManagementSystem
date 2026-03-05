import type { ReactNode } from 'react';

interface AuthLayoutProps {
  children: ReactNode;
  title: string;
}

export const AuthLayout: React.FC<AuthLayoutProps> = ({ 
  children, 
  title 
}) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 py-12 px-4 sm:px-6 lg:px-8">
      {/* Фон с абстрактными элементами */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-300 opacity-20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-pink-300 opacity-20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      {/* Основной контейнер */}
      <div className="relative max-w-md w-full space-y-8 z-10">
        {/* Логотип + заголовок */}
        <div className="text-center">
          {/* Иконка события */}
          <div className="mx-auto h-16 w-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-6 shadow-xl border border-white/30">
            <svg 
              className="h-10 w-10 text-white drop-shadow-lg" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={1.5} 
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" 
              />
            </svg>
          </div>
          
          <h1 className="text-4xl font-bold bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent drop-shadow-lg mb-2">
            EventHub
          </h1>
          
          <p className="text-white/80 text-lg max-w-xs mx-auto leading-relaxed">
            {title}
          </p>
        </div>

        {/* Форма с glassmorphism эффектом */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-8 space-y-6">
          <div className="border-b border-white/10 pb-6">
            <h2 className="text-2xl font-bold text-white drop-shadow-md">
              Добро пожаловать
            </h2>
            <p className="text-white/70 text-sm mt-1">
              Войдите или создайте аккаунт для начала работы
            </p>
          </div>
          
          {/* Содержимое формы */}
          <div className="space-y-6">
            {children}
          </div>

          {/* Нижняя секция */}
          <div className="pt-6 border-t border-white/10 text-center space-y-2">
            <p className="text-white/60 text-xs">
              Безопасная авторизация с JWT
            </p>
            <div className="flex justify-center space-x-4 text-white/40 text-xs">
              <span>SSL</span>
              <span>•</span>
              <span>Bcrypt</span>
              <span>•</span>
              <span>JWT</span>
            </div>
          </div>
        </div>

        {/* Декоративные элементы снизу */}
        <div className="absolute -bottom-20 -right-10 w-32 h-32 bg-gradient-to-r from-pink-400/20 to-purple-400/20 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};
