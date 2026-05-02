import { useState, useEffect, useRef } from 'react';
import {
  Menu,
  X,
  Search,
  Cloud,
  ChevronRight,
  User,
  Settings,
  LogOut,
} from 'lucide-react';
import { useScrollPosition } from '../hooks/useScrollPosition';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { Container } from '../components/layout/Container';
import { navbarLinks } from '../data/content';
import AuthModal from '../components/shared/AuthModal';

interface UserInfo {
  name: string;
  company: string;
}

function getAuthState(): { isLoggedIn: boolean; user: UserInfo | null } {
  try {
    const token = localStorage.getItem('token');
    const userStr = localStorage.getItem('user');
    if (token && userStr) {
      return { isLoggedIn: true, user: JSON.parse(userStr) as UserInfo };
    }
  } catch {
    // ignore
  }
  return { isLoggedIn: false, user: null };
}

export default function Navbar() {
  const scrollY = useScrollPosition();
  const isScrolled = scrollY > 10;
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const isMobile = useMediaQuery('(max-width: 1024px)');

  // Auth state
  const [auth, setAuth] = useState(getAuthState);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);

  // Refresh auth state on mount (for page reloads)
  useEffect(() => {
    setAuth(getAuthState());
  }, []);

  // Close user menu on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        userMenuRef.current &&
        !userMenuRef.current.contains(e.target as Node)
      ) {
        setIsUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleMobileMenu = () => setIsMobileMenuOpen(prev => !prev);
  const toggleSearch = () => setIsSearchOpen(prev => !prev);

  const handleLogin = (_email: string, _password: string) => {
    localStorage.setItem('token', 'mock_token');
    localStorage.setItem(
      'user',
      JSON.stringify({ name: '张三', company: 'XX科技' })
    );
    setAuth(getAuthState());
    setIsAuthModalOpen(false);
  };

  const handleRegister = (
    company: string,
    email: string,
    _password: string
  ) => {
    localStorage.setItem('token', 'mock_token');
    localStorage.setItem(
      'user',
      JSON.stringify({ name: email.split('@')[0], company })
    );
    setAuth(getAuthState());
    setIsAuthModalOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setIsUserMenuOpen(false);
    window.location.reload();
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md'
            : 'bg-transparent'
        }`}
      >
        <Container>
          <nav className="flex items-center justify-between h-16 lg:h-18">
            {/* Logo */}
            <a
              href="#"
              className="flex items-center gap-2 flex-shrink-0"
              aria-label="返回首页"
            >
              <div className="w-8 h-8 bg-primary rounded-button flex items-center justify-center">
                <Cloud className="w-5 h-5 text-white" aria-hidden="true" />
              </div>
              <span
                className={`text-xl font-bold transition-colors duration-300 ${
                  isScrolled ? 'text-primary' : 'text-white'
                }`}
              >
                CloudGPU
              </span>
            </a>

            {/* Desktop Navigation */}
            {!isMobile && (
              <div className="hidden lg:flex items-center gap-1 mx-4 overflow-x-auto">
                {navbarLinks.map(link => (
                  <a
                    key={link.label}
                    href={link.href}
                    className={`px-3 py-2 text-sm font-medium rounded-button transition-colors duration-200 whitespace-nowrap ${
                      isScrolled
                        ? 'text-neutral-700 hover:text-primary hover:bg-primary-50'
                        : 'text-white/90 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            )}

            {/* Right Actions */}
            <div className="flex items-center gap-2">
              {/* Search */}
              <div className="relative">
                {isSearchOpen && !isMobile ? (
                  <div className="flex items-center">
                    <input
                      type="text"
                      placeholder="搜索产品..."
                      className="w-48 px-3 py-1.5 text-sm bg-white border border-neutral-200 rounded-input focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                      autoFocus
                    />
                    <button
                      onClick={toggleSearch}
                      className="ml-2 p-1 text-neutral-500 hover:text-neutral-700"
                      aria-label="关闭搜索"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={toggleSearch}
                    className={`p-2 rounded-button transition-colors duration-200 ${
                      isScrolled
                        ? 'text-neutral-600 hover:text-primary hover:bg-primary-50'
                        : 'text-white/90 hover:text-white hover:bg-white/10'
                    }`}
                    aria-label="搜索"
                  >
                    <Search className="w-5 h-5" />
                  </button>
                )}
              </div>

              {/* Desktop Auth Buttons */}
              {!isMobile && (
                <div className="hidden md:flex items-center gap-2 ml-2">
                  {auth.isLoggedIn ? (
                    <>
                      {/* Console Button */}
                      <a
                        href="#console"
                        title="进入控制台"
                        className={`px-4 py-2 text-sm font-medium rounded-button transition-all duration-200 ${
                          isScrolled
                            ? 'bg-primary text-white hover:bg-primary-700 hover:shadow-md'
                            : 'bg-white text-primary hover:bg-white/90 hover:shadow-md'
                        }`}
                      >
                        控制台
                      </a>

                      {/* User Avatar Dropdown */}
                      <div className="relative" ref={userMenuRef}>
                        <button
                          onClick={() => setIsUserMenuOpen(prev => !prev)}
                          className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 ${
                            isScrolled
                              ? 'bg-primary-50 text-primary hover:bg-primary-100'
                              : 'bg-white/20 text-white hover:bg-white/30'
                          }`}
                          aria-label="用户菜单"
                          aria-expanded={isUserMenuOpen}
                        >
                          <User className="w-5 h-5" />
                        </button>

                        {isUserMenuOpen && (
                          <div className="absolute right-0 mt-2 w-[240px] bg-white rounded-card shadow-xl border border-neutral-100 py-2 z-50 animate-fade-in-up">
                            <div className="px-4 py-3 border-b border-neutral-100">
                              <p className="text-sm font-semibold text-neutral-900">
                                {auth.user?.name || '用户'}
                              </p>
                              <p className="text-xs text-neutral-500">
                                {auth.user?.company || ''}
                              </p>
                            </div>
                            <a
                              href="#profile"
                              className="flex items-center gap-3 px-4 py-2.5 text-sm text-neutral-700 hover:bg-primary-50 hover:text-primary transition-colors"
                            >
                              <User className="w-4 h-4" />
                              个人中心
                            </a>
                            <a
                              href="#settings"
                              className="flex items-center gap-3 px-4 py-2.5 text-sm text-neutral-700 hover:bg-primary-50 hover:text-primary transition-colors"
                            >
                              <Settings className="w-4 h-4" />
                              账户设置
                            </a>
                            <button
                              onClick={handleLogout}
                              className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors text-left"
                            >
                              <LogOut className="w-4 h-4" />
                              退出登录
                            </button>
                          </div>
                        )}
                      </div>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => setIsAuthModalOpen(true)}
                        className={`px-5 py-2 text-sm font-medium rounded-button transition-all duration-200 ${
                          isScrolled
                            ? 'bg-primary text-white hover:bg-primary-700 hover:shadow-md'
                            : 'bg-white text-primary hover:bg-white/90 hover:shadow-md'
                        }`}
                      >
                        登录 / 注册
                      </button>
                    </>
                  )}
                </div>
              )}

              {/* Mobile Menu Button */}
              {isMobile && (
                <button
                  onClick={toggleMobileMenu}
                  className={`p-2 rounded-button transition-colors duration-200 ${
                    isScrolled
                      ? 'text-neutral-700 hover:text-primary hover:bg-primary-50'
                      : 'text-white hover:bg-white/10'
                  }`}
                  aria-label={isMobileMenuOpen ? '关闭菜单' : '打开菜单'}
                  aria-expanded={isMobileMenuOpen}
                >
                  {isMobileMenuOpen ? (
                    <X className="w-6 h-6" />
                  ) : (
                    <Menu className="w-6 h-6" />
                  )}
                </button>
              )}
            </div>
          </nav>
        </Container>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobile && isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
          onClick={toggleMobileMenu}
        />
      )}

      {/* Mobile Menu Drawer */}
      {isMobile && (
        <div
          className={`fixed top-0 right-0 bottom-0 z-50 w-80 max-w-[85vw] bg-white shadow-2xl transform transition-transform duration-300 ease-in-out ${
            isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between p-4 border-b border-neutral-100">
            <span className="text-lg font-bold text-primary">菜单</span>
            <button
              onClick={toggleMobileMenu}
              className="p-2 text-neutral-500 hover:text-neutral-700 rounded-button hover:bg-neutral-50"
              aria-label="关闭菜单"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-4">
            {/* Mobile Search */}
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
              <input
                type="text"
                placeholder="搜索产品..."
                className="w-full pl-9 pr-4 py-2.5 text-sm bg-neutral-50 border border-neutral-200 rounded-input focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>

            {/* Mobile Nav Links */}
            <ul className="space-y-1">
              {navbarLinks.map(link => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center justify-between px-3 py-3 text-neutral-700 hover:text-primary hover:bg-primary-50 rounded-button transition-colors duration-200"
                  >
                    <span className="font-medium">{link.label}</span>
                    <ChevronRight className="w-4 h-4 text-neutral-400" />
                  </a>
                </li>
              ))}
            </ul>

            {/* Mobile Auth */}
            <div className="mt-6 pt-6 border-t border-neutral-100 space-y-3">
              {auth.isLoggedIn ? (
                <>
                  <a
                    href="#console"
                    className="block w-full px-4 py-3 text-center text-sm font-medium text-white bg-primary rounded-button hover:bg-primary-600 transition-all duration-200"
                  >
                    控制台
                  </a>
                  <div className="flex items-center gap-3 px-4 py-3">
                    <div className="w-9 h-9 bg-primary-50 rounded-full flex items-center justify-center text-primary">
                      <User className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-neutral-900">
                        {auth.user?.name}
                      </p>
                      <p className="text-xs text-neutral-500">
                        {auth.user?.company}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="w-full px-4 py-3 text-center text-sm font-medium text-red-600 border border-red-200 rounded-button hover:bg-red-50 transition-all duration-200"
                  >
                    退出登录
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      setIsAuthModalOpen(true);
                    }}
                    className="block w-full px-4 py-3 text-center text-sm font-medium text-white bg-primary rounded-button hover:bg-primary-600 transition-all duration-200"
                  >
                    登录 / 注册
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Auth Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onLogin={handleLogin}
        onRegister={handleRegister}
      />
    </>
  );
}
