# مرحلة البناء
FROM node:22-alpine AS builder

WORKDIR /app

# تثبيت pnpm
RUN npm install -g pnpm

# نسخ ملفات المشروع
COPY package.json pnpm-lock.yaml ./

# تثبيت المكتبات
RUN pnpm install --frozen-lockfile

# نسخ باقي الملفات
COPY . .

# بناء المشروع
RUN pnpm build

# مرحلة الإنتاج
FROM node:22-alpine

WORKDIR /app

# تثبيت pnpm
RUN npm install -g pnpm

# نسخ ملفات package.json
COPY package.json pnpm-lock.yaml ./

# تثبيت المكتبات في بيئة الإنتاج فقط
RUN pnpm install --frozen-lockfile --prod

# نسخ ملفات البناء من مرحلة البناء
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/drizzle ./drizzle

# إنشاء مجلد السجلات
RUN mkdir -p /app/logs

# تعيين المستخدم غير الجذر
RUN addgroup -g 1001 -S nodejs
RUN adduser -S nodejs -u 1001
USER nodejs

# تعريض المنفذ
EXPOSE 3000

# متغيرات البيئة الافتراضية
ENV NODE_ENV=production
ENV PORT=3000

# فحص صحة الحاوية
HEALTHCHECK --interval=30s --timeout=10s --start-period=40s --retries=3 \
    CMD node -e "require('http').get('http://localhost:3000', (r) => {if (r.statusCode !== 200) throw new Error(r.statusCode)})"

# أمر البدء
CMD ["node", "dist/index.js"]
