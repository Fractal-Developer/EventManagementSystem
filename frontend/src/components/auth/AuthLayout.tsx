import { useState, type ReactNode } from 'react';

type AuthMode = 'login' | 'register';

interface AuthLayoutProps {
  children: ReactNode;
  title: string;
  activeTab?: AuthMode;
  onTabChange?: (tab: AuthMode) => void;
}

export const AuthLayout: React.FC<AuthLayoutProps> = ({
  children,
  title,
  onTabChange,
  activeTab
}) => {
  


  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Анимированный фон с градиентом */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Кружок сверху справа */}
        <div className="absolute -top-60 -right-60 w-96 h-96 bg-blue-300 opacity-30 rounded-full blur-3xl animate-blob"></div>
        {/* Кружок снизу слева */}
        <div className="absolute -bottom-60 -left-60 w-96 h-96 bg-pink-300 opacity-30 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
        {/* Кружок слева */}
        <div className="absolute top-1/2 -left-32 w-80 h-80 bg-purple-300 opacity-20 rounded-full blur-3xl animate-blob animation-delay-4000"></div>
      </div>

      {/* Основной контейнер */}
      <div className="relative max-w-md w-full space-y-8 z-10">
        {/* Логотип + заголовок */}
        <div className="text-center space-y-4">
          {/* Иконка события с анимацией */}
          <div className="mx-auto h-20 w-20 bg-gradient-to-br from-blue-400/40 to-purple-400/40 backdrop-blur-lg rounded-3xl flex items-center justify-center mb-4 shadow-2xl border border-white/30 hover:border-white/50 transition-all duration-300 transform hover:scale-110">
            <svg
              className="h-11 w-11 text-white drop-shadow-lg animate-pulse"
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

          <div>
            <h1 className="text-5xl font-black bg-gradient-to-r from-white via-blue-100 to-purple-100 bg-clip-text text-transparent drop-shadow-lg mb-2">
              EventHub
            </h1>
            <div className="h-1 w-20 mx-auto bg-gradient-to-r from-blue-400 to-purple-400 rounded-full"></div>
          </div>

          <p className="text-white/90 text-base max-w-xs mx-auto leading-relaxed font-light">
            {title}
          </p>
        </div>

        {/* Форма с улучшенным glassmorphism эффектом */}
        <div className="bg-white/[0.08] backdrop-blur-2xl border border-white/20 rounded-3xl shadow-2xl overflow-hidden hover:border-white/30 transition-all duration-300">
          {/* Вкладки */}
          <div className="flex border-b border-white/10">
            <button
              onClick={() => onTabChange?.('login')}
              className={`flex-1 py-4 px-6 font-semibold text-center transition-all duration-300 relative ${activeTab === 'login'
                  ? 'text-white'
                  : 'text-white/60 hover:text-white/80'
                }`}
            >
              Login
              {activeTab === 'login' && (
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-400 to-purple-400"></div>
              )}
            </button>
            <div className="w-px bg-white/10"></div>
            <button
              onClick={() => onTabChange?.('register')}
              className={`flex-1 py-4 px-6 font-semibold text-center transition-all duration-300 relative ${activeTab === 'register'
                  ? 'text-white'
                  : 'text-white/60 hover:text-white/80'
                }`}
            >
              Registration
              {activeTab === 'register' && (
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-400 to-purple-400"></div>
              )}
            </button>
          </div>

          {/* Основной контент */}
          <div className="p-8 space-y-6">
            <div className="border-b border-white/10 pb-6 space-y-1">
              <h2 className="text-2xl font-bold text-white drop-shadow-md">
                Welcome
              </h2>
              <p className="text-white/70 text-sm leading-relaxed">
                {title}
              </p>
            </div>

            {/* Содержимое формы */}
            <div className="space-y-6">
              {children}
            </div>

            {/* Нижняя секция с улучшенным оформлением */}
            <div className="pt-6 border-t border-white/10 text-center space-y-3">
              <p className="text-white/60 text-xs uppercase tracking-widest font-semibold">
                Protected
              </p>
              <div className="flex justify-center items-center gap-3">
                <div className="h-px flex-grow bg-gradient-to-r from-transparent to-white/20"></div>
                <div className="flex gap-2 text-white/50 text-xs">
                  <span className="inline-flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-green-400"></span>
                    SSL
                  </span>
                </div>
                <div className="h-px flex-grow bg-gradient-to-l from-transparent to-white/20"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Декоративная линия снизу */}
        <div className="h-0.5 w-32 mx-auto bg-gradient-to-r from-transparent via-white/30 to-transparent rounded-full"></div>
      </div>

      {/* Дополнительные декоративные элементы */}
      <div className="absolute bottom-10 right-10 w-40 h-40 bg-gradient-to-r from-pink-300/10 to-purple-300/10 rounded-full blur-2xl"></div>
      <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-blue-300/10 to-cyan-300/10 rounded-full blur-2xl"></div>
    </div>
  );
};
