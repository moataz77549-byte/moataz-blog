# ⚡ دليل البدء السريع

ابدأ مع موقع معتز العلقمي في 5 دقائق فقط!

## 🚀 التثبيت والتشغيل

### 1. المتطلبات الأساسية

```bash
# تحقق من إصدار Node.js
node --version  # يجب أن يكون 22 أو أحدث

# تحقق من إصدار pnpm
pnpm --version  # يجب أن يكون 10 أو أحدث
```

إذا لم تكن مثبتة:
- **Node.js:** https://nodejs.org (اختر LTS)
- **pnpm:** `npm install -g pnpm`

### 2. استنساخ المشروع

```bash
# باستخدام HTTPS
git clone https://github.com/YOUR_USERNAME/moataz_blog.git
cd moataz_blog

# أو باستخدام SSH
git clone git@github.com:YOUR_USERNAME/moataz_blog.git
cd moataz_blog
```

### 3. تثبيت المكتبات

```bash
pnpm install
```

### 4. إعداد البيئة

```bash
# نسخ ملف المثال
cp .env.example .env.local

# تحرير الملف بمعلومات قاعدة البيانات الخاصة بك
# nano .env.local
```

**متغيرات البيئة المهمة:**
```env
DATABASE_URL=mysql://user:password@localhost:3306/moataz_blog
JWT_SECRET=your-secret-key-here
```

### 5. إعداد قاعدة البيانات

```bash
# إنشاء الجداول والهجرات
pnpm db:push
```

### 6. بدء خادم التطوير

```bash
pnpm dev
```

افتح المتصفح على: **http://localhost:3000**

## 📝 الخطوات التالية

### إضافة محتوى

1. اذهب إلى **لوحة التحكم** (زر أبيض في القائمة العلوية)
2. انقر على **إدارة المقالات**
3. انقر على **مقالة جديدة**
4. أملأ البيانات:
   - العنوان
   - المحتوى
   - الصورة المصغرة
   - القسم
5. انقر على **حفظ**

### إنشاء أقسام جديدة

1. اذهب إلى **لوحة التحكم**
2. انقر على **إدارة الأقسام**
3. انقر على **قسم جديد**
4. أدخل اسم القسم
5. انقر على **إضافة**

### إدارة المستخدمين

1. اذهب إلى **لوحة التحكم**
2. انقر على **إدارة المستخدمين**
3. أضف مستخدمين جدد أو عدّل الموجودين

## 🧪 الاختبارات

```bash
# تشغيل جميع الاختبارات
pnpm test

# تشغيل اختبار محدد
pnpm test server/blog.test.ts

# تشغيل الاختبارات مع المراقبة
pnpm test --watch
```

## 🏗️ البناء للإنتاج

```bash
# بناء التطبيق
pnpm build

# تشغيل الخادم في بيئة الإنتاج
pnpm start
```

## 🐳 استخدام Docker

```bash
# بناء صورة Docker
docker build -t moataz_blog .

# تشغيل الحاوية
docker run -p 3000:3000 moataz_blog

# أو استخدام docker-compose
docker-compose up
```

## 📁 هيكل المشروع

```
moataz_blog/
├── client/              # الواجهة الأمامية
│   ├── src/
│   │   ├── pages/      # الصفحات الرئيسية
│   │   ├── components/ # مكونات React
│   │   └── index.css   # الأنماط
│   └── public/         # الملفات الثابتة
├── server/             # الخادم
│   ├── routers.ts      # مسارات API
│   └── db.ts           # قاعدة البيانات
├── drizzle/            # الهجرات
├── dist/               # البناء (بعد pnpm build)
└── package.json        # معلومات المشروع
```

## 🔧 الأوامر الشائعة

```bash
# بدء التطوير
pnpm dev

# بناء للإنتاج
pnpm build

# تشغيل الإنتاج
pnpm start

# الاختبارات
pnpm test

# التحقق من الأخطاء
pnpm check

# تنسيق الكود
pnpm format

# تحديث قاعدة البيانات
pnpm db:push
```

## 🌐 الوصول إلى الموقع

### في بيئة التطوير
- **الموقع:** http://localhost:3000
- **لوحة التحكم:** http://localhost:3000/admin

### بعد النشر
- **الموقع:** https://moataz.com
- **لوحة التحكم:** https://moataz.com/admin

## 🔐 المصادقة

### تسجيل الدخول
1. انقر على زر تسجيل الدخول
2. استخدم حسابك على Manus
3. سيتم إعادة توجيهك تلقائياً

### الأدوار
- **مسؤول (Admin):** إدارة كاملة للموقع
- **كاتب (Writer):** إضافة وتعديل المقالات
- **مستخدم (User):** قراءة والتعليق على المقالات

## 📊 الإحصائيات

```bash
# عدد الملفات
find . -type f | wc -l

# حجم المشروع
du -sh .

# عدد السطور البرمجية
find . -name "*.ts" -o -name "*.tsx" | xargs wc -l
```

## 🐛 استكشاف الأخطاء

### الخادم لا يبدأ

```bash
# تحقق من السجلات
pnpm dev

# تأكد من تثبيت المكتبات
pnpm install

# امسح ذاكرة التخزين المؤقت
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

### مشاكل في قاعدة البيانات

```bash
# تحقق من الاتصال
mysql -u user -p -h localhost

# أعد إنشاء الجداول
pnpm db:push

# شاهد الهجرات
ls drizzle/
```

### مشاكل في الواجهة الأمامية

```bash
# امسح ذاكرة المتصفح
# Ctrl+Shift+Delete (Windows/Linux)
# Cmd+Shift+Delete (Mac)

# أعد تحميل الصفحة
# Ctrl+F5 (Windows/Linux)
# Cmd+Shift+R (Mac)
```

## 📚 المزيد من المعلومات

- **README.md:** معلومات شاملة عن المشروع
- **DEPLOYMENT.md:** تعليمات النشر على الخوادم
- **GITHUB_SETUP.md:** إعداد GitHub والنشر التلقائي
- **CONTRIBUTING.md:** دليل المساهمة

## 💬 الدعم

إذا واجهت مشاكل:

1. تحقق من السجلات
2. اقرأ الملفات المرفقة
3. افتح issue على GitHub
4. تواصل معنا على البريد الإلكتروني

## 🎉 مبروك!

أنت الآن جاهز للبدء مع موقع معتز العلقمي!

---

**نصيحة:** احفظ هذا الملف في مكان آمن للرجوع إليه لاحقاً.
