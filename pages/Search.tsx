
import React, { useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { useApp } from '../App';
import NewsCard from '../components/common/NewsCard';

const SearchPage: React.FC = () => {
  const { posts } = useApp();
  const location = useLocation();
  const query = new URLSearchParams(location.search).get('q') || '';

  const results = useMemo(() => {
    if (!query) return [];
    return posts.filter(p => 
      p.isPublished && 
      (p.title.toLowerCase().includes(query.toLowerCase()) || 
       p.content.toLowerCase().includes(query.toLowerCase()) ||
       p.tags.some(t => t.toLowerCase().includes(query.toLowerCase())))
    );
  }, [posts, query]);

  return (
    <div className="space-y-10">
      <div className="bg-white p-10 rounded-2xl shadow-sm border-l-8 border-rose-600">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800">
          శోధన ఫలితాలు: <span className="text-rose-600">"{query}"</span>
        </h1>
        <p className="text-gray-500 mt-2">మొత్తం {results.length} వార్తలు కనుగొనబడ్డాయి</p>
      </div>

      {results.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {results.map(post => (
            <NewsCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-300">
          <p className="text-gray-400 text-xl font-bold">క్షమించండి, మీ శోధనకు సరిపోయే వార్తలు ఏవీ లేవు.</p>
          <p className="text-gray-300 mt-2">వేరే పదాలతో మళ్ళీ ప్రయత్నించండి.</p>
        </div>
      )}
    </div>
  );
};

export default SearchPage;
