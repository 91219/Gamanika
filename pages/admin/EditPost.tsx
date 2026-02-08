
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../../App';
import { NewsPost, NewsCategory } from '../../types';
import { ArrowLeft, Save, Globe, Image as ImageIcon, ExternalLink, Info } from 'lucide-react';

const AdminEditPost: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { posts, setPosts } = useApp();
  
  const [formData, setFormData] = useState<Partial<NewsPost>>({
    title: '',
    slug: '',
    content: '',
    excerpt: '',
    image: 'https://picsum.photos/seed/' + Math.random() + '/800/450',
    category: NewsCategory.NATIONAL,
    tags: [],
    author: 'గమనిక టీమ్',
    isPublished: true,
    isFeatured: false,
    views: 0
  });

  useEffect(() => {
    if (id) {
      const found = posts.find(p => p.id === id);
      if (found) setFormData(found);
    }
  }, [id, posts]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
    
    setFormData(prev => {
      const updated = { ...prev, [name]: val };
      if (name === 'title' && !id) {
        updated.slug = value.replace(/\s+/g, '-').toLowerCase().slice(0, 50) + '-' + Date.now().toString().slice(-4);
      }
      return updated;
    });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.content) {
      alert('దయచేసి శీర్షిక మరియు వార్తను నమోదు చేయండి.');
      return;
    }

    if (id) {
      setPosts(prev => prev.map(p => p.id === id ? { ...p, ...formData } as NewsPost : p));
    } else {
      const newPost: NewsPost = {
        ...formData,
        id: Date.now().toString(),
        publishDate: new Date().toISOString(),
        views: 0
      } as NewsPost;
      setPosts(prev => [...prev, newPost]);
    }
    navigate('/admin/posts');
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="p-2 hover:bg-slate-100 rounded-full transition"><ArrowLeft /></button>
          <h1 className="text-3xl font-black text-slate-800">{id ? 'వార్తను ఎడిట్ చేయండి' : 'కొత్త వార్తను జోడించండి'}</h1>
        </div>
      </div>

      <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-100 space-y-6">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">వార్త శీర్షిక (Telugu Title)</label>
              <input 
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-rose-500 transition font-bold text-xl"
                placeholder="ఉదా: ఏపీలో భారీ వర్షాలు..."
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">వార్త సారాంశం (Short Excerpt)</label>
              <textarea 
                name="excerpt"
                value={formData.excerpt}
                onChange={handleChange}
                rows={3}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-rose-500 transition text-sm"
                placeholder="వార్త ముఖ్యాంశాలు క్లుప్తంగా..."
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">పూర్తి వార్త (Full Content)</label>
              <textarea 
                name="content"
                value={formData.content}
                onChange={handleChange}
                rows={15}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-rose-500 transition font-sans text-base"
                placeholder="వార్త పూర్తి వివరాలు ఇక్కడ రాయండి..."
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-6">
           <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 space-y-6">
             <button type="submit" className="w-full bg-rose-600 text-white font-black py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-rose-700 transition shadow-lg shadow-rose-200">
               <Save size={20} /> పబ్లిష్ చేయండి
             </button>

             <div className="pt-6 border-t space-y-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">కేటగిరీ</label>
                  <select 
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-rose-500 transition"
                  >
                    {Object.values(NewsCategory).map(cat => <option key={cat} value={cat}>{cat}</option>)}
                  </select>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-sm font-bold text-slate-700">ఫోటో లింక్ (Image URL)</label>
                    <a href="https://imgbb.com/" target="_blank" rel="noreferrer" className="text-[10px] text-blue-600 font-bold flex items-center gap-1 hover:underline">
                      <ExternalLink size={10} /> ఫోటో అప్‌లోడ్ చేయండి
                    </a>
                  </div>
                  <div className="relative">
                    <ImageIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input 
                      name="image"
                      value={formData.image}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-rose-500 transition text-xs"
                      placeholder="https://example.com/image.jpg"
                    />
                  </div>
                  <p className="text-[9px] text-gray-400 mt-1 flex items-center gap-1">
                    <Info size={10} /> ఫోటోను వేరే చోట అప్‌లోడ్ చేసి ఆ 'Direct Link' ఇక్కడ ఇవ్వండి.
                  </p>
                  {formData.image && <img src={formData.image} className="mt-3 w-full h-32 object-cover rounded-lg shadow-inner border" alt="Preview" />}
                </div>

                <div className="flex items-center gap-4 py-2 border-t mt-4">
                  <input 
                    type="checkbox" 
                    name="isPublished" 
                    id="isPublished"
                    checked={formData.isPublished}
                    onChange={(e) => setFormData(prev => ({...prev, isPublished: e.target.checked}))}
                    className="w-5 h-5 accent-rose-600"
                  />
                  <label htmlFor="isPublished" className="font-bold text-slate-700 cursor-pointer">వెబ్‌సైట్‌లో చూపించు</label>
                </div>
             </div>
           </div>
        </div>
      </form>
    </div>
  );
};

export default AdminEditPost;
