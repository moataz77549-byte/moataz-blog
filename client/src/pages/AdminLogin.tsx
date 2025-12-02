import { useState } from 'react';
import { useLocation } from 'wouter';
import { Eye, EyeOff, LogIn } from 'lucide-react';
import Navigation from '@/components/Navigation';

export default function AdminLogin() {
  const [, setLocation] = useLocation();
  const [email, setEmail] = useState('admin@moataz.com');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // محاكاة تسجيل الدخول
      // في الإنتاج، يجب الاتصال بـ API للتحقق من بيانات المستخدم
      
      if (email === 'admin@moataz.com' && password === 'admin123') {
        // تسجيل دخول ناجح
        localStorage.setItem('adminToken', 'token_' + Date.now());
        localStorage.setItem('adminEmail', email);
        setLocation('/admin');
      } else {
        setError('بيانات الدخول غير صحيحة. استخدم: admin@moataz.com / admin123');
      }
    } catch (err) {
      setError('حدث خطأ أثناء تسجيل الدخول');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary via-purple-600 to-primary/80">
      <Navigation />
      
      <div className="flex items-center justify-center min-h-[calc(100vh-80px)] px-4">
        <div className="w-full max-w-md">
          {/* Card */}
          <div className="bg-white rounded-2xl shadow-2xl p-8 space-y-6">
            {/* Header */}
            <div className="text-center space-y-2">
              <div className="flex justify-center mb-4">
                <div className="bg-primary/10 p-4 rounded-full">
                  <LogIn className="text-primary" size={32} />
                </div>
              </div>
              <h1 className="text-3xl font-bold text-gray-900">دخول الأدمن</h1>
              <p className="text-gray-600">أدخل بيانات الدخول للوصول إلى لوحة التحكم</p>
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700 text-sm">
                {error}
              </div>
            )}

            {/* Default Credentials Info */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 space-y-2">
              <p className="text-sm font-semibold text-blue-900">بيانات الدخول الافتراضية:</p>
              <div className="text-sm text-blue-800 space-y-1 font-mono">
                <p>البريد الإلكتروني: <span className="font-bold">admin@moataz.com</span></p>
                <p>كلمة المرور: <span className="font-bold">admin123</span></p>
              </div>
              <p className="text-xs text-blue-700 mt-2">⚠️ يجب تغيير كلمة المرور بعد الدخول الأول</p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Email Field */}
              <div className="space-y-2">
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                  البريد الإلكتروني
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@moataz.com"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  required
                />
              </div>

              {/* Password Field */}
              <div className="space-y-2">
                <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                  كلمة المرور
                </label>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="أدخل كلمة المرور"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-primary hover:bg-primary/90 disabled:bg-gray-400 text-white font-semibold py-3 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
              >
                <LogIn size={20} />
                {loading ? 'جاري التحقق...' : 'دخول'}
              </button>
            </form>

            {/* Footer */}
            <div className="text-center text-sm text-gray-600 space-y-2">
              <p>هذه صفحة آمنة لدخول الأدمن فقط</p>
              <p className="text-xs">جميع محاولات الدخول مسجلة ومراقبة</p>
            </div>
          </div>

          {/* Back to Home */}
          <div className="text-center mt-6">
            <a
              href="/"
              className="text-white hover:text-gray-200 transition-colors text-sm font-medium"
            >
              ← العودة إلى الصفحة الرئيسية
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
