import { useState } from 'react';
import { ArrowRight, Save, X } from 'lucide-react';

interface Article {
  id: number;
  title: string;
  slug: string;
  excerpt: string | null;
  published: number;
  publishedAt: Date | null;
}

interface ArticleEditorProps {
  article: Article | null;
  onSave: (article: Article) => void;
  onCancel: () => void;
}

export default function ArticleEditor({ article, onSave, onCancel }: ArticleEditorProps) {
  const [title, setTitle] = useState(article?.title || '');
  const [slug, setSlug] = useState(article?.slug || '');
  const [excerpt, setExcerpt] = useState(article?.excerpt || '');
  const [content, setContent] = useState('');
  const [published, setPublished] = useState(article?.published || 0);
  const [categoryId, setCategoryId] = useState('1');
  const [thumbnailUrl, setThumbnailUrl] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const generateSlug = (text: string) => {
    return text
      .toLowerCase()
      .replace(/\s+/g, '-')
      .replace(/[^\w-]/g, '');
  };

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTitle = e.target.value;
    setTitle(newTitle);
    if (!article) {
      setSlug(generateSlug(newTitle));
    }
  };

  const handleSave = async () => {
    if (!title.trim()) {
      alert('يرجى إدخال عنوان المقالة');
      return;
    }

    setIsSaving(true);
    try {
      const savedArticle: Article = {
        id: article?.id || Date.now(),
        title,
        slug: slug || generateSlug(title),
        excerpt: excerpt || null,
        published,
        publishedAt: published === 1 ? new Date() : null,
      };
      onSave(savedArticle);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold flex items-center gap-2">
          <ArrowRight className="w-6 h-6" />
          {article ? 'تعديل المقالة' : 'مقالة جديدة'}
        </h2>
        <button
          onClick={onCancel}
          className="p-2 text-muted-foreground hover:text-foreground transition-colors"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Form */}
      <div className="bg-card rounded-lg shadow-md p-6 space-y-6">
        {/* Title */}
        <div>
          <label className="block text-sm font-semibold mb-2">العنوان</label>
          <input
            type="text"
            value={title}
            onChange={handleTitleChange}
            placeholder="أدخل عنوان المقالة"
            className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        {/* Slug */}
        <div>
          <label className="block text-sm font-semibold mb-2">الرابط (Slug)</label>
          <input
            type="text"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            placeholder="article-slug"
            className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-semibold mb-2">القسم</label>
          <select
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="1">مقالات متفرقة</option>
            <option value="2">من بطون الكتب</option>
            <option value="3">سيرة وتاريخ</option>
            <option value="4">معلومات طبية</option>
          </select>
        </div>

        {/* Thumbnail URL */}
        <div>
          <label className="block text-sm font-semibold mb-2">رابط الصورة المصغرة</label>
          <input
            type="url"
            value={thumbnailUrl}
            onChange={(e) => setThumbnailUrl(e.target.value)}
            placeholder="https://example.com/image.jpg"
            className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        {/* Excerpt */}
        <div>
          <label className="block text-sm font-semibold mb-2">النص المختصر</label>
          <textarea
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            placeholder="أدخل نص مختصر للمقالة"
            rows={3}
            className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        {/* Content */}
        <div>
          <label className="block text-sm font-semibold mb-2">محتوى المقالة</label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="أدخل محتوى المقالة هنا..."
            rows={10}
            className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary font-mono text-sm"
          />
          <p className="text-xs text-muted-foreground mt-2">يمكنك استخدام HTML أو Markdown</p>
        </div>

        {/* Status */}
        <div>
          <label className="block text-sm font-semibold mb-2">الحالة</label>
          <div className="flex gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                value="0"
                checked={published === 0}
                onChange={(e) => setPublished(parseInt(e.target.value))}
                className="w-4 h-4"
              />
              <span>مسودة</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                value="1"
                checked={published === 1}
                onChange={(e) => setPublished(parseInt(e.target.value))}
                className="w-4 h-4"
              />
              <span>منشورة</span>
            </label>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-4 pt-6 border-t border-border">
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="btn-primary flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Save className="w-4 h-4" />
            {isSaving ? 'جاري الحفظ...' : 'حفظ المقالة'}
          </button>
          <button
            onClick={onCancel}
            className="btn-secondary"
          >
            إلغاء
          </button>
        </div>
      </div>
    </div>
  );
}
