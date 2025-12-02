# التثبيت السريع لموقع معتز العلقمي

## ⚡ البدء في 5 دقائق

### 1️⃣ استنساخ المستودع
```bash
git clone https://github.com/moataz77549-byte/moataz-blog.git
cd moataz-blog
```

### 2️⃣ تثبيت المتطلبات
```bash
pnpm install
```

### 3️⃣ إعداد قاعدة البيانات
```bash
# انسخ ملف المثال
cp .env.example .env.local

# حدّث القيم في .env.local (اختياري)
# DATABASE_URL=your_database_url
```

### 4️⃣ تشغيل الموقع
```bash
pnpm dev
```

✅ الموقع متاح الآن على: **http://localhost:3000**

---

## 🔑 بيانات الدخول الافتراضية

### دخول الأدمن
- **الرابط:** http://localhost:3000/admin-login-page
- **اسم المستخدم:** `admin`
- **كلمة المرور:** `admin123`

⚠️ **غيّر هذه البيانات فوراً بعد التثبيت!**

### إنشاء حساب مستخدم عادي
1. اذهب إلى http://localhost:3000/register
2. أنشئ حساب جديد
3. سجّل الدخول من http://localhost:3000/login

---

## 📋 الأوامر الأساسية

```bash
# التطوير
pnpm dev                # تشغيل خادم التطوير

# الاختبار
pnpm test               # تشغيل الاختبارات

# الإنتاج
pnpm build              # بناء النسخة الإنتاجية
pnpm start              # تشغيل النسخة الإنتاجية

# قاعدة البيانات
pnpm db:push            # تطبيق التغييرات

# التنسيق
pnpm format             # تنسيق الكود
```

---

## 🌐 الصفحات الرئيسية

| الصفحة | الرابط |
|--------|--------|
| الرئيسية | http://localhost:3000/ |
| التسجيل | http://localhost:3000/register |
| الدخول | http://localhost:3000/login |
| دخول الأدمن | http://localhost:3000/admin-login-page |
| لوحة التحكم | http://localhost:3000/admin |

---

## 🆘 استكشاف الأخطاء

### الخادم لا يعمل
```bash
# تأكد من تثبيت المتطلبات
pnpm install

# حاول مرة أخرى
pnpm dev
```

### خطأ في قاعدة البيانات
```bash
# تأكد من متغيرات البيئة في .env.local
# ثم طبّق التغييرات
pnpm db:push
```

### منفذ 3000 مستخدم
```bash
# استخدم منفذ مختلف
PORT=3001 pnpm dev
```

---

## 📚 المزيد من المعلومات

- [COMPLETE_GUIDE.md](./COMPLETE_GUIDE.md) - دليل شامل
- [ADMIN_GUIDE.md](./ADMIN_GUIDE.md) - دليل الأدمن
- [DEPLOYMENT.md](./DEPLOYMENT.md) - تعليمات النشر
- [README.md](./README.md) - التوثيق الرئيسي

---

**استمتع بالموقع! 🎉**
