
import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../App';
import { FileText, Settings, Users, Eye, TrendingUp, PlusCircle, LogOut, HelpCircle, Image as ImageIcon, Globe } from 'lucide-react';

const AdminDashboard: React.FC = () => {
  const { posts, setUser } = useApp();
  
  const stats = {
    totalPosts: posts.length,
    totalViews: posts.reduce((sum, p) => sum + p.views, 0),
    published: posts.filter(p => p.isPublished).length,
    drafts: posts.filter(p => !p.isPublished).length
  };

  const recentPosts = [...posts].sort((a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime()).slice(0, 5);

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <div className="space-y-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-800">అడ్మిన్ డాష్‌బోర్డ్</h1>
          <p className="text-gray-500">గమనిక కంటెంట్ మేనేజ్‌మెంట్ సిస్టమ్</p>
        </div>
        <div className="flex gap-3">
          <Link to="/admin/posts/new" className="bg-rose-600 text-white px-6 py-2 rounded-xl font-bold flex items-center gap-2 hover:bg-rose-700 transition">
            <PlusCircle size={20} /> కొత్త వార్త
          </Link>
          <button onClick={handleLogout} className="bg-slate-200 text-slate-700 px-4 py-2 rounded-xl font-bold flex items-center gap-2 hover:bg-slate-300 transition">
            <LogOut size={20} /> లాగౌట్
          </button>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="bg-blue-100 p-3 rounded-xl text-blue-600"><FileText /></div>
          <div>
            <div className="text-2xl font-black text-slate-800">{stats.totalPosts}</div>
            <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">మొత్తం వార్తలు</div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="bg-rose-100 p-3 rounded-xl text-rose-600"><Eye /></div>
          <div>
            <div className="text-2xl font-black text-slate-800">{stats.totalViews.toLocaleString()}</div>
            <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">మొత్తం వ్యూస్</div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="bg-green-100 p-3 rounded-xl text-green-600"><TrendingUp /></div>
          <div>
            <div className="text-2xl font-black text-slate-800">{stats.published}</div>
            <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">పబ్లిష్ అయినవి</div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="bg-amber-100 p-3 rounded-xl text-amber-600"><FileText /></div>
          <div>
            <div className="text-2xl font-black text-slate-800">{stats.drafts}</div>
            <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">డ్రాఫ్టులు</div>
          </div>
        </div>
      </div>

      {/* Guide for User */}
      <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row gap-6 items-center">
        <div className="bg-blue-600 p-4 rounded-2xl text-white shadow-lg"><HelpCircle size={40} /></div>
        <div className="flex-grow">
          <h3 className="text-xl font-bold text-blue-900 mb-2">వార్తలను ఎలా అప్‌లోడ్ చేయాలి?</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
            <div className="bg-white p-4 rounded-xl shadow-sm flex flex-col items-center text-center">
              <div className="text-blue-600 mb-2"><ImageIcon size={24} /></div>
              <h4 className="text-sm font-bold mb-1">1. ఫోటో లింక్</h4>
              <p className="text-[11px] text-gray-500">ImgBB వంటి సైట్లలో ఫోటో అప్‌లోడ్ చేసి లింక్ కాపీ చేయండి.</p>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm flex flex-col items-center text-center">
              <div className="text-blue-600 mb-2"><PlusCircle size={24} /></div>
              <h4 className="text-sm font-bold mb-1">2. వార్త రాయండి</h4>
              <p className="text-[11px] text-gray-500">"కొత్త వార్త" క్లిక్ చేసి వివరాలు మరియు ఫోటో లింక్ ఇవ్వండి.</p>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm flex flex-col items-center text-center">
              <div className="text-blue-600 mb-2"><Globe size={24} /></div>
              <h4 className="text-sm font-bold mb-1">3. పబ్లిష్</h4>
              <p className="text-[11px] text-gray-500">సేవ్ చేయగానే మీ వార్త హోమ్ పేజీలో కనిపిస్తుంది.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-6 border-b flex items-center justify-between">
            <h3 className="text-lg font-black text-slate-800">ఇటీవలి వార్తలు</h3>
            <Link to="/admin/posts" className="text-rose-600 text-sm font-bold hover:underline">అన్నీ చూడు</Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 text-xs font-bold text-gray-400 uppercase tracking-widest">
                <tr>
                  <th className="px-6 py-4">శీర్షిక</th>
                  <th className="px-6 py-4">కేటగిరీ</th>
                  <th className="px-6 py-4">తేదీ</th>
                  <th className="px-6 py-4">స్టేటస్</th>
                </tr>
              </thead>
              <tbody className="divide-y text-sm">
                {recentPosts.map(post => (
                  <tr key={post.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 font-bold text-slate-800 truncate max-w-xs">{post.title}</td>
                    <td className="px-6 py-4 text-gray-500">{post.category}</td>
                    <td className="px-6 py-4 text-gray-500">{new Date(post.publishDate).toLocaleDateString()}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${post.isPublished ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                        {post.isPublished ? 'PUBLISHED' : 'DRAFT'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-6">
           <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
             <h3 className="text-lg font-black text-slate-800 mb-4">త్వరిత చర్యలు</h3>
             <div className="grid grid-cols-1 gap-3">
               <Link to="/admin/posts" className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition group">
                 <div className="bg-white p-2 rounded-lg group-hover:bg-rose-100 group-hover:text-rose-600 transition shadow-sm"><FileText size={20} /></div>
                 <span className="font-bold text-slate-700">వార్తలను నిర్వహించండి</span>
               </Link>
               <Link to="/admin/settings" className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition group">
                 <div className="bg-white p-2 rounded-lg group-hover:bg-rose-100 group-hover:text-rose-600 transition shadow-sm"><Settings size={20} /></div>
                 <span className="font-bold text-slate-700">సైట్ సెట్టింగులు</span>
               </Link>
             </div>
           </div>
           
           <div className="bg-gradient-to-br from-rose-600 to-rose-700 rounded-2xl p-6 text-white shadow-xl shadow-rose-200">
             <h4 className="font-black text-xl mb-2">సహాయం కావాలా?</h4>
             <p className="text-rose-100 text-sm mb-4">టెక్నికల్ ఇష్యూస్ ఉంటే డెవలపర్ టీమ్‌ని సంప్రదించండి.</p>
             <a href="mailto:support@gamanika.com" className="inline-block bg-white text-rose-600 px-6 py-2 rounded-xl font-bold text-sm shadow-lg">కాల్ సపోర్ట్</a>
           </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
