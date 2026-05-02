import { useState, useRef, useEffect } from 'react';
import { X } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (email: string, password: string) => void;
  onRegister: (company: string, email: string, password: string) => void;
}

type Tab = 'login' | 'register';

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export default function AuthModal({
  isOpen,
  onClose,
  onLogin,
  onRegister,
}: AuthModalProps) {
  const [activeTab, setActiveTab] = useState<Tab>('login');
  const modalRef = useRef<HTMLDivElement>(null);

  // Login form state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Register form state
  const [regCompany, setRegCompany] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');

  // Validation errors
  const [loginErrors, setLoginErrors] = useState<Record<string, string>>({});
  const [regErrors, setRegErrors] = useState<Record<string, string>>({});

  const resetForms = () => {
    setLoginEmail('');
    setLoginPassword('');
    setRegCompany('');
    setRegEmail('');
    setRegPassword('');
    setLoginErrors({});
    setRegErrors({});
  };

  useEffect(() => {
    if (!isOpen) {
      resetForms();
      setActiveTab('login');
    }
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === modalRef.current) {
      onClose();
    }
  };

  const validateLogin = (): boolean => {
    const errors: Record<string, string> = {};
    if (!loginEmail.trim()) {
      errors.email = '请输入邮箱地址';
    } else if (!isValidEmail(loginEmail)) {
      errors.email = '邮箱格式不正确';
    }
    if (!loginPassword) {
      errors.password = '请输入密码';
    } else if (loginPassword.length < 8) {
      errors.password = '密码长度至少8位';
    }
    setLoginErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const validateRegister = (): boolean => {
    const errors: Record<string, string> = {};
    if (!regCompany.trim()) {
      errors.company = '请输入公司名称';
    }
    if (!regEmail.trim()) {
      errors.email = '请输入邮箱地址';
    } else if (!isValidEmail(regEmail)) {
      errors.email = '邮箱格式不正确';
    }
    if (!regPassword) {
      errors.password = '请输入密码';
    } else if (regPassword.length < 8) {
      errors.password = '密码长度至少8位';
    }
    setRegErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleLoginSubmit = () => {
    if (validateLogin()) {
      onLogin(loginEmail, loginPassword);
    }
  };

  const handleRegisterSubmit = () => {
    if (validateRegister()) {
      onRegister(regCompany, regEmail, regPassword);
    }
  };

  const isLoginValid =
    loginEmail.trim() && isValidEmail(loginEmail) && loginPassword.length >= 8;

  const isRegisterValid =
    regCompany.trim() &&
    regEmail.trim() &&
    isValidEmail(regEmail) &&
    regPassword.length >= 8;

  if (!isOpen) return null;

  return (
    <div
      ref={modalRef}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 backdrop-blur-sm"
      onClick={handleBackdropClick}
    >
      <div className="relative w-full max-w-[400px] mx-4 bg-white rounded-card shadow-2xl overflow-hidden animate-fade-in-up">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1 text-neutral-400 hover:text-neutral-700 transition-colors z-10"
          aria-label="关闭"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Tabs */}
        <div className="flex border-b border-neutral-100">
          <button
            onClick={() => setActiveTab('login')}
            className={`flex-1 py-4 text-sm font-medium text-center transition-colors relative ${
              activeTab === 'login'
                ? 'text-primary'
                : 'text-neutral-500 hover:text-neutral-700'
            }`}
          >
            登录
            {activeTab === 'login' && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
            )}
          </button>
          <button
            onClick={() => setActiveTab('register')}
            className={`flex-1 py-4 text-sm font-medium text-center transition-colors relative ${
              activeTab === 'register'
                ? 'text-primary'
                : 'text-neutral-500 hover:text-neutral-700'
            }`}
          >
            注册
            {activeTab === 'register' && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
            )}
          </button>
        </div>

        {/* Login Form */}
        {activeTab === 'login' && (
          <div className="p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1.5">
                邮箱地址
              </label>
              <input
                type="email"
                value={loginEmail}
                onChange={e => {
                  setLoginEmail(e.target.value);
                  if (loginErrors.email) {
                    setLoginErrors(prev => ({ ...prev, email: '' }));
                  }
                }}
                onKeyDown={e => {
                  if (e.key === 'Enter') handleLoginSubmit();
                }}
                placeholder="your@email.com"
                className={`w-full px-4 py-2.5 text-sm border rounded-input focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors ${
                  loginErrors.email
                    ? 'border-red-400 bg-red-50'
                    : 'border-neutral-200'
                }`}
              />
              {loginErrors.email && (
                <p className="mt-1 text-xs text-red-500">{loginErrors.email}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1.5">
                密码
              </label>
              <input
                type="password"
                value={loginPassword}
                onChange={e => {
                  setLoginPassword(e.target.value);
                  if (loginErrors.password) {
                    setLoginErrors(prev => ({ ...prev, password: '' }));
                  }
                }}
                onKeyDown={e => {
                  if (e.key === 'Enter') handleLoginSubmit();
                }}
                placeholder="••••••••"
                className={`w-full px-4 py-2.5 text-sm border rounded-input focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors ${
                  loginErrors.password
                    ? 'border-red-400 bg-red-50'
                    : 'border-neutral-200'
                }`}
              />
              {loginErrors.password && (
                <p className="mt-1 text-xs text-red-500">
                  {loginErrors.password}
                </p>
              )}
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                className="text-sm text-primary hover:text-primary-700 transition-colors"
              >
                忘记密码？
              </button>
            </div>

            <button
              onClick={handleLoginSubmit}
              disabled={!isLoginValid}
              className="w-full py-3 px-4 bg-primary text-white font-medium rounded-button hover:bg-primary-600 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200"
            >
              立即登录
            </button>
          </div>
        )}

        {/* Register Form */}
        {activeTab === 'register' && (
          <div className="p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1.5">
                公司名称
              </label>
              <input
                type="text"
                value={regCompany}
                onChange={e => {
                  setRegCompany(e.target.value);
                  if (regErrors.company) {
                    setRegErrors(prev => ({ ...prev, company: '' }));
                  }
                }}
                onKeyDown={e => {
                  if (e.key === 'Enter') handleRegisterSubmit();
                }}
                placeholder="请输入公司全称"
                className={`w-full px-4 py-2.5 text-sm border rounded-input focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors ${
                  regErrors.company
                    ? 'border-red-400 bg-red-50'
                    : 'border-neutral-200'
                }`}
              />
              {regErrors.company && (
                <p className="mt-1 text-xs text-red-500">{regErrors.company}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1.5">
                邮箱地址
              </label>
              <input
                type="email"
                value={regEmail}
                onChange={e => {
                  setRegEmail(e.target.value);
                  if (regErrors.email) {
                    setRegErrors(prev => ({ ...prev, email: '' }));
                  }
                }}
                onKeyDown={e => {
                  if (e.key === 'Enter') handleRegisterSubmit();
                }}
                placeholder="your@email.com"
                className={`w-full px-4 py-2.5 text-sm border rounded-input focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors ${
                  regErrors.email
                    ? 'border-red-400 bg-red-50'
                    : 'border-neutral-200'
                }`}
              />
              {regErrors.email && (
                <p className="mt-1 text-xs text-red-500">{regErrors.email}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1.5">
                密码
              </label>
              <input
                type="password"
                value={regPassword}
                onChange={e => {
                  setRegPassword(e.target.value);
                  if (regErrors.password) {
                    setRegErrors(prev => ({ ...prev, password: '' }));
                  }
                }}
                onKeyDown={e => {
                  if (e.key === 'Enter') handleRegisterSubmit();
                }}
                placeholder="••••••••"
                className={`w-full px-4 py-2.5 text-sm border rounded-input focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors ${
                  regErrors.password
                    ? 'border-red-400 bg-red-50'
                    : 'border-neutral-200'
                }`}
              />
              {regErrors.password && (
                <p className="mt-1 text-xs text-red-500">
                  {regErrors.password}
                </p>
              )}
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => setActiveTab('login')}
                className="text-sm text-primary hover:text-primary-700 transition-colors"
              >
                已有账号？
              </button>
            </div>

            <button
              onClick={handleRegisterSubmit}
              disabled={!isRegisterValid}
              className="w-full py-3 px-4 bg-primary text-white font-medium rounded-button hover:bg-primary-600 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200"
            >
              立即注册
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
