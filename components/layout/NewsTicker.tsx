
import React from 'react';
import { useApp } from '../../App';
import { Link } from 'react-router-dom';
import { Zap } from 'lucide-react';

const NewsTicker: React.FC = () => {
  const { posts } = useApp();
  const breakingNews = posts.filter(p => p.isPublished).slice(0, 8);

  if (breakingNews.length === 0) return null;

  return (
    <div className="bg-rose-600 text-white py-2.5 overflow-hidden flex items-center shadow-md relative z-40">
      <div className="bg-rose-800 px-5 font-black text-xs whitespace-nowrap z-20 flex items-center gap-2 h-full uppercase tracking-tighter italic">
        <Zap size={14} className="fill-current" /> బ్రేకింగ్ న్యూస్
      </div>
      <div className="relative flex-grow overflow-hidden h-5">
        <div className="absolute whitespace-nowrap animate-marquee flex gap-16 items-center">
          {breakingNews.map((post) => (
            <Link key={post.id} to={`/news/${post.slug}`} className="hover:text-rose-200 text-sm font-bold flex items-center gap-2 transition-colors">
              <span className="w-1.5 h-1.5 bg-white rounded-full opacity-50"></span>
              {post.title}
            </Link>
          ))}
          {/* Duplicate for seamless infinite loop */}
          {breakingNews.map((post) => (
            <Link key={`${post.id}-clone`} to={`/news/${post.slug}`} className="hover:text-rose-200 text-sm font-bold flex items-center gap-2 transition-colors">
              <span className="w-1.5 h-1.5 bg-white rounded-full opacity-50"></span>
              {post.title}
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
          animation: marquee 40s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
};

export default NewsTicker;
