# 🚀 نشر المشروع على GitHub

دليل شامل لنشر موقع معتز العلقمي على GitHub والبدء في التطوير المشترك.

## 📋 المتطلبات

قبل البدء، تأكد من أن لديك:

1. **حساب GitHub** - سجل على [github.com](https://github.com)
2. **Git مثبت** - تحميل من [git-scm.com](https://git-scm.com)
3. **محرر نصوص** - VS Code أو أي محرر آخر
4. **Node.js و npm** - تحميل من [nodejs.org](https://nodejs.org)

## 🔑 إعداد Git

### الخطوة 1: تكوين Git

افتح Terminal/Command Prompt وأدخل:

```bash
git config --global user.name "اسمك"
git config --global user.email "بريدك@example.com"
```

### الخطوة 2: إنشاء مفتاح SSH (اختياري لكن موصى به)

```bash
ssh-keygen -t ed25519 -C "بريدك@example.com"
```

ثم أضف المفتاح إلى GitHub:
1. اذهب إلى Settings → SSH and GPG keys
2. انقر "New SSH key"
3. الصق المفتاح العام

## 📁 إنشاء مستودع على GitHub

### الخطوة 1: إنشاء مستودع جديد

1. اذهب إلى [github.com/new](https://github.com/new)
2. أدخل اسم المستودع: `moataz-blog`
3. أدخل الوصف: "منصة ثقافية وتعليمية إسلامية"
4. اختر **Public** (عام) أو **Private** (خاص)
5. لا تختر "Initialize this repository with"
6. انقر **Create repository**

### الخطوة 2: نسخ رابط المستودع

ستظهر صفحة بها أوامر Git. انسخ رابط HTTPS أو SSH:

```
https://github.com/username/moataz-blog.git
```

أو

```
git@github.com:username/moataz-blog.git
```

## 🔄 دفع المشروع إلى GitHub

### الطريقة 1: إذا كان لديك مشروع محلي بالفعل

```bash
cd /path/to/moataz_blog

# أضف المستودع البعيد
git remote add origin https://github.com/username/moataz-blog.git

# غيّر اسم الفرع الرئيسي إلى main (اختياري)
git branch -M main

# ادفع المشروع
git push -u origin main
```

### الطريقة 2: استنساخ المستودع الفارغ

```bash
# استنسخ المستودع
git clone https://github.com/username/moataz-blog.git

# انسخ ملفات المشروع إلى المجلد
cp -r /path/to/moataz_blog/* ./moataz-blog/

# ادخل المجلد
cd moataz-blog

# أضف الملفات
git add .

# أنشئ التزام أول
git commit -m "Initial commit: معتز العلقمي - منصة ثقافية وتعليمية"

# ادفع
git push -u origin main
```

## 📦 إعداد المشروع للمستخدمين الآخرين

### ملف README.md

تأكد من وجود ملف README.md شامل يحتوي على:

- ✅ وصف المشروع
- ✅ المتطلبات
- ✅ خطوات التثبيت
- ✅ كيفية التشغيل
- ✅ كيفية المساهمة
- ✅ الترخيص

### ملف .gitignore

تأكد من وجود ملف `.gitignore` يحتوي على:

```
node_modules/
dist/
.env
.env.local
.DS_Store
*.log
.vscode/
.idea/
```

### ملف LICENSE

أضف ملف ترخيص (اختياري):

```bash
# MIT License
touch LICENSE
```

## 🔐 إدارة المتغيرات البيئية

### ملف .env.example

أنشئ ملف `.env.example` بدون القيم الحساسة:

```env
DATABASE_URL=mysql://user:password@localhost/dbname
JWT_SECRET=your_jwt_secret_here
VITE_APP_TITLE=معتز العلقمي
VITE_APP_LOGO=/logo.png
```

### تعليمات للمستخدمين الجدد

أضف تعليمات في README:

```markdown
## الإعداد

1. استنسخ المستودع
2. انسخ `.env.example` إلى `.env`
3. أضف قيمك الخاصة
4. شغّل `pnpm install`
5. شغّل `pnpm dev`
```

## 🌿 إدارة الفروع

### إنشاء فرع للميزات الجديدة

```bash
# أنشئ فرع جديد
git checkout -b feature/new-feature

# اعمل على الميزة
# ...

# أضف التغييرات
git add .

# التزم
git commit -m "feat: إضافة ميزة جديدة"

# ادفع الفرع
git push origin feature/new-feature
```

### إنشاء Pull Request

1. اذهب إلى مستودعك على GitHub
2. انقر "Compare & pull request"
3. أضف وصف التغييرات
4. انقر "Create pull request"

## 🔄 التحديثات والصيانة

### سحب التحديثات من GitHub

```bash
# سحب أحدث التحديثات
git pull origin main
```

### دفع التحديثات

```bash
# أضف التغييرات
git add .

# التزم
git commit -m "تحديث: وصف التغييرات"

# ادفع
git push origin main
```

## 📊 إعدادات المستودع

### الإعدادات الموصى بها

1. **Settings → General**
   - ✅ فعّل "Automatically delete head branches"
   - ✅ فعّل "Allow auto-merge"

2. **Settings → Branches**
   - أضف قاعدة حماية للفرع `main`
   - اطلب مراجعة قبل الدمج

3. **Settings → Actions**
   - فعّل GitHub Actions للاختبار التلقائي

## 🤝 التعاون

### دعوة المتعاونين

1. اذهب إلى **Settings → Collaborators**
2. انقر **Add people**
3. ابحث عن اسم المستخدم
4. اختر الصلاحيات المناسبة

### أنواع الصلاحيات

| الصلاحية | الوصف |
|---------|-------|
| **Pull** | عرض فقط |
| **Triage** | عرض + إدارة Issues |
| **Push** | عرض + تعديل |
| **Maintain** | إدارة كاملة |
| **Admin** | جميع الصلاحيات |

## 📈 إحصائيات المستودع

### عرض الإحصائيات

1. اذهب إلى **Insights**
2. اختر **Network** لرؤية الفروع
3. اختر **Traffic** لرؤية الزيارات
4. اختر **Pulse** لرؤية النشاط

## 🚀 النشر التلقائي

### إعداد GitHub Actions

أنشئ ملف `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm install
      - run: npm run build
      - run: npm run test
```

## 📝 أفضل الممارسات

### رسائل الالتزام

استخدم رسائل واضحة:

```
feat: إضافة ميزة جديدة
fix: إصلاح خطأ
docs: تحديث التوثيق
style: تنسيق الكود
refactor: إعادة هيكلة
test: إضافة اختبارات
chore: تحديثات الصيانة
```

### نسخة احتياطية منتظمة

```bash
# إنشاء نسخة احتياطية محلية
git clone --mirror https://github.com/username/moataz-blog.git moataz-blog.git
```

## 🆘 استكشاف الأخطاء

### خطأ: "fatal: not a git repository"

```bash
# أنشئ مستودع جديد
git init
git remote add origin https://github.com/username/moataz-blog.git
```

### خطأ: "Permission denied (publickey)"

```bash
# تحقق من مفتاح SSH
ssh -T git@github.com

# أعد إنشاء المفتاح إذا لزم الأمر
ssh-keygen -t ed25519 -C "بريدك@example.com"
```

### خطأ: "Merge conflict"

```bash
# حل التضارب يدوياً
git status

# بعد الحل
git add .
git commit -m "Merge: حل التضارب"
git push
```

## 📚 موارد إضافية

- [GitHub Docs](https://docs.github.com)
- [Git Documentation](https://git-scm.com/doc)
- [GitHub Learning Lab](https://lab.github.com)

---

**آخر تحديث:** ديسمبر 2024

**الإصدار:** 1.0.0

**الحالة:** ✅ جاهز للنشر
