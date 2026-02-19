import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { newsData } from '../data/news';
import { NewsCard } from '../components/NewsCard';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';
import { User, Clock, Share2, Bookmark, MessageSquare, ChevronRight, BrainCircuit, Send } from 'lucide-react';
import { Captcha } from '../components/Captcha';
import { analyzeTopic } from '../services/geminiService';
import { AnalysisModal } from '../components/AnalysisModal';

interface Comment {
  id: number;
  username: string;
  content: string;
  created_at: string;
}

export const ArticlePage: React.FC = () => {
  const { id: articleId } = useParams<{ id: string }>();
  const article = newsData.find(a => a.id === articleId);
  
  const [captchaVerified, setCaptchaVerified] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [analysis, setAnalysis] = useState('');
  const [loading, setLoading] = useState(false);
  
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState('');
  const [user, setUser] = useState<any>(null);
  const [newsletterEmail, setNewsletterEmail] = useState('');

  useEffect(() => {
    const savedUser = localStorage.getItem('lana_user');
    if (savedUser) setUser(JSON.parse(savedUser));
    
    if (articleId) {
      fetchComments();
    }
  }, [articleId]);

  const fetchComments = async () => {
    try {
      const res = await fetch(`/api/comments/${articleId}`);
      const data = await res.json();
      setComments(data);
    } catch (err) {
      console.error('Failed to fetch comments');
    }
  };

  const handlePostComment = async () => {
    if (!newComment.trim() || !user) return;
    
    try {
      const res = await fetch('/api/comments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          articleId,
          userId: user.id,
          username: user.username,
          content: newComment
        }),
      });
      if (res.ok) {
        setNewComment('');
        fetchComments();
      }
    } catch (err) {
      alert('Gagal mengirim komentar.');
    }
  };

  const handleNewsletter = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: newsletterEmail }),
      });
      const data = await res.json();
      alert(data.message);
      setNewsletterEmail('');
    } catch (err) {
      alert('Gagal mendaftar newsletter.');
    }
  };

  if (!article) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Artikel Tidak Ditemukan</h1>
        <Link to="/" className="text-blue-600 font-bold hover:underline">Kembali ke Beranda</Link>
      </div>
    );
  }

  const handleAnalysis = async () => {
    setIsModalOpen(true);
    setLoading(true);
    try {
      const result = await analyzeTopic(article.title);
      setAnalysis(result || 'Tidak ada analisis yang tersedia.');
    } catch (error) {
      setAnalysis('Gagal memuat analisis AI. Silakan coba lagi nanti.');
    } finally {
      setLoading(false);
    }
  };

  const relatedNews = newsData
    .filter(n => n.category === article.category && n.id !== article.id)
    .slice(0, 3);

  const formattedDate = format(new Date(article.date), 'EEEE, d MMMM yyyy', { locale: id });

  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-8">
          <Link to="/" className="hover:text-blue-600">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <Link to={`/category/${article.category}`} className="hover:text-blue-600">{article.category}</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-slate-900 truncate max-w-[200px]">{article.title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Content */}
          <article className="lg:col-span-8 space-y-8">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-blue-600 uppercase tracking-[0.2em]">
                  {article.category}
                </span>
                <button 
                  onClick={handleAnalysis}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-blue-100 transition-colors border border-blue-100"
                >
                  <BrainCircuit className="w-4 h-4" />
                  AI Analysis
                </button>
              </div>
              <h1 className="text-4xl md:text-5xl font-black text-slate-900 leading-[1.1] tracking-tight">
                {article.title}
              </h1>
              <p className="text-xl text-slate-500 leading-relaxed font-medium italic">
                {article.excerpt}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between py-6 border-y border-slate-100 gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-slate-200 overflow-hidden">
                  <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${article.author}`} alt={article.author} />
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-900">{article.author}</div>
                  <div className="text-[11px] text-slate-500">{formattedDate} • {article.readTime} baca</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-600" onClick={() => alert('Berhasil dibagikan!')}><Share2 className="w-5 h-5" /></button>
                <button className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-600" onClick={() => alert('Berhasil disimpan!')}><Bookmark className="w-5 h-5" /></button>
                <button className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-600" onClick={() => document.getElementById('comments-section')?.scrollIntoView({ behavior: 'smooth' })}><MessageSquare className="w-5 h-5" /></button>
              </div>
            </div>

            <div className="relative aspect-[16/9] rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src={article.imageUrl} 
                alt={article.title} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="prose prose-slate max-w-none">
              <p className="text-lg leading-relaxed text-slate-800 first-letter:text-7xl first-letter:font-black first-letter:text-blue-900 first-letter:mr-3 first-letter:float-left">
                {article.content}
              </p>
              <p className="text-lg leading-relaxed text-slate-800 mt-6">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
              </p>
            </div>

            {/* Comments Section */}
            <div id="comments-section" className="bg-slate-50 p-8 rounded-3xl border border-slate-100 mt-12">
              <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                <MessageSquare className="w-6 h-6 text-blue-600" />
                Komentar Pembaca ({comments.length})
              </h3>
              
              {!captchaVerified ? (
                <div className="space-y-4">
                  <p className="text-sm text-slate-600">Selesaikan verifikasi untuk berinteraksi di kolom komentar.</p>
                  <Captcha onVerify={setCaptchaVerified} className="max-w-md" />
                </div>
              ) : (
                <div className="space-y-8">
                  {user ? (
                    <div className="bg-white p-4 rounded-xl border border-slate-200">
                      <textarea 
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        placeholder="Tulis komentar Anda..." 
                        className="w-full h-24 resize-none border-none focus:ring-0 text-sm outline-none"
                      />
                      <div className="flex justify-end pt-2 border-t border-slate-100">
                        <button 
                          onClick={handlePostComment}
                          disabled={!newComment.trim()}
                          className="bg-blue-600 text-white px-6 py-2 rounded-lg text-sm font-bold hover:bg-blue-700 transition-colors flex items-center gap-2 disabled:opacity-50"
                        >
                          <Send className="w-4 h-4" /> Kirim
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-blue-50 p-6 rounded-xl border border-blue-100 text-center">
                      <p className="text-sm text-blue-800 font-medium mb-2">Silakan login untuk memberikan komentar.</p>
                    </div>
                  )}

                  <div className="space-y-6">
                    {comments.length > 0 ? (
                      comments.map((comment) => (
                        <div key={comment.id} className="flex gap-4">
                          <div className="w-10 h-10 rounded-full bg-slate-200 flex-shrink-0 overflow-hidden">
                            <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${comment.username}`} alt={comment.username} />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-sm font-bold text-slate-900">{comment.username}</span>
                              <span className="text-[10px] text-slate-400">{format(new Date(comment.created_at), 'd MMM yyyy HH:mm', { locale: id })}</span>
                            </div>
                            <p className="text-sm text-slate-700 leading-relaxed">{comment.content}</p>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-8 text-slate-400 text-sm italic">Belum ada komentar. Jadilah yang pertama!</div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </article>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-12">
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
              <h4 className="text-xs font-black text-slate-900 uppercase tracking-[0.2em] mb-6 border-b border-slate-200 pb-2">Berita Terkait</h4>
              <div className="space-y-6">
                {relatedNews.map(news => (
                  <NewsCard key={news.id} article={news} variant="compact" />
                ))}
              </div>
            </div>

            <div className="sticky top-28">
              <div className="bg-blue-900 text-white p-8 rounded-3xl overflow-hidden relative">
                <div className="relative z-10">
                  <h4 className="text-2xl font-black mb-4 leading-tight">Berlangganan Newsletter Kami</h4>
                  <p className="text-blue-200 text-sm mb-6">Dapatkan berita pilihan langsung di inbox Anda setiap pagi.</p>
                  <form onSubmit={handleNewsletter}>
                    <input 
                      type="email" 
                      required
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      placeholder="Alamat Email" 
                      className="w-full bg-blue-800 border-none rounded-xl px-4 py-3 text-sm mb-3 focus:ring-2 focus:ring-white outline-none placeholder:text-blue-400"
                    />
                    <button type="submit" className="w-full bg-white text-blue-900 font-black py-3 rounded-xl hover:bg-blue-50 transition-colors">DAFTAR SEKARANG</button>
                  </form>
                </div>
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-blue-800 rounded-full opacity-50 blur-3xl"></div>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <AnalysisModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        topic={article.title}
        analysis={analysis}
        loading={loading}
      />
    </div>
  );
};
