import { useEffect, useState } from 'react';
import { trpc } from '@/lib/trpc';
import { Link } from 'wouter';
import { Heart, MessageCircle, Share2 } from 'lucide-react';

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
}

export default function Home() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [recentArticles, setRecentArticles] = useState<Article[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch categories
  const { data: categoriesData } = trpc.categories.list.useQuery();

  // Fetch articles
  const { data: articlesData } = trpc.articles.list.useQuery({ limit: 10 });

  useEffect(() => {
    if (categoriesData) {
      setCategories(categoriesData as Category[]);
    }
  }, [categoriesData]);

  useEffect(() => {
    if (articlesData) {
      const articlesArray = Array.isArray(articlesData) ? articlesData : [];
      setArticles(articlesArray as Article[]);
      setRecentArticles(articlesArray.slice(0, 3) as Article[]);
      setIsLoading(false);
    }
  }, [articlesData]);

  const getCategoryName = (categoryId: number) => {
    const category = categories.find(c => c.id === categoryId);
    return category?.name || 'غير مصنف';
  };

  const formatDate = (date: Date | null) => {
    if (!date) return '';
    return new Date(date).toLocaleDateString('ar-EG', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-primary text-primary-foreground sticky top-0 z-50 shadow-lg">
        <div className="container py-6">
          <div className="flex flex-col items-center mb-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-2">معتز العلقمي</h1>
            <div className="flex gap-4 mb-4">
              <a href="#" className="hover:opacity-80 transition-opacity" title="فيسبوك">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a href="#" className="hover:opacity-80 transition-opacity" title="إنستغرام">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 22.5C6.2 22.5 1.5 17.8 1.5 12S6.2 1.5 12 1.5 22.5 6.2 22.5 12 17.8 22.5 12 22.5zm3.5-12c0 1.933-1.567 3.5-3.5 3.5S8.5 13.933 8.5 12 10.067 8.5 12 8.5s3.5 1.567 3.5 3.5z"/>
                </svg>
              </a>
              <a href="#" className="hover:opacity-80 transition-opacity" title="X (تويتر)">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.514l-5.106-6.694-5.829 6.694H2.422l7.723-8.835L1.254 2.25h6.554l4.882 6.467 5.633-6.467zM16.9 20.03h1.83L7.217 4.126H5.27L16.9 20.03z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Marquee */}
          <div className="marquee bg-muted/30 rounded-lg py-3 px-4">
            <div className="marquee-content text-sm font-semibold">
              ثقافي – تعليمي – إسلامي – طبي &nbsp;&nbsp;&nbsp;&nbsp;
              ثقافي – تعليمي – إسلامي – طبي &nbsp;&nbsp;&nbsp;&nbsp;
              ثقافي – تعليمي – إسلامي – طبي
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-muted text-foreground shadow-md sticky top-16 z-40">
        <div className="container">
          <ul className="flex flex-wrap justify-center gap-2 md:gap-4 py-3 text-sm md:text-base">
            <li><Link href="/" className="hover:text-primary transition-colors font-semibold">الرئيسية</Link></li>
            <li className="hidden md:block">|</li>
            <li><Link href="/category/articles" className="hover:text-primary transition-colors">مقالات متفرقة</Link></li>
            <li className="hidden md:block">|</li>
            <li><Link href="/category/books" className="hover:text-primary transition-colors">من بطون الكتب</Link></li>
            <li className="hidden md:block">|</li>
            <li><Link href="/category/history" className="hover:text-primary transition-colors">سيرة وتاريخ</Link></li>
            <li className="hidden md:block">|</li>
            <li><Link href="/category/medical" className="hover:text-primary transition-colors">معلومات طبية</Link></li>
            <li className="hidden md:block">|</li>
            <li><Link href="/writers" className="hover:text-primary transition-colors">مساحة للكتّاب</Link></li>
            <li className="hidden md:block">|</li>
            <li><Link href="/about" className="hover:text-primary transition-colors">عنا</Link></li>
            <li className="hidden md:block">|</li>
            <li><Link href="/privacy" className="hover:text-primary transition-colors">سياسة الخصوصية</Link></li>
          </ul>
        </div>
      </nav>

      {/* Main Content */}
      <main className="container py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Articles Feed */}
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-bold mb-6 pb-4 border-b-2 border-primary">أحدث المقالات</h2>

            {isLoading ? (
              <div className="space-y-6">
                {[1, 2, 3].map(i => (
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
                <p className="text-muted-foreground text-lg">لا توجد مقالات حالياً</p>
              </div>
            ) : (
              <div className="space-y-6">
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
                        <span className="badge-secondary">{getCategoryName(article.categoryId)}</span>
                        <span>{formatDate(article.publishedAt)}</span>
                      </div>
                      <div className="flex gap-4 items-center">
                        <Link
                          href={`/article/${article.slug}`}
                          className="btn-primary text-sm"
                        >
                          قراءة المزيد
                        </Link>
                        <div className="flex gap-3 text-muted-foreground">
                          <button className="hover:text-primary transition-colors flex items-center gap-1">
                            <Heart className="w-4 h-4" />
                            <span className="text-xs">إعجاب</span>
                          </button>
                          <button className="hover:text-primary transition-colors flex items-center gap-1">
                            <MessageCircle className="w-4 h-4" />
                            <span className="text-xs">تعليق</span>
                          </button>
                          <button className="hover:text-primary transition-colors flex items-center gap-1">
                            <Share2 className="w-4 h-4" />
                            <span className="text-xs">مشاركة</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <div className="sidebar">
              <h3 className="sidebar-title">آخر المقالات</h3>
              {isLoading ? (
                <div className="space-y-4">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="animate-pulse">
                      <div className="h-4 bg-muted rounded mb-2"></div>
                      <div className="h-3 bg-muted rounded w-3/4"></div>
                    </div>
                  ))}
                </div>
              ) : recentArticles.length === 0 ? (
                <p className="text-muted-foreground text-sm">لا توجد مقالات</p>
              ) : (
                <ul className="space-y-4">
                  {recentArticles.map(article => (
                    <li key={article.id} className="sidebar-item">
                      <Link href={`/article/${article.slug}`}>
                        <h4 className="font-semibold text-sm hover:text-primary line-clamp-2 mb-1">
                          {article.title}
                        </h4>
                        <div className="flex justify-between items-center text-xs text-muted-foreground">
                          <span>{getCategoryName(article.categoryId)}</span>
                          <span>{formatDate(article.publishedAt)}</span>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </aside>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground mt-12">
        <div className="container py-8 text-center">
          <p className="text-lg font-semibold">حقوق النشر محفوظة لمعتز العلقمي</p>
          <p className="text-sm mt-2 opacity-90">جميع الحقوق محفوظة © 2024</p>
        </div>
      </footer>
    </div>
  );
}
