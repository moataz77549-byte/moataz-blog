# 🚀 دليل النشر والإنتاج

هذا الدليل يشرح كيفية نشر موقع معتز العلقمي على خوادم الإنتاج المختلفة.

## 📋 متطلبات النشر

- Node.js 22 أو أحدث
- pnpm 10 أو أحدث
- قاعدة بيانات MySQL 8+ أو TiDB
- خادم ويب (Nginx أو Apache)
- شهادة SSL (HTTPS)

## 🔧 خطوات النشر

### 1. تحضير الخادم

```bash
# تحديث النظام
sudo apt update && sudo apt upgrade -y

# تثبيت Node.js
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt install -y nodejs

# تثبيت pnpm
npm install -g pnpm

# تثبيت Git
sudo apt install -y git
```

### 2. استنساخ المشروع

```bash
# إنشاء مجلد للمشروع
sudo mkdir -p /var/www/moataz_blog
cd /var/www/moataz_blog

# استنساخ المشروع من GitHub
sudo git clone https://github.com/yourusername/moataz_blog.git .

# تعيين الأذونات
sudo chown -R $USER:$USER /var/www/moataz_blog
```

### 3. إعداد البيئة

```bash
# تثبيت المكتبات
pnpm install

# إنشاء ملف .env.local
cp .env.example .env.local

# تعديل متغيرات البيئة
nano .env.local
```

### 4. إعداد قاعدة البيانات

```bash
# إنشاء قاعدة البيانات
mysql -u root -p -e "CREATE DATABASE moataz_blog CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"

# إنشاء المستخدم
mysql -u root -p -e "CREATE USER 'moataz'@'localhost' IDENTIFIED BY 'your-secure-password';"
mysql -u root -p -e "GRANT ALL PRIVILEGES ON moataz_blog.* TO 'moataz'@'localhost';"
mysql -u root -p -e "FLUSH PRIVILEGES;"

# تطبيق الهجرات
pnpm db:push
```

### 5. بناء المشروع

```bash
# بناء الواجهة الأمامية والخادم
pnpm build

# التحقق من البناء
ls -la dist/
```

### 6. إعداد PM2 (لإدارة العملية)

```bash
# تثبيت PM2
npm install -g pm2

# إنشاء ملف التكوين
cat > ecosystem.config.js << 'EOF'
module.exports = {
  apps: [
    {
      name: 'moataz_blog',
      script: './dist/index.js',
      instances: 'max',
      exec_mode: 'cluster',
      env: {
        NODE_ENV: 'production',
        PORT: 3000
      },
      error_file: './logs/err.log',
      out_file: './logs/out.log',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      merge_logs: true,
      autorestart: true,
      watch: false,
      max_memory_restart: '1G'
    }
  ]
};
EOF

# بدء التطبيق
pm2 start ecosystem.config.js

# حفظ عملية PM2
pm2 save

# إعداد PM2 للبدء التلقائي عند إعادة التشغيل
pm2 startup
```

### 7. إعداد Nginx

```bash
# تثبيت Nginx
sudo apt install -y nginx

# إنشاء ملف التكوين
sudo cat > /etc/nginx/sites-available/moataz_blog << 'EOF'
upstream moataz_blog {
    server localhost:3000;
    keepalive 64;
}

server {
    listen 80;
    server_name moataz.com www.moataz.com;
    
    # إعادة التوجيه إلى HTTPS
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name moataz.com www.moataz.com;
    
    # شهادات SSL
    ssl_certificate /etc/letsencrypt/live/moataz.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/moataz.com/privkey.pem;
    
    # إعدادات SSL
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;
    ssl_prefer_server_ciphers on;
    ssl_session_cache shared:SSL:10m;
    ssl_session_timeout 10m;
    
    # الملفات الثابتة
    location ~* ^/(assets|public)/ {
        root /var/www/moataz_blog;
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
    
    # الملفات الثابتة الأخرى
    location ~* \.(jpg|jpeg|png|gif|ico|css|js|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
    
    # الوكيل إلى Node.js
    location / {
        proxy_pass http://moataz_blog;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
    
    # حد من حجم الطلب
    client_max_body_size 50M;
    
    # ضغط
    gzip on;
    gzip_types text/plain text/css text/xml text/javascript application/x-javascript application/xml+rss application/javascript application/json;
    gzip_min_length 1000;
}
EOF

# تفعيل الموقع
sudo ln -s /etc/nginx/sites-available/moataz_blog /etc/nginx/sites-enabled/

# اختبار التكوين
sudo nginx -t

# إعادة تشغيل Nginx
sudo systemctl restart nginx
```

### 8. إعداد شهادة SSL (Let's Encrypt)

```bash
# تثبيت Certbot
sudo apt install -y certbot python3-certbot-nginx

# الحصول على شهادة SSL
sudo certbot certonly --nginx -d moataz.com -d www.moataz.com

# تجديد تلقائي
sudo systemctl enable certbot.timer
sudo systemctl start certbot.timer
```

### 9. إعداد النسخ الاحتياطية

```bash
# إنشاء سكريبت النسخ الاحتياطية
cat > /var/www/moataz_blog/backup.sh << 'EOF'
#!/bin/bash

BACKUP_DIR="/var/backups/moataz_blog"
DATE=$(date +%Y%m%d_%H%M%S)
DB_NAME="moataz_blog"
DB_USER="moataz"

# إنشاء مجلد النسخ الاحتياطية
mkdir -p $BACKUP_DIR

# نسخ احتياطية لقاعدة البيانات
mysqldump -u $DB_USER -p$DB_PASSWORD $DB_NAME | gzip > $BACKUP_DIR/db_$DATE.sql.gz

# نسخ احتياطية للملفات
tar -czf $BACKUP_DIR/files_$DATE.tar.gz /var/www/moataz_blog

# حذف النسخ الاحتياطية القديمة (أكثر من 30 يوم)
find $BACKUP_DIR -type f -mtime +30 -delete

echo "Backup completed: $DATE"
EOF

chmod +x /var/www/moataz_blog/backup.sh

# إضافة مهمة cron للنسخ الاحتياطية اليومية
(crontab -l 2>/dev/null; echo "0 2 * * * /var/www/moataz_blog/backup.sh") | crontab -
```

### 10. مراقبة التطبيق

```bash
# عرض حالة التطبيق
pm2 status

# عرض السجلات
pm2 logs moataz_blog

# إعادة تشغيل التطبيق
pm2 restart moataz_blog

# إيقاف التطبيق
pm2 stop moataz_blog
```

## 🔄 تحديث الموقع

```bash
# سحب أحدث التغييرات
cd /var/www/moataz_blog
git pull origin main

# تثبيت المكتبات الجديدة
pnpm install

# تطبيق هجرات قاعدة البيانات
pnpm db:push

# بناء المشروع
pnpm build

# إعادة تشغيل التطبيق
pm2 restart moataz_blog
```

## 🐛 استكشاف الأخطاء

### التطبيق لا يبدأ

```bash
# تحقق من السجلات
pm2 logs moataz_blog

# تحقق من متغيرات البيئة
cat .env.local

# تحقق من قاعدة البيانات
mysql -u moataz -p -e "USE moataz_blog; SHOW TABLES;"
```

### مشاكل في الأداء

```bash
# تحقق من استخدام الذاكرة
pm2 monit

# تحقق من سجلات Nginx
sudo tail -f /var/log/nginx/error.log
```

### مشاكل في SSL

```bash
# تحقق من شهادة SSL
sudo certbot certificates

# تجديد يدوي
sudo certbot renew --dry-run
```

## 📊 المراقبة والإحصائيات

```bash
# تثبيت مراقب PM2
pm2 install pm2-auto-pull

# تثبيت مراقب الموارد
pm2 install pm2-logrotate

# عرض لوحة التحكم
pm2 web
```

## 🔐 الأمان

- تأكد من تحديث جميع المكتبات بانتظام: `pnpm update`
- استخدم كلمات مرور قوية لقاعدة البيانات
- فعّل جدار الحماية: `sudo ufw enable`
- استخدم HTTPS فقط
- قم بتحديث النظام بانتظام: `sudo apt update && sudo apt upgrade`
- استخدم مفاتيح SSH بدلاً من كلمات المرور

## 📞 الدعم

إذا واجهت أي مشاكل، يرجى:
1. التحقق من السجلات
2. مراجعة هذا الدليل
3. فتح issue على GitHub
4. التواصل مع الفريق

---

**آخر تحديث:** ديسمبر 2024
