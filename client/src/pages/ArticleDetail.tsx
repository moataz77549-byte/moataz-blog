import { useEffect, useState } from 'react';
import { useRoute, Link } from 'wouter';
import { trpc } from '@/lib/trpc';
import { Heart, MessageCircle, Share2, ArrowRight, Calendar } from 'lucide-react';
import { useAuth } from '@/_core/hooks/useAuth';
import Navigation from '@/components/Navigation';

interface Article {
  id: number;
  title: string;
  slug: string;
  content: string;
  excerpt: string | null;
  thumbnailUrl: string | null;
  categoryId: number;
  publishedAt: Date | null;
  viewCount: number;
}

interface Category {
  id: number;
  name: string;
  slug: string;
}

interface Comment {
  id: number;
  content: string;
  userId: number;
  createdAt: Date;
  approved: number;
}

export default function ArticleDetail() {
  const [, params] = useRoute('/article/:slug');
  const slug = params?.slug as string;

  const [article, setArticle] = useState<Article | null>(null);
  const [category, setCategory] = useState<Category | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [commentText, setCommentText] = useState('');
  const [isLiked, setIsLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(0);

  const { user, isAuthenticated } = useAuth();

  // Fetch article
  const { data: articleData } = trpc.articles.bySlug.useQuery({ slug });

  // Fetch comments
  const { data: commentsData } = trpc.comments.byArticle.useQuery(
    { articleId: article?.id || 0 },
    { enabled: !!article?.id }
  );

  // Fetch likes count
  const { data: likesCountData } = trpc.likes.count.useQuery(
    { articleId: article?.id || 0 },
    { enabled: !!article?.id }
  );

  // Check if user liked
  const { data: userLikeData } = trpc.likes.isLiked.useQuery(
    { articleId: article?.id || 0 },
    { enabled: !!article?.id && isAuthenticated }
  );

  // Mutations
  const addCommentMutation = trpc.comments.add.useMutation();
  const toggleLikeMutation = trpc.likes.toggle.useMutation();

  useEffect(() => {
    if (articleData) {
      setArticle(articleData as Article);
      setIsLoading(false);
    }
  }, [articleData]);

  useEffect(() => {
    if (commentsData) {
      setComments(commentsData as Comment[]);
    }
  }, [commentsData]);

  useEffect(() => {
    if (likesCountData) {
      setLikesCount(likesCountData as number);
    }
  }, [likesCountData]);

  useEffect(() => {
    if (userLikeData) {
      setIsLiked(!!userLikeData);
    }
  }, [userLikeData]);

  const handleAddComment = async () => {
    if (!commentText.trim() || !article || !isAuthenticated) return;

    try {
      await addCommentMutation.mutateAsync({
        articleId: article.id,
        content: commentText
      });
      setCommentText('');
    } catch (error) {
      console.error('Failed to add comment:', error);
    }
  };

  const handleToggleLike = async () => {
    if (!article || !isAuthenticated) return;

    try {
      const result = await toggleLikeMutation.mutateAsync({
        articleId: article.id
      });
      setIsLiked(result.liked);
      setLikesCount(prev => result.liked ? prev + 1 : prev - 1);
    } catch (error) {
      console.error('Failed to toggle like:', error);
    }
  };

  const formatDate = (date: Date | null) => {
    if (!date) return '';
    return new Date(date).toLocaleDateString('ar-EG', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container py-8">
          <div className="animate-pulse">
            <div className="h-12 bg-muted rounded mb-4 w-3/4"></div>
            <div className="h-96 bg-muted rounded mb-6"></div>
            <div className="space-y-4">
              <div className="h-4 bg-muted rounded"></div>
              <div className="h-4 bg-muted rounded"></div>
              <div className="h-4 bg-muted rounded w-3/4"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container py-12 text-center">
          <h1 className="text-3xl font-bold mb-4">المقالة غير موجودة</h1>
          <p className="text-muted-foreground mb-6">عذراً، لم نتمكن من العثور على المقالة المطلوبة</p>
          <Link href="/" className="btn-primary inline-flex items-center gap-2">
            <ArrowRight className="w-4 h-4" />
            العودة للرئيسية
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <Navigation />

      {/* Article Content */}
      <main className="container py-8">
        <article className="max-w-3xl mx-auto">
          {/* Article Header */}
          <div className="mb-8">
            <div className="flex items-center gap-4 mb-4">
              <span className="badge">{category?.name || 'غير مصنف'}</span>
              <span className="text-sm text-muted-foreground">{formatDate(article.publishedAt)}</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{article.title}</h1>
            {article.excerpt && (
              <p className="text-lg text-muted-foreground mb-6">{article.excerpt}</p>
            )}
          </div>

          {/* Article Image */}
          {article.thumbnailUrl && (
            <img
              src={article.thumbnailUrl}
              alt={article.title}
              className="w-full h-96 object-cover rounded-lg mb-8 shadow-lg"
            />
          )}

          {/* Article Body */}
          <div className="prose prose-lg max-w-none mb-8 text-foreground">
            <div dangerouslySetInnerHTML={{ __html: article.content }} />
          </div>

          {/* Article Footer */}
          <div className="border-t border-b border-border py-6 mb-8">
            <div className="flex flex-wrap gap-4 items-center justify-between">
              <div className="flex gap-4">
                <button
                  onClick={handleToggleLike}
                  disabled={!isAuthenticated}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                    isLiked
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-foreground hover:bg-muted/80'
                  } ${!isAuthenticated ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
                  <span>{likesCount} إعجاب</span>
                </button>
                <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-muted text-foreground hover:bg-muted/80 transition-colors">
                  <MessageCircle className="w-5 h-5" />
                  <span>{comments.length} تعليق</span>
                </button>
                <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-muted text-foreground hover:bg-muted/80 transition-colors">
                  <Share2 className="w-5 h-5" />
                  <span>مشاركة</span>
                </button>
              </div>
              <span className="text-sm text-muted-foreground">{article.viewCount} مشاهدة</span>
            </div>
          </div>

          {/* Comments Section */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6">التعليقات</h2>

            {/* Add Comment */}
            {isAuthenticated ? (
              <div className="bg-card text-card-foreground rounded-lg p-6 mb-8">
                <h3 className="font-semibold mb-4">أضف تعليقك</h3>
                <textarea
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="اكتب تعليقك هنا..."
                  className="w-full p-4 border border-border rounded-lg mb-4 bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  rows={4}
                />
                <button
                  onClick={handleAddComment}
                  disabled={!commentText.trim() || addCommentMutation.isPending}
                  className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {addCommentMutation.isPending ? 'جاري الإرسال...' : 'إرسال التعليق'}
                </button>
              </div>
            ) : (
              <div className="bg-muted/30 rounded-lg p-6 mb-8 text-center">
                <p className="text-muted-foreground mb-4">يجب أن تكون مسجل دخول لإضافة تعليق</p>
                <Link href="/login" className="btn-primary">
                  تسجيل الدخول
                </Link>
              </div>
            )}

            {/* Comments List */}
            {comments.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">لا توجد تعليقات حالياً</p>
            ) : (
              <div className="space-y-4">
                {comments
                  .filter(c => c.approved === 1)
                  .map(comment => (
                    <div key={comment.id} className="bg-card text-card-foreground rounded-lg p-4">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-semibold">مستخدم</h4>
                        <span className="text-xs text-muted-foreground">{formatDate(comment.createdAt)}</span>
                      </div>
                      <p className="text-foreground">{comment.content}</p>
                    </div>
                  ))}
              </div>
            )}
          </section>
        </article>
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
