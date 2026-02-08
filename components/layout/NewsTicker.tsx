
import React from 'react';
import { useApp } from '../../App';
import { Link } from 'react-router-dom';

const NewsTicker: React.FC = () => {
  const { posts } = useApp();
  const breakingNews = posts.filter(p => p.isPublished).slice(0, 5);

  if (breakingNews.length === 0) return null;

  return (
    <div className="bg-rose-600 text-white py-2 overflow-hidden flex items-center">
      <div className="bg-rose-800 px-4 font-bold text-sm whitespace-nowrap z-10 flex items-center h-full">
        బ్రేకింగ్ న్యూస్
      </div>
      <div className="relative flex-grow overflow-hidden h-6">
        <div className="absolute whitespace-nowrap animate-marquee flex gap-10 items-center">
          {breakingNews.map((post) => (
            <Link key={post.id} to={`/news/${post.slug}`} className="hover:underline text-sm font-medium">
              {post.title} •
            </Link>
          ))}
          {/* Duplicate for smooth infinite scroll if content is short, or just rely on CSS */}
          {breakingNews.map((post) => (
            <Link key={`${post.id}-clone`} to={`/news/${post.slug}`} className="hover:underline text-sm font-medium">
              {post.title} •
            </Link>
          ))}
        </div>
      </div>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default NewsTicker;
