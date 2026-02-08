
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useApp } from '../App';
import { NewsPost } from '../types';
import { Calendar, User, Eye, Share2, Facebook, Twitter, MessageCircle } from 'lucide-react';
import NewsCard from '../components/common/NewsCard';

const NewsDetail: React.FC = () => {
  const { slug } = useParams();
  const { posts, setPosts } = useApp();
  const [post, setPost] = useState<NewsPost | null>(null);

  useEffect(() => {
    const found = posts.find(p => p.slug === slug);
    if (found) {
      setPost(found);
      // Increment views
      setPosts(prev => prev.map(p => p.id === found.id ? { ...p, views: p.views + 1 } : p));
    }
    window.scrollTo(0, 0);
  }, [slug, posts, setPosts]);

  if (!post) {
    return <div className="py-20 text-center text-xl font-bold">వార్త కనుగొనబడలేదు...</div>;
  }

  const related = posts
    .filter(p => p.category === post.category && p.id !== post.id && p.isPublished)
    .slice(0, 3);

  const dateStr = new Date(post.publishDate).toLocaleDateString('te-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
      <article className="lg:col-span-8 bg-white p-6 md:p-10 rounded-2xl shadow-sm border border-slate-100">
        <header className="mb-8">
          <Link to={`/category/${post.category}`} className="text-rose-600 font-bold uppercase tracking-wider text-xs mb-4 inline-block hover:underline">
            {post.category}
          </Link>
          <h1 className="text-3xl md:text-5xl font-black text-slate-800 leading-tight mb-6">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center gap-6 text-sm text-gray-500 border-y py-4">
            <span className="flex items-center gap-2"><User size={16} className="text-rose-500" /> {post.author}</span>
            <span className="flex items-center gap-2"><Calendar size={16} className="text-rose-500" /> {dateStr}</span>
            <span className="flex items-center gap-2"><Eye size={16} className="text-rose-500" /> {post.views} వ్యూస్</span>
          </div>
        </header>

        <img src={post.image} alt={post.title} className="w-full h-auto rounded-xl mb-10 shadow-lg" />

        <div className="prose prose-lg max-w-none text-slate-700 leading-relaxed mb-10" dangerouslySetInnerHTML={{ __html: post.content }}>
        </div>

        <div className="flex flex-wrap gap-2 mb-10">
          {post.tags.map(tag => (
            <span key={tag} className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-xs font-medium">#{tag}</span>
          ))}
        </div>

        {/* Sharing */}
        <div className="border-t pt-8">
           <h3 className="text-lg font-bold mb-4 flex items-center gap-2"><Share2 size={20} /> ఈ వార్తను షేర్ చేయండి:</h3>
           <div className="flex gap-4">
              <button className="flex items-center gap-2 bg-[#1877F2] text-white px-4 py-2 rounded-lg hover:opacity-90 transition font-bold"><Facebook size={20}/> Facebook</button>
              <button className="flex items-center gap-2 bg-[#1DA1F2] text-white px-4 py-2 rounded-lg hover:opacity-90 transition font-bold"><Twitter size={20}/> Twitter</button>
              <button className="flex items-center gap-2 bg-[#25D366] text-white px-4 py-2 rounded-lg hover:opacity-90 transition font-bold"><MessageCircle size={20}/> WhatsApp</button>
           </div>
        </div>
      </article>

      {/* Sidebar */}
      <aside className="lg:col-span-4 space-y-10">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 sticky top-28">
           <h3 className="text-xl font-bold mb-6 border-l-4 border-rose-600 pl-3">సంబంధిత వార్తలు</h3>
           <div className="space-y-6">
              {related.map(r => <NewsCard key={r.id} post={r} variant="horizontal" />)}
              {related.length === 0 && <p className="text-gray-400 text-sm">మరిన్ని వార్తలు త్వరలో...</p>}
           </div>
        </div>
      </aside>
    </div>
  );
};

export default NewsDetail;
