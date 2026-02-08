
import React from 'react';
import { useParams } from 'react-router-dom';
import { useApp } from '../App';
import NewsCard from '../components/common/NewsCard';
import { NewsCategory } from '../types';

const CategoryPage: React.FC = () => {
  const { category } = useParams();
  const { posts } = useApp();

  const filteredPosts = posts
    .filter(p => p.category === category && p.isPublished)
    .sort((a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime());

  return (
    <div className="space-y-10">
      <div className="bg-white p-10 rounded-2xl shadow-sm border-l-8 border-rose-600">
        <h1 className="text-4xl font-black text-slate-800 uppercase tracking-tight">{category}</h1>
        <p className="text-gray-500 mt-2">మొత్తం {filteredPosts.length} వార్తలు కనుగొనబడ్డాయి</p>
      </div>

      {filteredPosts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredPosts.map(post => (
            <NewsCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-300">
          <p className="text-gray-400 text-xl font-bold">ఈ కేటగిరీలో ప్రస్తుతం వార్తలు లేవు.</p>
        </div>
      )}
    </div>
  );
};

export default CategoryPage;
