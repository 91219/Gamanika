
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../../App';
import { NewsPost, NewsCategory } from '../../types';
import { ArrowLeft, Save, Globe, Eye, Image as ImageIcon } from 'lucide-react';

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
        // Simple slug generator for Telugu title isn't easy, using timestamp/random for mock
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
        {/* Main Content Area */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-100 space-y-6">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">వార్త శీర్షిక (Title)</label>
              <input 
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-rose-500 transition font-bold text-xl"
                placeholder="వార్త శీర్షిక నమోదు చేయండి..."
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">వార్త సారాంశం (Excerpt)</label>
              <textarea 
                name="excerpt"
                value={formData.excerpt}
                onChange={handleChange}
                rows={3}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-rose-500 transition text-sm"
                placeholder="ముఖ్య విషయాలను క్లుప్తంగా ఇక్కడ రాయండి..."
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">పూర్తి వార్త (Content - HTML Support)</label>
              <textarea 
                name="content"
                value={formData.content}
                onChange={handleChange}
                rows={15}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-rose-500 transition font-mono text-sm"
                placeholder="<p>వార్త ఇక్కడ రాయండి...</p>"
              />
            </div>
          </div>
        </div>

        {/* Sidebar Options */}
        <div className="lg:col-span-4 space-y-6">
           <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 space-y-6">
             <button type="submit" className="w-full bg-rose-600 text-white font-black py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-rose-700 transition shadow-lg shadow-rose-200">
               <Save size={20} /> సేవ్ చేయండి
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
                  <label className="block text-sm font-bold text-slate-700 mb-2">ఫీచర్డ్ ఇమేజ్ (URL)</label>
                  <div className="relative">
                    <ImageIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input 
                      name="image"
                      value={formData.image}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-rose-500 transition text-xs"
                    />
                  </div>
                  {formData.image && <img src={formData.image} className="mt-3 w-full h-32 object-cover rounded-lg shadow-inner" alt="Preview" />}
                </div>

                <div className="flex items-center gap-4 py-2">
                  <input 
                    type="checkbox" 
                    name="isPublished" 
                    id="isPublished"
                    checked={formData.isPublished}
                    onChange={(e) => setFormData(prev => ({...prev, isPublished: e.target.checked}))}
                    className="w-5 h-5 accent-rose-600"
                  />
                  <label htmlFor="isPublished" className="font-bold text-slate-700">పబ్లిష్ చేయి</label>
                </div>

                <div className="flex items-center gap-4 py-2">
                  <input 
                    type="checkbox" 
                    name="isFeatured" 
                    id="isFeatured"
                    checked={formData.isFeatured}
                    onChange={(e) => setFormData(prev => ({...prev, isFeatured: e.target.checked}))}
                    className="w-5 h-5 accent-rose-600"
                  />
                  <label htmlFor="isFeatured" className="font-bold text-slate-700">ముఖ్య వార్త (Featured)</label>
                </div>
             </div>
           </div>

           <div className="bg-slate-900 p-6 rounded-2xl text-white">
              <h3 className="font-black text-lg mb-4 flex items-center gap-2"><Globe size={18} /> SEO సెట్టింగులు</h3>
              <div className="space-y-4">
                 <div>
                   <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">మెటా టైటిల్</label>
                   <input className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm outline-none focus:border-rose-500" placeholder="వార్త శీర్షిక..." />
                 </div>
                 <div>
                   <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">స్లగ్ (Slug)</label>
                   <input name="slug" value={formData.slug} onChange={handleChange} className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm outline-none focus:border-rose-500 font-mono" />
                 </div>
              </div>
           </div>
        </div>
      </form>
    </div>
  );
};

export default AdminEditPost;
