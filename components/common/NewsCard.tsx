
import React from 'react';
import { Link } from 'react-router-dom';
import { NewsPost } from '../../types';
import { Calendar, Eye } from 'lucide-react';

interface NewsCardProps {
  post: NewsPost;
  variant?: 'horizontal' | 'vertical' | 'compact';
}

const NewsCard: React.FC<NewsCardProps> = ({ post, variant = 'vertical' }) => {
  const date = new Date(post.publishDate).toLocaleDateString('te-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });

  if (variant === 'horizontal') {
    return (
      <Link to={`/news/${post.slug}`} className="group flex gap-4 bg-white p-3 rounded-lg shadow-sm hover:shadow-md transition border border-transparent hover:border-rose-100">
        <div className="w-1/3 flex-shrink-0">
          <img 
            src={post.image} 
            alt={post.title} 
            className="w-full h-24 md:h-32 object-cover rounded shadow-inner" 
          />
        </div>
        <div className="flex-grow flex flex-col justify-between">
          <div>
            <span className="text-rose-600 text-[10px] uppercase font-bold tracking-wider">{post.category}</span>
            <h3 className="text-base md:text-lg font-bold text-slate-800 line-clamp-2 mt-1 group-hover:text-rose-600 transition leading-snug">
              {post.title}
            </h3>
          </div>
          <div className="flex items-center gap-3 text-xs text-gray-400">
             <span className="flex items-center gap-1"><Calendar size={12} /> {date}</span>
             <span className="flex items-center gap-1"><Eye size={12} /> {post.views}</span>
          </div>
        </div>
      </Link>
    );
  }

  if (variant === 'compact') {
    return (
      <Link to={`/news/${post.slug}`} className="group block py-3 border-b border-gray-100 last:border-0">
        <span className="text-rose-600 text-[10px] uppercase font-bold">{post.category}</span>
        <h4 className="text-sm font-bold text-slate-800 group-hover:text-rose-600 transition line-clamp-2 mt-1">
          {post.title}
        </h4>
      </Link>
    );
  }

  return (
    <Link to={`/news/${post.slug}`} className="group flex flex-col bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow border border-gray-100">
      <div className="relative aspect-video overflow-hidden">
        <img 
          src={post.image} 
          alt={post.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
        />
        <div className="absolute top-2 left-2 bg-rose-600 text-white text-[10px] font-bold px-2 py-1 rounded">
          {post.category}
        </div>
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-lg font-bold text-slate-800 group-hover:text-rose-600 transition leading-tight line-clamp-3 mb-3">
          {post.title}
        </h3>
        <p className="text-gray-500 text-sm line-clamp-2 mb-4 flex-grow">
          {post.excerpt}
        </p>
        <div className="flex items-center justify-between text-[10px] text-gray-400 mt-auto pt-3 border-t">
          <span className="flex items-center gap-1"><Calendar size={12} /> {date}</span>
          <span className="flex items-center gap-1"><Eye size={12} /> {post.views} వీక్షణలు</span>
        </div>
      </div>
    </Link>
  );
};

export default NewsCard;
