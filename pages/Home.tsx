
import React from 'react';
import { useApp } from '../App';
import NewsCard from '../components/common/NewsCard';
import { NewsCategory } from '../types';
import { Link } from 'react-router-dom';

const HomePage: React.FC = () => {
  const { posts } = useApp();
  const publishedPosts = posts.filter(p => p.isPublished).sort((a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime());
  
  const featured = publishedPosts.find(p => p.isFeatured) || publishedPosts[0];
  const latest = publishedPosts.slice(1, 7);
  const trending = [...publishedPosts].sort((a, b) => b.views - a.views).slice(0, 5);

  const renderCategorySection = (category: NewsCategory) => {
    const catPosts = publishedPosts.filter(p => p.category === category).slice(0, 4);
    if (catPosts.length === 0) return null;

    return (
      <section className="mb-12">
        <div className="flex items-center justify-between mb-6 border-b-2 border-slate-100 pb-2">
          <h2 className="text-2xl font-bold text-slate-800 relative">
            {category}
            <span className="absolute bottom-[-2px] left-0 w-1/2 h-[2px] bg-rose-600"></span>
          </h2>
          <Link to={`/category/${category}`} className="text-rose-600 font-bold text-sm hover:underline">అన్నీ చూడండి →</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {catPosts.map(post => <NewsCard key={post.id} post={post} />)}
        </div>
      </section>
    );
  };

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Main Featured */}
        <div className="lg:col-span-8">
          <Link to={`/news/${featured.slug}`} className="relative block group overflow-hidden rounded-2xl aspect-video lg:aspect-auto lg:h-[500px]">
            <img 
              src={featured.image} 
              alt={featured.title} 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent opacity-80"></div>
            <div className="absolute bottom-0 left-0 p-6 md:p-10 w-full">
              <span className="bg-rose-600 text-white text-xs font-bold px-3 py-1 rounded-full mb-4 inline-block uppercase tracking-widest">{featured.category}</span>
              <h1 className="text-white text-2xl md:text-4xl font-extrabold leading-tight group-hover:text-rose-200 transition">
                {featured.title}
              </h1>
              <p className="text-gray-300 mt-4 line-clamp-2 max-w-2xl hidden md:block">
                {featured.excerpt}
              </p>
            </div>
          </Link>
        </div>

        {/* Side Latest */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          <h3 className="text-xl font-bold text-slate-800 border-l-4 border-rose-600 pl-3">ముఖ్య వార్తలు</h3>
          <div className="space-y-4">
            {latest.slice(0, 4).map(post => (
              <NewsCard key={post.id} post={post} variant="horizontal" />
            ))}
          </div>
        </div>
      </section>

      {/* Middle Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Main Feed */}
        <div className="lg:col-span-8 space-y-12">
          {renderCategorySection(NewsCategory.POLITICS)}
          {renderCategorySection(NewsCategory.NATIONAL)}
          
          {/* Newsletter Box */}
          <div className="bg-rose-600 rounded-2xl p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500 rounded-full -mr-10 -mt-10 opacity-50"></div>
            <div className="relative z-10">
              <h3 className="text-2xl font-bold mb-2">వార్తా లేఖకు సభ్యత్వం తీసుకోండి</h3>
              <p className="text-rose-100 opacity-90">తాజా వార్తలను నేరుగా మీ ఇమెయిల్‌లో పొందండి.</p>
            </div>
            <div className="flex w-full md:w-auto relative z-10">
              <input type="email" placeholder="మీ ఇమెయిల్..." className="px-4 py-3 rounded-l-lg text-slate-800 outline-none w-full" />
              <button className="bg-slate-900 px-6 py-3 rounded-r-lg font-bold hover:bg-slate-800 transition">జాయిన్</button>
            </div>
          </div>

          {renderCategorySection(NewsCategory.SPORTS)}
          {renderCategorySection(NewsCategory.TECHNOLOGY)}
        </div>

        {/* Sidebar */}
        <aside className="lg:col-span-4 space-y-10">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <span className="w-2 h-8 bg-rose-600 rounded-full"></span>
              ట్రెండింగ్
            </h3>
            <div className="space-y-2">
              {trending.map((post, idx) => (
                <div key={post.id} className="flex gap-4 group cursor-pointer border-b last:border-0 pb-4 last:pb-0 mb-4 last:mb-0">
                  <span className="text-3xl font-black text-slate-100 group-hover:text-rose-100 transition">0{idx + 1}</span>
                  <Link to={`/news/${post.slug}`} className="font-bold text-slate-800 group-hover:text-rose-600 transition leading-snug">
                    {post.title}
                  </Link>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-900 rounded-2xl p-6 text-white shadow-xl">
             <h3 className="text-xl font-bold mb-4">మా సోషల్ మీడియా</h3>
             <p className="text-slate-400 text-sm mb-6">నిరంతర అప్‌డేట్ల కోసం మమ్మల్ని ఫాలో అవ్వండి.</p>
             <div className="grid grid-cols-2 gap-4">
                <a href="#" className="flex items-center justify-center gap-2 bg-blue-600 p-3 rounded-lg hover:bg-blue-700 transition font-bold">Facebook</a>
                <a href="#" className="flex items-center justify-center gap-2 bg-sky-500 p-3 rounded-lg hover:bg-sky-600 transition font-bold">Twitter</a>
                <a href="#" className="flex items-center justify-center gap-2 bg-red-600 p-3 rounded-lg hover:bg-red-700 transition font-bold">YouTube</a>
                <a href="#" className="flex items-center justify-center gap-2 bg-green-500 p-3 rounded-lg hover:bg-green-600 transition font-bold">WhatsApp</a>
             </div>
          </div>

          <div className="sticky top-28 bg-gray-200 rounded-xl h-64 flex items-center justify-center text-gray-400 font-bold border-2 border-dashed border-gray-300">
             ADVERTISEMENT
          </div>
        </aside>
      </div>
    </div>
  );
};

export default HomePage;
