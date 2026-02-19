import React from 'react';
import { Link } from 'react-router-dom';
import { NewsArticle } from '../types';
import { Clock, User } from 'lucide-react';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';

interface NewsCardProps {
  article: NewsArticle;
  variant?: 'horizontal' | 'vertical' | 'compact';
}

export const NewsCard: React.FC<NewsCardProps> = ({ article, variant = 'vertical' }) => {
  const formattedDate = format(new Date(article.date), 'd MMM yyyy', { locale: id });

  if (variant === 'horizontal') {
    return (
      <Link to={`/article/${article.id}`} className="group flex gap-4 p-4 hover:bg-slate-50 transition-colors rounded-xl border border-transparent hover:border-slate-100">
        <div className="w-1/3 flex-shrink-0">
          <img 
            src={article.imageUrl} 
            alt={article.title}
            className="w-full aspect-[4/3] object-cover rounded-lg shadow-sm group-hover:shadow-md transition-all"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="flex-1 space-y-2">
          <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">{article.category}</span>
          <h3 className="text-lg font-bold text-slate-900 leading-tight group-hover:text-blue-700 transition-colors">
            {article.title}
          </h3>
          <p className="text-sm text-slate-500 line-clamp-2">{article.excerpt}</p>
          <div className="flex items-center gap-4 text-[11px] text-slate-400 pt-1">
            <span className="flex items-center gap-1"><User className="w-3 h-3" /> {article.author}</span>
            <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {article.readTime}</span>
          </div>
        </div>
      </Link>
    );
  }

  if (variant === 'compact') {
    return (
      <Link to={`/article/${article.id}`} className="group block py-3 border-b border-slate-100 last:border-0">
        <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{article.category}</span>
        <h4 className="text-sm font-bold text-slate-800 leading-snug group-hover:text-blue-600 transition-colors mt-1">
          {article.title}
        </h4>
        <span className="text-[10px] text-slate-400 mt-1 block">{formattedDate}</span>
      </Link>
    );
  }

  return (
    <Link to={`/article/${article.id}`} className="group block space-y-3">
      <div className="relative overflow-hidden rounded-2xl aspect-[16/9]">
        <img 
          src={article.imageUrl} 
          alt={article.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4">
          <span className="bg-blue-600 text-white text-[10px] font-bold px-2 py-1 rounded-sm uppercase tracking-wider shadow-lg">
            {article.category}
          </span>
        </div>
      </div>
      <div className="space-y-2">
        <h3 className="text-xl font-black text-slate-900 leading-tight group-hover:text-blue-700 transition-colors">
          {article.title}
        </h3>
        <p className="text-sm text-slate-600 line-clamp-3 leading-relaxed">
          {article.excerpt}
        </p>
        <div className="flex items-center justify-between text-[11px] text-slate-400 pt-2">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 font-medium text-slate-500"><User className="w-3 h-3" /> {article.author}</span>
            <span>{formattedDate}</span>
          </div>
          <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {article.readTime}</span>
        </div>
      </div>
    </Link>
  );
};
