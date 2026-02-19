import React from 'react';
import { useParams } from 'react-router-dom';
import { newsData } from '../data/news';
import { NewsCard } from '../components/NewsCard';
import { ChevronRight } from 'lucide-react';

export const CategoryPage: React.FC = () => {
  const { name } = useParams<{ name: string }>();
  const filteredNews = newsData.filter(n => n.category === name);

  return (
    <main className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-12 space-y-4">
        <div className="flex items-center gap-2 text-[11px] font-bold text-slate-400 uppercase tracking-widest">
          <span>Home</span>
          <ChevronRight className="w-3 h-3" />
          <span className="text-blue-600">Kategori</span>
        </div>
        <h1 className="text-5xl font-black text-slate-900 tracking-tighter uppercase">{name}</h1>
        <div className="w-20 h-2 bg-blue-600"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {filteredNews.length > 0 ? (
          filteredNews.map(news => (
            <NewsCard key={news.id} article={news} />
          ))
        ) : (
          <div className="col-span-full py-20 text-center text-slate-400">
            Belum ada berita di kategori ini.
          </div>
        )}
      </div>
    </main>
  );
};
