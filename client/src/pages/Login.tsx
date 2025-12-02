import { useState } from 'react';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { trpc } from '@/lib/trpc';

export default function Login() {
  const [, navigate] = useLocation();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [isLoading, setIsLoading] = useState(false);

  const loginMutation = trpc.auth.loginVisitor.useMutation({
    onSuccess: (data) => {
      toast.success('تم تسجيل الدخول بنجاح!');
      localStorage.setItem('user', JSON.stringify(data.user));
      navigate('/');
    },
    onError: (error: any) => {
      toast.error(error.message || 'حدث خطأ في تسجيل الدخول');
    },
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.currentTarget;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.email || !formData.password) {
      toast.error('يرجى ملء جميع الحقول');
      return;
    }

    setIsLoading(true);
    try {
      await loginMutation.mutateAsync({
        email: formData.email,
        password: formData.password,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-2">
          <CardTitle className="text-2xl text-center text-primary">تسجيل الدخول</CardTitle>
          <CardDescription className="text-center">
            أدخل بيانات حسابك للوصول إلى منصة معتز العلقمي
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">البريد الإلكتروني</label>
              <Input
                type="email"
                name="email"
                placeholder="بريدك الإلكتروني"
                value={formData.email}
                onChange={handleChange}
                disabled={isLoading}
                dir="ltr"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">كلمة المرور</label>
              <Input
                type="password"
                name="password"
                placeholder="أدخل كلمة المرور"
                value={formData.password}
                onChange={handleChange}
                disabled={isLoading}
                dir="ltr"
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-primary hover:bg-primary-dark"
              disabled={isLoading}
            >
              {isLoading ? 'جاري تسجيل الدخول...' : 'تسجيل الدخول'}
            </Button>

            <div className="text-center text-sm">
              ليس لديك حساب؟{' '}
              <a
                href="/register"
                className="text-primary hover:underline font-medium"
              >
                إنشاء حساب جديد
              </a>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
