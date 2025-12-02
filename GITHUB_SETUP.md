# 🚀 تعليمات نشر المشروع على GitHub

هذا الملف يحتوي على تعليمات مفصلة لنشر موقع معتز العلقمي على GitHub وتفعيل النشر التلقائي.

## 📋 المتطلبات

- حساب GitHub (إنشاء حساب مجاني على https://github.com)
- Git مثبت على جهازك
- مفتاح SSH أو Personal Access Token

## 🔑 الخطوة 1: إعداد مفتاح SSH (اختياري لكن موصى به)

```bash
# إنشاء مفتاح SSH جديد
ssh-keygen -t ed25519 -C "your_email@example.com"

# نسخ المفتاح العام
cat ~/.ssh/id_ed25519.pub

# إضافة المفتاح إلى GitHub:
# 1. اذهب إلى https://github.com/settings/keys
# 2. انقر على "New SSH key"
# 3. الصق المفتاح وحفظ
```

## 📦 الخطوة 2: إنشاء مستودع GitHub جديد

### الطريقة الأولى: عبر الويب

1. اذهب إلى https://github.com/new
2. أملأ البيانات التالية:
   - **Repository name:** `moataz_blog`
   - **Description:** منصة ثقافية وتعليمية إسلامية
   - **Visibility:** Public (عام)
   - **Initialize:** لا تختر أي خيارات (سننسخ المستودع الموجود)
3. انقر على "Create repository"

### الطريقة الثانية: عبر GitHub CLI

```bash
# تثبيت GitHub CLI (إذا لم يكن مثبتاً)
# على Ubuntu/Debian:
sudo apt install gh

# على macOS:
brew install gh

# تسجيل الدخول
gh auth login

# إنشاء المستودع
gh repo create moataz_blog --public --source=. --remote=origin --push
```

## 🔄 الخطوة 3: دفع المشروع إلى GitHub

```bash
# الذهاب إلى مجلد المشروع
cd /home/ubuntu/moataz_blog

# إضافة المستودع البعيد (إذا لم تستخدم GitHub CLI)
git remote add origin https://github.com/YOUR_USERNAME/moataz_blog.git

# أو باستخدام SSH
git remote add origin git@github.com:YOUR_USERNAME/moataz_blog.git

# التحقق من المستودع البعيد
git remote -v

# دفع المشروع
git branch -M main
git push -u origin main
```

## 🔐 الخطوة 4: إعداد Secrets للنشر التلقائي

1. اذهب إلى مستودعك على GitHub
2. انقر على "Settings" → "Secrets and variables" → "Actions"
3. أضف الـ Secrets التالية:

### للنشر على خادم الإنتاج:

```
DEPLOY_KEY: مفتاح SSH الخاص بخادم الإنتاج
DEPLOY_HOST: عنوان IP أو اسم النطاق للخادم
DEPLOY_USER: اسم المستخدم على الخادم
DEPLOY_PATH: المسار الكامل للمشروع على الخادم
```

**مثال:**
```
DEPLOY_KEY: -----BEGIN OPENSSH PRIVATE KEY-----
            ...
            -----END OPENSSH PRIVATE KEY-----

DEPLOY_HOST: 192.168.1.100
DEPLOY_USER: ubuntu
DEPLOY_PATH: /var/www/moataz_blog
```

## 🐳 الخطوة 5: إعداد Docker Hub (اختياري)

إذا كنت تريد استخدام Docker:

1. أنشئ حساب على https://hub.docker.com
2. أنشئ Personal Access Token:
   - اذهب إلى https://hub.docker.com/settings/security
   - انقر على "New Access Token"
3. أضف الـ Secrets إلى GitHub:

```
DOCKERHUB_USERNAME: اسم المستخدم
DOCKERHUB_TOKEN: التوكن
```

4. عدّل `.github/workflows/deploy.yml` لاستخدام Docker Hub:

```yaml
- name: Login to Docker Hub
  uses: docker/login-action@v2
  with:
    username: ${{ secrets.DOCKERHUB_USERNAME }}
    password: ${{ secrets.DOCKERHUB_TOKEN }}
```

## 🚀 الخطوة 6: تفعيل GitHub Actions

1. اذهب إلى مستودعك
2. انقر على "Actions"
3. اختر "Build and Deploy"
4. انقر على "Enable workflow"

## 📝 الخطوة 7: إعدادات إضافية

### حماية الفرع الرئيسي

1. اذهب إلى "Settings" → "Branches"
2. انقر على "Add rule"
3. أضف القواعد التالية:
   - Require pull request reviews before merging
   - Require status checks to pass before merging
   - Require branches to be up to date before merging

### إعدادات الصفحات (GitHub Pages)

إذا كنت تريد استضافة الموقع على GitHub Pages:

1. اذهب إلى "Settings" → "Pages"
2. اختر "Deploy from a branch"
3. اختر الفرع `main` والمجلد `dist`

## 🔄 سير العمل

### للتطوير:

```bash
# إنشاء فرع جديد
git checkout -b feature/your-feature

# إجراء التغييرات
# ...

# الالتزام والدفع
git add .
git commit -m "feat: وصف الميزة"
git push origin feature/your-feature

# فتح Pull Request على GitHub
```

### للنشر في الإنتاج:

```bash
# الدفع إلى فرع production
git push origin main:production

# سيتم تشغيل GitHub Actions تلقائياً
# وسيتم نشر التطبيق على الخادم
```

## 📊 مراقبة النشر

1. اذهب إلى "Actions" في مستودعك
2. شاهد حالة البناء والاختبارات
3. تحقق من السجلات إذا حدث خطأ

## 🐛 استكشاف الأخطاء

### خطأ: "Permission denied (publickey)"

```bash
# تأكد من أن مفتاح SSH مضاف إلى ssh-agent
ssh-add ~/.ssh/id_ed25519

# اختبر الاتصال
ssh -T git@github.com
```

### خطأ: "fatal: not a git repository"

```bash
# تأكد من أنك في مجلد المشروع
cd /home/ubuntu/moataz_blog

# تهيئة Git إذا لزم الأمر
git init
```

### خطأ: "failed to push some refs"

```bash
# سحب أحدث التغييرات أولاً
git pull origin main

# ثم حاول الدفع مجدداً
git push origin main
```

## 📚 موارد مفيدة

- [GitHub Documentation](https://docs.github.com)
- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [Git Documentation](https://git-scm.com/doc)
- [SSH Key Setup](https://docs.github.com/en/authentication/connecting-to-github-with-ssh)

## ✅ قائمة التحقق

- [ ] تم إنشاء حساب GitHub
- [ ] تم إنشاء مستودع جديد
- [ ] تم دفع المشروع إلى GitHub
- [ ] تم إضافة Secrets للنشر التلقائي
- [ ] تم تفعيل GitHub Actions
- [ ] تم حماية الفرع الرئيسي
- [ ] تم اختبار النشر التلقائي

## 🎉 تم!

الآن يمكنك:
- تطوير الموقع محلياً
- دفع التغييرات إلى GitHub
- النشر التلقائي على الخادم

---

**للمساعدة:** إذا واجهت أي مشاكل، تفضل بفتح issue على GitHub أو التواصل معنا.
