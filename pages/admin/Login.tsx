
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../App';
import { Lock, User as UserIcon } from 'lucide-react';

const AdminLogin: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { setUser } = useApp();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Dummy authentication
    if (username === 'admin' && password === 'admin123') {
      const user = { id: '1', username: 'Administrator', role: 'admin' as const };
      setUser(user);
      navigate('/admin');
    } else {
      setError('తప్పుడు యూజర్‌నేమ్ లేదా పాస్‌వర్డ్!');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-20 bg-white p-10 rounded-2xl shadow-2xl border border-slate-100">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-black text-slate-800 mb-2">అడ్మిన్ లాగిన్</h1>
        <p className="text-gray-500">గమనిక న్యూస్ పోర్టల్ మేనేజ్‌మెంట్</p>
      </div>

      <form onSubmit={handleLogin} className="space-y-6">
        {error && (
          <div className="bg-rose-50 border border-rose-200 text-rose-600 p-4 rounded-lg text-sm text-center font-bold">
            {error}
          </div>
        )}
        
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">యూజర్‌నేమ్</label>
          <div className="relative">
            <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-rose-500 transition"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="admin"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">పాస్‌వర్డ్</label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="password" 
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-rose-500 transition"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>
        </div>

        <button 
          type="submit"
          className="w-full bg-rose-600 text-white font-bold py-4 rounded-xl hover:bg-rose-700 transition-colors shadow-lg shadow-rose-200"
        >
          ప్రవేశించండి
        </button>
      </form>
      <div className="mt-8 text-center text-xs text-gray-400">
        <p>డెమో కోసం: admin / admin123</p>
      </div>
    </div>
  );
};

export default AdminLogin;
