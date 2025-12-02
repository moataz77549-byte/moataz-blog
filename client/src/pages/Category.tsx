import { useEffect, useState } from 'react';
import { useRoute, Link } from 'wouter';
import { trpc } from '@/lib/trpc';
import { ArrowRight, Calendar, Heart, Share2 } from 'lucide-react';
import Navigation from '@/components/Navigation';

interface Article {
  id: number;
  title: string;
  slug: string;
  excerpt: string | null;
  thumbnailUrl: string | null;
  categoryId: number;
  publishedAt: Date | null;
}

interface Category {
  id: number;
  name: string;
  slug: string;
  description: string | null;
}

const categoryMap: Record<string, string> = {
  'articles': 'مقالات متفرقة',
  'books': 'من بطون الكتب',
  'history': 'سيرة وتاريخ',
  'medical': 'معلومات طبية'
};

export default function Category() {
  const [, params] = useRoute('/category/:slug');
  const categorySlug = params?.slug as string;

  const [articles, setArticles] = useState<Article[]>([]);
  const [category, setCategory] = useState<Category | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch all categories to find the one we need
  const { data: categoriesData } = trpc.categories.list.useQuery();

  // Fetch articles
  const { data: articlesData } = trpc.articles.list.useQuery({ limit: 20 });

  useEffect(() => {
    if (categoriesData) {
      const categories = Array.isArray(categoriesData) ? categoriesData : [];
      const found = categories.find(c => c.slug === categorySlug);
      if (found) {
        setCategory(found as Category);
      }
    }
  }, [categoriesData, categorySlug]);

  useEffect(() => {
    if (articlesData) {
      const allArticles = Array.isArray(articlesData) ? articlesData : [];
      if (category) {
        const filtered = allArticles.filter(a => a.categoryId === category.id);
        setArticles(filtered as Article[]);
      }
      setIsLoading(false);
    }
  }, [articlesData, category]);

  const formatDate = (date: Date | null) => {
    if (!date) return '';
    return new Date(date).toLocaleDateString('ar-EG', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const categoryTitle = categoryMap[categorySlug] || 'القسم';

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <Navigation />

      {/* Category Header */}
      <div className="bg-muted/30 py-12">
        <div className="container">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{categoryTitle}</h1>
          {category?.description && (
            <p className="text-lg text-muted-foreground">{category.description}</p>
          )}
        </div>
      </div>

      {/* Articles Grid */}
      <main className="container py-12">
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="article-card animate-pulse">
                <div className="h-48 bg-muted"></div>
                <div className="article-card-content">
                  <div className="h-6 bg-muted rounded mb-2"></div>
                  <div className="h-4 bg-muted rounded mb-4 w-3/4"></div>
                  <div className="h-4 bg-muted rounded mb-4"></div>
                  <div className="h-4 bg-muted rounded w-2/3"></div>
                </div>
              </div>
            ))}
          </div>
        ) : articles.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg mb-6">لا توجد مقالات في هذا القسم حالياً</p>
            <Link href="/" className="btn-primary inline-flex items-center gap-2">
              <ArrowRight className="w-4 h-4" />
              العودة للرئيسية
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map(article => (
              <article key={article.id} className="article-card">
                {article.thumbnailUrl && (
                  <img
                    src={article.thumbnailUrl}
                    alt={article.title}
                    className="article-card-image"
                  />
                )}
                <div className="article-card-content">
                  <h3 className="article-card-title">
                    <Link href={`/article/${article.slug}`} className="hover:text-primary">
                      {article.title}
                    </Link>
                  </h3>
                  <p className="article-card-excerpt">{article.excerpt}</p>
                  <div className="article-card-meta mb-4">
                    <span>{formatDate(article.publishedAt)}</span>
                  </div>
                  <Link
                    href={`/article/${article.slug}`}
                    className="btn-primary text-sm inline-block"
                  >
                    قراءة المزيد
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground mt-16">
        <div className="container py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h4 className="text-lg font-bold mb-4">عن الموقع</h4>
              <p className="text-primary-foreground/80">
                منصة ثقافية وتعليمية إسلامية تهدف إلى نشر المعرفة والثقافة الإسلامية الصحيحة.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">الأقسام</h4>
              <ul className="space-y-2 text-primary-foreground/80">
                <li><Link href="/category/articles">مقالات متفرقة</Link></li>
                <li><Link href="/category/books">من بطون الكتب</Link></li>
                <li><Link href="/category/history">سيرة وتاريخ</Link></li>
                <li><Link href="/category/medical">معلومات طبية</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">تواصل معنا</h4>
              <ul className="space-y-2 text-primary-foreground/80">
                <li>البريد الإلكتروني: info@moataz.com</li>
                <li>الهاتف: +966 50 123 4567</li>
                <li>العنوان: الرياض، المملكة العربية السعودية</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-primary-foreground/20 pt-8 text-center">
            <p className="text-primary-foreground/80">
              حقوق النشر محفوظة لمعتز العلقمي © 2024 جميع الحقوق محفوظة
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
