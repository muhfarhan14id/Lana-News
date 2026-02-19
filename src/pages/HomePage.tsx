import React, { useState } from 'react';
import { newsData } from '../data/news';
import { NewsCard } from '../components/NewsCard';
import { TrendingUp, Award, Zap, ChevronRight, BrainCircuit } from 'lucide-react';
import { analyzeTopic } from '../services/geminiService';
import { AnalysisModal } from '../components/AnalysisModal';

export const HomePage: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [analysis, setAnalysis] = useState('');
  const [loading, setLoading] = useState(false);
  const [activeTopic, setActiveTopic] = useState('');

  const featuredNews = newsData[0];
  const secondaryNews = newsData.slice(1, 4);
  const latestNews = newsData.slice(4, 10);
  const trendingNews = newsData.slice(10, 15);
  const economyNews = newsData.filter(n => n.category === 'Ekonomi').slice(0, 4);

  const handleAnalysis = async (topic: string) => {
    setActiveTopic(topic);
    setIsModalOpen(true);
    setLoading(true);
    try {
      const result = await analyzeTopic(topic);
      setAnalysis(result || 'Tidak ada analisis yang tersedia.');
    } catch (error) {
      setAnalysis('Gagal memuat analisis. Silakan coba lagi nanti.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="max-w-7xl mx-auto px-4 py-8 space-y-16">
      {/* Hero Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8">
          <NewsCard article={featuredNews} />
        </div>
        <div className="lg:col-span-4 space-y-8">
          <div className="flex items-center gap-2 mb-4">
            <Zap className="w-5 h-5 text-orange-500 fill-orange-500" />
            <h2 className="text-xs font-black uppercase tracking-[0.2em] text-slate-900">Sorotan Utama</h2>
          </div>
          <div className="space-y-8">
            {secondaryNews.map(news => (
              <NewsCard key={news.id} article={news} variant="horizontal" />
            ))}
          </div>
        </div>
      </section>

      {/* Latest News Grid */}
      <section className="space-y-8">
        <div className="flex items-center justify-between border-b border-slate-200 pb-4">
          <div className="flex items-center gap-2">
            <div className="w-1 h-6 bg-blue-600"></div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">Berita Terbaru</h2>
          </div>
          <button className="text-xs font-bold text-blue-600 flex items-center gap-1 hover:gap-2 transition-all uppercase tracking-widest">
            Lihat Semua <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {latestNews.map(news => (
            <NewsCard key={news.id} article={news} />
          ))}
        </div>
      </section>

      {/* Trending & Economy Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Trending Sidebar */}
        <div className="lg:col-span-4 bg-slate-50 p-8 rounded-3xl border border-slate-100 h-fit">
          <div className="flex items-center gap-2 mb-8">
            <TrendingUp className="w-5 h-5 text-blue-600" />
            <h2 className="text-xs font-black uppercase tracking-[0.2em] text-slate-900">Paling Populer</h2>
          </div>
          <div className="space-y-6">
            {trendingNews.map((news, idx) => (
              <div key={news.id} className="flex gap-4 group cursor-pointer">
                <span className="text-4xl font-black text-slate-200 group-hover:text-blue-100 transition-colors leading-none">0{idx + 1}</span>
                <NewsCard article={news} variant="compact" />
              </div>
            ))}
          </div>
        </div>

        {/* Economy Focus */}
        <div className="lg:col-span-8 space-y-8">
          <div className="flex items-center justify-between border-b border-slate-200 pb-4">
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-blue-600" />
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">Fokus Ekonomi</h2>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {economyNews.map(news => (
              <NewsCard key={news.id} article={news} variant="horizontal" />
            ))}
          </div>
          <div className="bg-slate-900 rounded-3xl p-10 text-white relative overflow-hidden group">
            <div className="relative z-10 max-w-lg">
              <div className="flex items-center gap-2 mb-4">
                <BrainCircuit className="w-6 h-6 text-blue-400" />
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-400">Lana AI Analysis</span>
              </div>
              <h3 className="text-3xl font-black mb-4 leading-tight">Analisis Mendalam Ekonomi Digital Indonesia 2026</h3>
              <p className="text-slate-400 text-sm mb-6 leading-relaxed">Bagaimana kebijakan baru pemerintah mempengaruhi ekosistem startup dan UMKM di seluruh nusantara? Gunakan AI kami untuk melihat masa depan.</p>
              <button 
                onClick={() => handleAnalysis("Ekonomi Digital Indonesia 2026 dan Dampak Kebijakan Pemerintah terhadap UMKM")}
                className="bg-white text-slate-900 px-6 py-3 rounded-xl font-black text-sm hover:bg-blue-50 transition-colors uppercase tracking-widest flex items-center gap-2"
              >
                Baca Analisis AI
              </button>
            </div>
            <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 group-hover:opacity-30 transition-opacity">
              <img src="https://picsum.photos/seed/chart/600/400" alt="Chart" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
          </div>
        </div>
      </section>

      <AnalysisModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        topic={activeTopic}
        analysis={analysis}
        loading={loading}
      />
    </main>
  );
};
