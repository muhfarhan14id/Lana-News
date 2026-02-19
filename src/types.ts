export interface NewsArticle {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  date: string;
  imageUrl: string;
  readTime: string;
}

export type Category = 'Nasional' | 'Ekonomi' | 'Teknologi' | 'Budaya' | 'Olahraga';
