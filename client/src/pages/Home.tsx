import { useState, useEffect } from 'react';
import { Link } from 'wouter';
import Navigation from '@/components/Navigation';
import { Heart, MessageCircle, Share2, Calendar, Folder } from 'lucide-react';

interface Article {
  id: number;
  title: string;
  slug: string;
  excerpt: string | null;
  thumbnailUrl: string | null;
  categoryId: number;
  publishedAt: Date | null;
}

const sampleArticles: Article[] = [
  {
    id: 1,
    title: 'أهمية القراءة في حياتنا اليومية',
    slug: 'importance-of-reading',
    excerpt: 'القراءة هي نافذة على العالم، تفتح لنا آفاقاً جديدة وتزيد من معرفتنا وثقافتنا...',
    thumbnailUrl: 'https://images.unsplash.com/photo-1507842217343-583f20270319?w=500&h=300&fit=crop',
    categoryId: 1,
    publishedAt: new Date('2024-12-01'),
  },
  {
    id: 2,
    title: 'الحكمة في الحياة الإسلامية',
    slug: 'wisdom-in-islamic-life',
    excerpt: 'الحكمة هي ضالة المؤمن، يسعى إليها أينما وجدها ويأخذ بها حيثما كانت...',
    thumbnailUrl: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=500&h=300&fit=crop',
    categoryId: 3,
    publishedAt: new Date('2024-11-28'),
  },
  {
    id: 3,
    title: 'فوائد الرياضة الصحية',
    slug: 'health-benefits-of-exercise',
    excerpt: 'الرياضة المنتظمة تحسن الصحة البدنية والنفسية وتزيد من جودة الحياة...',
    thumbnailUrl: 'https://images.unsplash.com/photo-1517836357463-d25ddfcbf042?w=500&h=300&fit=crop',
    categoryId: 4,
    publishedAt: new Date('2024-11-25'),
  },
  {
    id: 4,
    title: 'رحلة عبر التاريخ الإسلامي',
    slug: 'journey-through-islamic-history',
    excerpt: 'استكشف معنا أهم الأحداث والشخصيات التي شكلت مسار التاريخ الإسلامي...',
    thumbnailUrl: 'https://images.unsplash.com/photo-1507842217343-583f20270319?w=500&h=300&fit=crop',
    categoryId: 3,
    publishedAt: new Date('2024-11-20'),
  },
];

export default function Home() {
  const [articles] = useState<Article[]>(sampleArticles);
  const [recentArticles] = useState<Article[]>(sampleArticles.slice(0, 3));

  const formatDate = (date: Date | null) => {
    if (!date) return '';
    return new Date(date).toLocaleDateString('ar-EG', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const getCategoryName = (categoryId: number) => {
    const categories: Record<number, string> = {
      1: 'مقالات متفرقة',
      2: 'من بطون الكتب',
      3: 'سيرة وتاريخ',
      4: 'معلومات طبية',
    };
    return categories[categoryId] || 'عام';
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-primary text-primary-foreground py-8 shadow-lg">
        <div className="container text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-2 text-white">معتز العلقمي</h1>
          <p className="text-lg text-primary-foreground/90">منصة ثقافية وتعليمية إسلامية</p>
        </div>

        {/* Marquee */}
        <div className="bg-primary/80 mt-6 py-3 overflow-hidden">
          <div className="marquee">
            <div className="marquee-content text-white font-semibold text-lg">
              ثقافي – تعليمي – إسلامي – طبي &nbsp;&nbsp;&nbsp;&nbsp;
              ثقافي – تعليمي – إسلامي – طبي &nbsp;&nbsp;&nbsp;&nbsp;
              ثقافي – تعليمي – إسلامي – طبي &nbsp;&nbsp;&nbsp;&nbsp;
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="flex justify-center gap-4 mt-6">
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
            title="فيسبوك"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
            title="إنستغرام"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm4.441 15.892c-1.005 1.005-2.363 1.557-3.85 1.557s-2.845-.552-3.85-1.557c-.649-.649-1.163-1.437-1.515-2.301H5.5V7.5h13v5.138c-.352.864-.866 1.652-1.515 2.301z" />
            </svg>
          </a>
          <a
            href="https://x.com"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
            title="X (تويتر)"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.514l-5.106-6.677-5.829 6.677H2.423l7.723-8.835L1.029 2.25h6.679l4.632 6.135L17.863 2.25h.381zm-1.106 17.537h1.828L5.9 4.132H4.009l12.129 15.655z" />
            </svg>
          </a>
        </div>
      </header>

      {/* Navigation */}
      <Navigation />

      {/* Main Content */}
      <main className="container py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Articles Grid - Left/Main */}
          <div className="lg:col-span-2">
            <div className="mb-8">
              <h2 className="text-3xl font-bold mb-2 text-foreground">أحدث المقالات</h2>
              <div className="h-1 w-24 bg-primary rounded-full"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {articles.map((article) => (
                <article key={article.id} className="article-card group">
                  {article.thumbnailUrl && (
                    <div className="relative overflow-hidden">
                      <img
                        src={article.thumbnailUrl}
                        alt={article.title}
                        className="article-card-image group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute top-3 right-3">
                        <span className="badge">{getCategoryName(article.categoryId)}</span>
                      </div>
                    </div>
                  )}
                  <div className="article-card-content">
                    <h3 className="article-card-title">
                      <Link
                        href={`/article/${article.slug}`}
                        className="hover:text-primary transition-colors"
                      >
                        {article.title}
                      </Link>
                    </h3>
                    <p className="article-card-excerpt">{article.excerpt}</p>

                    <div className="flex items-center justify-between text-xs text-muted-foreground mb-4 pb-4 border-b border-border">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {formatDate(article.publishedAt)}
                      </span>
                      <span className="flex items-center gap-1">
                        <MessageCircle className="w-3 h-3" />
                        3
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <Link
                        href={`/article/${article.slug}`}
                        className="btn-primary text-sm"
                      >
                        قراءة المزيد
                      </Link>
                      <div className="flex gap-2">
                        <button className="p-2 text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-lg transition-colors">
                          <Heart className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-lg transition-colors">
                          <Share2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Sidebar - Right */}
          <div className="lg:col-span-1">
            {/* Recent Articles Widget */}
            <div className="sidebar mb-8">
              <h3 className="sidebar-title">آخر المقالات</h3>
              <div className="space-y-4">
                {recentArticles.map((article) => (
                  <Link
                    key={article.id}
                    href={`/article/${article.slug}`}
                    className="sidebar-item group"
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex-1">
                        <h4 className="font-semibold text-sm line-clamp-2 group-hover:text-primary transition-colors">
                          {article.title}
                        </h4>
                        <p className="text-xs text-muted-foreground mt-1">
                          {formatDate(article.publishedAt)}
                        </p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Categories Widget */}
            <div className="sidebar">
              <h3 className="sidebar-title">الأقسام</h3>
              <div className="space-y-2">
                <Link href="/category/articles" className="sidebar-item">
                  مقالات متفرقة
                </Link>
                <Link href="/category/books" className="sidebar-item">
                  من بطون الكتب
                </Link>
                <Link href="/category/history" className="sidebar-item">
                  سيرة وتاريخ
                </Link>
                <Link href="/category/medical" className="sidebar-item">
                  معلومات طبية
                </Link>
              </div>
            </div>
          </div>
        </div>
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
                <li><Link href="/category/articles" className="hover:text-white transition-colors">مقالات متفرقة</Link></li>
                <li><Link href="/category/books" className="hover:text-white transition-colors">من بطون الكتب</Link></li>
                <li><Link href="/category/history" className="hover:text-white transition-colors">سيرة وتاريخ</Link></li>
                <li><Link href="/category/medical" className="hover:text-white transition-colors">معلومات طبية</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">تواصل معنا</h4>
              <ul className="space-y-2 text-primary-foreground/80">
                <li>
                  <a href="mailto:mtzallqmy@gmail.com" className="hover:text-white transition-colors">
                    البريد الإلكتروني: mtzallqmy@gmail.com
                  </a>
                </li>
                <li>
                  <a href="tel:00967775919526" className="hover:text-white transition-colors">
                    الهاتف: 00967775919526
                  </a>
                </li>
                <li>العنوان: تعز، اليمن</li>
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
