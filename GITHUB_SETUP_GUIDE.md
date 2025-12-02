# دليل نشر موقع معتز العلقمي على GitHub

## المتطلبات
- حساب GitHub
- Git مثبت على جهازك
- Node.js و pnpm

## خطوات النشر على GitHub

### 1. إنشاء مستودع جديد على GitHub
```bash
# اذهب إلى https://github.com/new
# أنشئ مستودع باسم: moataz-blog
# اختر: Public (عام)
# لا تضيف README أو .gitignore (سيتم استخدام الموجود)
```

### 2. إضافة المستودع البعيد
```bash
cd /path/to/moataz_blog
git remote add origin https://github.com/YOUR_USERNAME/moataz-blog.git
git branch -M main
git push -u origin main
```

### 3. التحقق من النشر
```bash
# تحقق من أن جميع الملفات تم دفعها
git log --oneline
git remote -v
```

## هيكل المشروع على GitHub

```
moataz-blog/
├── client/                 # الواجهة الأمامية (React)
│   ├── src/
│   │   ├── pages/         # صفحات الموقع
│   │   ├── components/    # مكونات React
│   │   └── lib/           # مكتبات مساعدة
│   └── public/            # ملفات ثابتة
├── server/                # الخادم (Express + tRPC)
│   ├── routers.ts         # API endpoints
│   ├── db.ts              # دوال قاعدة البيانات
│   └── _core/             # إعدادات أساسية
├── drizzle/               # قاعدة البيانات
│   └── schema.ts          # تعريف الجداول
├── dist/                  # ملفات الإنتاج (بعد البناء)
├── package.json           # المتطلبات والسكريبتات
├── vite.config.ts         # إعدادات Vite
└── README.md              # التوثيق الرئيسي
```

## الملفات المهمة

- **README.md** - التوثيق الرئيسي
- **DEPLOYMENT.md** - تعليمات النشر على خوادم الإنتاج
- **ADMIN_GUIDE.md** - دليل الأدمن
- **PWA_GUIDE.md** - دليل تطبيق الويب التقدمي
- **ANDROID_APP.md** - دليل تطبيق Android
- **.env.example** - متغيرات البيئة المثال

## الخطوات التالية

1. **استنساخ المستودع محلياً**
   ```bash
   git clone https://github.com/YOUR_USERNAME/moataz-blog.git
   cd moataz-blog
   ```

2. **تثبيت المتطلبات**
   ```bash
   pnpm install
   ```

3. **إعداد متغيرات البيئة**
   ```bash
   cp .env.example .env.local
   # عدّل القيم حسب احتياجاتك
   ```

4. **تشغيل الخادم التطويري**
   ```bash
   pnpm dev
   ```

5. **بناء النسخة الإنتاجية**
   ```bash
   pnpm build
   pnpm start
   ```

## الأوامر المهمة

```bash
# التطوير
pnpm dev              # تشغيل خادم التطوير

# الاختبار
pnpm test             # تشغيل الاختبارات

# الإنتاج
pnpm build            # بناء النسخة الإنتاجية
pnpm start            # تشغيل النسخة الإنتاجية

# قاعدة البيانات
pnpm db:push          # تطبيق التغييرات على قاعدة البيانات

# التنسيق
pnpm format           # تنسيق الكود
```

## الدعم والمساعدة

للمزيد من المعلومات، راجع:
- [README.md](./README.md) - التوثيق الشامل
- [DEPLOYMENT.md](./DEPLOYMENT.md) - تعليمات النشر
- [ADMIN_GUIDE.md](./ADMIN_GUIDE.md) - دليل الأدمن
