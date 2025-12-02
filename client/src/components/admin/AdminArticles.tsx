import { useState } from 'react';
import { Plus, Edit2, Trash2, Eye } from 'lucide-react';
import ArticleEditor from './ArticleEditor';

interface Article {
  id: number;
  title: string;
  slug: string;
  excerpt: string | null;
  published: number;
  publishedAt: Date | null;
}

export default function AdminArticles() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [showEditor, setShowEditor] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  const handleNewArticle = () => {
    setSelectedArticle(null);
    setShowEditor(true);
  };

  const handleEditArticle = (article: Article) => {
    setSelectedArticle(article);
    setShowEditor(true);
  };

  const handleDeleteArticle = (id: number) => {
    if (confirm('هل أنت متأكد من حذف هذه المقالة؟')) {
      setArticles(articles.filter(a => a.id !== id));
    }
  };

  const handleSaveArticle = (article: Article) => {
    if (selectedArticle) {
      setArticles(articles.map(a => a.id === article.id ? article : a));
    } else {
      setArticles([...articles, article]);
    }
    setShowEditor(false);
  };

  if (showEditor) {
    return (
      <ArticleEditor
        article={selectedArticle}
        onSave={handleSaveArticle}
        onCancel={() => setShowEditor(false)}
      />
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold">إدارة المقالات</h2>
        <button
          onClick={handleNewArticle}
          className="btn-primary flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          مقالة جديدة
        </button>
      </div>

      {articles.length === 0 ? (
        <div className="text-center py-12 bg-card rounded-lg">
          <p className="text-muted-foreground mb-4">لا توجد مقالات حالياً</p>
          <button
            onClick={handleNewArticle}
            className="btn-primary"
          >
            إنشاء مقالة جديدة
          </button>
        </div>
      ) : (
        <div className="bg-card rounded-lg shadow-md overflow-hidden">
          <table className="w-full">
            <thead className="bg-muted">
              <tr>
                <th className="px-6 py-4 text-right font-semibold">العنوان</th>
                <th className="px-6 py-4 text-right font-semibold">الحالة</th>
                <th className="px-6 py-4 text-right font-semibold">التاريخ</th>
                <th className="px-6 py-4 text-right font-semibold">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {articles.map(article => (
                <tr key={article.id} className="hover:bg-muted/50 transition-colors">
                  <td className="px-6 py-4">{article.title}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      article.published === 1
                        ? 'bg-green-100 text-green-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {article.published === 1 ? 'منشورة' : 'مسودة'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">
                    {article.publishedAt
                      ? new Date(article.publishedAt).toLocaleDateString('ar-EG')
                      : '-'}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEditArticle(article)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="تعديل"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteArticle(article.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="حذف"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <button
                        className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                        title="عرض"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
