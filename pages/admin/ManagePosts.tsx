
import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../App';
import { Edit, Trash2, ExternalLink, Plus, Search } from 'lucide-react';

const AdminPosts: React.FC = () => {
  const { posts, setPosts } = useApp();

  const handleDelete = (id: string) => {
    if (window.confirm('ఈ వార్తను తొలగించాలనుకుంటున్నారా?')) {
      setPosts(prev => prev.filter(p => p.id !== id));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-800">వార్తలను నిర్వహించండి</h1>
          <p className="text-gray-500">మొత్తం {posts.length} వార్తలు</p>
        </div>
        <Link to="/admin/posts/new" className="bg-rose-600 text-white px-6 py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-rose-700 transition">
          <Plus size={20} /> కొత్త వార్తను జోడించండి
        </Link>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-4 border-b bg-slate-50 flex items-center justify-between gap-4">
           <div className="relative flex-grow max-w-md">
             <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
             <input type="text" placeholder="శోధించండి..." className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg outline-none" />
           </div>
           <div className="flex gap-2">
              <select className="bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none">
                 <option>అన్ని కేటగిరీలు</option>
              </select>
           </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-xs font-bold text-gray-400 uppercase tracking-widest">
              <tr>
                <th className="px-6 py-4">చిత్రం</th>
                <th className="px-6 py-4">వార్త శీర్షిక</th>
                <th className="px-6 py-4">కేటగిరీ</th>
                <th className="px-6 py-4">వ్యూస్</th>
                <th className="px-6 py-4">తేదీ</th>
                <th className="px-6 py-4 text-center">చర్యలు</th>
              </tr>
            </thead>
            <tbody className="divide-y text-sm">
              {posts.map(post => (
                <tr key={post.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <img src={post.image} className="w-16 h-10 object-cover rounded shadow-sm" />
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-bold text-slate-800 max-w-md line-clamp-1">{post.title}</div>
                    <div className="text-[10px] text-gray-400 mt-1 uppercase font-bold tracking-tighter">{post.slug}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-gray-500 font-medium">{post.category}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="bg-slate-100 px-2 py-1 rounded font-mono font-bold text-slate-600">{post.views}</span>
                  </td>
                  <td className="px-6 py-4 text-gray-400 text-xs">
                    {new Date(post.publishDate).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center gap-2">
                      <Link to={`/news/${post.slug}`} target="_blank" className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition" title="చూడండి">
                        <ExternalLink size={18} />
                      </Link>
                      <Link to={`/admin/posts/edit/${post.id}`} className="p-2 text-amber-600 hover:bg-amber-50 rounded-lg transition" title="ఎడిట్">
                        <Edit size={18} />
                      </Link>
                      <button onClick={() => handleDelete(post.id)} className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg transition" title="తొలగించు">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminPosts;
