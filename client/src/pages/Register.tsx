import { useState } from 'react';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { toast } from 'sonner';
import { trpc } from '@/lib/trpc';

export default function Register() {
  const [, navigate] = useLocation();
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    fullName: '',
    subscribedToNewsletter: false,
  });
  const [isLoading, setIsLoading] = useState(false);

  const registerMutation = trpc.auth.registerVisitor.useMutation({
    onSuccess: () => {
      toast.success('تم التسجيل بنجاح! يرجى تسجيل الدخول.');
      navigate('/login');
    },
    onError: (error: any) => {
      toast.error(error.message || 'حدث خطأ في التسجيل');
    },
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.currentTarget;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.username || !formData.email || !formData.password) {
      toast.error('يرجى ملء جميع الحقول المطلوبة');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      toast.error('كلمات المرور غير متطابقة');
      return;
    }

    if (formData.password.length < 6) {
      toast.error('كلمة المرور يجب أن تكون 6 أحرف على الأقل');
      return;
    }

    setIsLoading(true);
    try {
      await registerMutation.mutateAsync({
        username: formData.username,
        email: formData.email,
        password: formData.password,
        fullName: formData.fullName,
        subscribedToNewsletter: formData.subscribedToNewsletter,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-2">
          <CardTitle className="text-2xl text-center text-primary">إنشاء حساب جديد</CardTitle>
          <CardDescription className="text-center">
            انضم إلى منصة معتز العلقمي الثقافية والتعليمية
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">اسم المستخدم</label>
              <Input
                type="text"
                name="username"
                placeholder="اختر اسم مستخدم"
                value={formData.username}
                onChange={handleChange}
                disabled={isLoading}
                dir="rtl"
              />
            </div>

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
              <label className="text-sm font-medium">الاسم الكامل (اختياري)</label>
              <Input
                type="text"
                name="fullName"
                placeholder="اسمك الكامل"
                value={formData.fullName}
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
                placeholder="أدخل كلمة مرور قوية"
                value={formData.password}
                onChange={handleChange}
                disabled={isLoading}
                dir="ltr"
              />
              <p className="text-xs text-gray-500">6 أحرف على الأقل</p>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">تأكيد كلمة المرور</label>
              <Input
                type="password"
                name="confirmPassword"
                placeholder="أعد إدخال كلمة المرور"
                value={formData.confirmPassword}
                onChange={handleChange}
                disabled={isLoading}
                dir="ltr"
              />
            </div>

            <div className="flex items-center space-x-2 space-x-reverse">
              <Checkbox
                id="newsletter"
                name="subscribedToNewsletter"
                checked={formData.subscribedToNewsletter}
                onCheckedChange={(checked) => 
                  setFormData(prev => ({ ...prev, subscribedToNewsletter: checked as boolean }))
                }
                disabled={isLoading}
              />
              <label htmlFor="newsletter" className="text-sm cursor-pointer">
                أرغب بالاشتراك في النشرة البريدية
              </label>
            </div>

            <Button
              type="submit"
              className="w-full bg-primary hover:bg-primary-dark"
              disabled={isLoading}
            >
              {isLoading ? 'جاري التسجيل...' : 'إنشاء الحساب'}
            </Button>

            <div className="text-center text-sm">
              لديك حساب بالفعل؟{' '}
              <a
              href="/login"
              className="text-primary hover:underline font-medium"
            >
              تسجيل الدخول
            </a>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
