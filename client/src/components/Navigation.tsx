import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { ChevronDown, LogIn } from 'lucide-react';
import { useAuth } from '@/_core/hooks/useAuth';

const menuItems = [
  { label: 'الرئيسية', href: '/', submenu: [] },
  {
    label: 'مقالات متفرقة',
    href: '/category/articles',
    submenu: [
      { label: 'الأحدث', href: '/category/articles' },
      { label: 'الأكثر قراءة', href: '/category/articles' },
    ],
  },
  {
    label: 'من بطون الكتب',
    href: '/category/books',
    submenu: [
      { label: 'الكتب الإسلامية', href: '/category/books' },
      { label: 'الكتب الثقافية', href: '/category/books' },
    ],
  },
  {
    label: 'سيرة وتاريخ',
    href: '/category/history',
    submenu: [
      { label: 'السيرة النبوية', href: '/category/history' },
      { label: 'التاريخ الإسلامي', href: '/category/history' },
    ],
  },
  {
    label: 'معلومات طبية',
    href: '/category/medical',
    submenu: [
      { label: 'الصحة العامة', href: '/category/medical' },
      { label: 'الطب الحديث', href: '/category/medical' },
    ],
  },
  {
    label: 'مساحة للكتّاب',
    href: '/category/writers',
    submenu: [
      { label: 'إرسال مقالة', href: '/category/writers' },
      { label: 'الشروط والأحكام', href: '/category/writers' },
    ],
  },
  { label: 'عنا', href: '/about', submenu: [] },
  { label: 'سياسة الخصوصية', href: '/privacy', submenu: [] },
];

export default function Navigation() {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [location] = useLocation();
  const { user, isAuthenticated, logout } = useAuth();

  const isActive = (href: string) => {
    return location === href || location.startsWith(href + '/');
  };

  const handleLogout = () => {
    logout();
  };

  return (
    <nav className="bg-secondary text-secondary-foreground shadow-md sticky top-0 z-40">
      <div className="container">
        <div className="flex items-center justify-between h-16">
          {/* Logo/Brand - Right side (RTL) */}
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <span className="text-lg font-bold text-primary">معتز العلقمي</span>
          </Link>

          {/* Admin Panel Button - Left side */}
          <div className="flex items-center gap-4">
            {isAuthenticated && user?.role === 'admin' ? (
              <div className="flex items-center gap-2">
                <Link
                  href="/admin"
                  className="px-4 py-2 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 transition-colors"
                >
                  لوحة التحكم
                </Link>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 bg-red-500 text-white rounded-lg font-medium hover:bg-red-600 transition-colors"
                >
                  تسجيل الخروج
                </button>
              </div>
            ) : (
              <Link
                href="/admin-login"
                className="px-4 py-2 bg-white text-primary rounded-lg font-medium hover:bg-gray-100 transition-colors flex items-center gap-2"
              >
                <LogIn size={18} />
                دخول الأدمن
              </Link>
            )}
          </div>

          {/* Menu Items - Center */}
          <div className="hidden lg:flex items-center gap-1 flex-1 justify-center">
            {menuItems.map((item) => (
              <div key={item.label} className="relative group">
                <Link
                  href={item.href}
                  className={`px-4 py-4 font-medium transition-colors flex items-center gap-1 ${
                    isActive(item.href)
                      ? 'text-primary border-b-2 border-primary'
                      : 'text-secondary-foreground hover:text-primary'
                  }`}
                >
                  {item.label}
                  {item.submenu.length > 0 && (
                    <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
                  )}
                </Link>

                {/* Dropdown Menu */}
                {item.submenu.length > 0 && (
                  <div className="dropdown-menu opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                    {item.submenu.map((subitem) => (
                      <Link
                        key={subitem.label}
                        href={subitem.href}
                        className="dropdown-item"
                      >
                        {subitem.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Admin and Auth - Left side (RTL) */}
          <div className="flex items-center gap-4">
            {isAuthenticated && user?.role === 'admin' && (
              <Link
                href="/admin"
                className="px-5 py-2.5 bg-white text-primary rounded-lg hover:bg-white/90 transition-all duration-200 font-bold text-sm shadow-md hover:shadow-lg"
              >
                لوحة التحكم
              </Link>
            )}
            {!isAuthenticated && (
              <button
                onClick={() => alert('يجب أن تكون مسؤول للدخول إلى لوحة التحكم')}
                className="flex items-center gap-2 px-5 py-2.5 bg-white text-primary rounded-lg hover:bg-white/90 transition-all duration-200 font-bold text-sm shadow-md hover:shadow-lg"
              >
                <LogIn className="w-4 h-4" />
                دخول الأدمن
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Menu Button */}
      <div className="lg:hidden px-4 py-3 border-t border-secondary-foreground/20">
        <div className="space-y-2">
          {menuItems.map((item) => (
            <div key={item.label}>
              <button
                onClick={() =>
                  setActiveDropdown(
                    activeDropdown === item.label ? null : item.label
                  )
                }
                className={`w-full text-right px-4 py-2 rounded-lg font-medium transition-colors flex items-center justify-between ${
                  isActive(item.href)
                    ? 'bg-primary text-primary-foreground'
                    : 'text-secondary-foreground hover:bg-secondary/80'
                }`}
              >
                {item.label}
                {item.submenu.length > 0 && (
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      activeDropdown === item.label ? 'rotate-180' : ''
                    }`}
                  />
                )}
              </button>

              {/* Mobile Dropdown */}
              {activeDropdown === item.label && item.submenu.length > 0 && (
                <div className="mt-1 space-y-1 pr-4">
                  {item.submenu.map((subitem) => (
                    <Link
                      key={subitem.label}
                      href={subitem.href}
                      className="block px-4 py-2 text-sm text-secondary-foreground hover:bg-primary/10 rounded-lg transition-colors"
                    >
                      {subitem.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </nav>
  );
}
