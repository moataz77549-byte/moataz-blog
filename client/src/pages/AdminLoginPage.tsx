import { useState } from 'react';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { trpc } from '@/lib/trpc';

export default function AdminLoginPage() {
  const [, navigate] = useLocation();
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  });
  const [isLoading, setIsLoading] = useState(false);

  const loginMutation = trpc.auth.loginAdmin.useMutation({
    onSuccess: (data) => {
      toast.success('تم تسجيل الدخول كمسؤول بنجاح!');
      localStorage.setItem('admin', JSON.stringify(data.admin));
      navigate('/admin-dashboard');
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
    
    if (!formData.username || !formData.password) {
      toast.error('يرجى ملء جميع الحقول');
      return;
    }

    setIsLoading(true);
    try {
      await loginMutation.mutateAsync({
        username: formData.username,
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
          <CardTitle className="text-2xl text-center text-primary">دخول المسؤول</CardTitle>
          <CardDescription className="text-center">
            أدخل بيانات حسابك الإداري
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">اسم المستخدم</label>
              <Input
                type="text"
                name="username"
                placeholder="اسم المستخدم الإداري"
                value={formData.username}
                onChange={handleChange}
                disabled={isLoading}
                dir="rtl"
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
              {isLoading ? 'جاري تسجيل الدخول...' : 'دخول'}
            </Button>

            <div className="text-center text-sm">
              <a
                href="/"
                className="text-primary hover:underline font-medium"
              >
                العودة للرئيسية
              </a>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
