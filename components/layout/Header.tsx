
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../../App';
import { NewsCategory } from '../../types';
import { Search, Menu, X, User } from 'lucide-react';

const Header: React.FC = () => {
  const { settings, user } = useApp();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
      setIsMenuOpen(false);
    }
  };

  const categories = Object.values(NewsCategory).filter(c => c !== NewsCategory.LATEST);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      {/* Top bar */}
      <div className="bg-slate-900 text-white text-xs py-2 px-4 hidden md:block">
        <div className="container mx-auto flex justify-between items-center">
          <div>{new Date().toLocaleDateString('te-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</div>
          <div className="flex gap-4">
            <Link to="/about" className="hover:text-rose-400">మా గురించి</Link>
            <Link to="/contact" className="hover:text-rose-400">సంప్రదించండి</Link>
            {user ? (
              <Link to="/admin" className="flex items-center gap-1 hover:text-rose-400">
                <User size={14} /> అడ్మిన్ ప్యానెల్
              </Link>
            ) : (
              <Link to="/admin/login" className="hover:text-rose-400">లాగిన్</Link>
            )}
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
           <img src="https://i.ibb.co/Xz9Kq50/logo.png" alt="Logo" className="h-10 md:h-12 rounded" />
           <span className="text-2xl font-bold text-slate-800 tracking-tight hidden sm:block">గమనిక</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6">
          <Link to="/" className="font-bold text-slate-800 hover:text-rose-600 transition">హోమ్</Link>
          {categories.slice(0, 7).map((cat) => (
            <Link 
              key={cat} 
              to={`/category/${cat}`} 
              className="font-medium text-slate-700 hover:text-rose-600 transition"
            >
              {cat}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <form onSubmit={handleSearch} className="hidden md:flex items-center bg-gray-100 rounded-full px-3 py-1">
            <input 
              type="text" 
              placeholder="శోధించండి..." 
              className="bg-transparent outline-none text-sm w-32 focus:w-48 transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit" className="text-gray-500 hover:text-rose-600">
              <Search size={18} />
            </button>
          </form>

          <button 
            className="lg:hidden text-slate-800"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white border-t absolute w-full left-0 top-full shadow-xl">
          <div className="p-4 space-y-4">
             <form onSubmit={handleSearch} className="flex items-center bg-gray-100 rounded-lg px-4 py-2">
                <input 
                  type="text" 
                  placeholder="శోధించండి..." 
                  className="bg-transparent outline-none flex-grow"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button type="submit">
                  <Search size={20} className="text-gray-500" />
                </button>
              </form>
              <nav className="flex flex-col gap-4 text-lg">
                <Link to="/" onClick={() => setIsMenuOpen(false)} className="font-bold">హోమ్</Link>
                {categories.map((cat) => (
                  <Link 
                    key={cat} 
                    to={`/category/${cat}`} 
                    onClick={() => setIsMenuOpen(false)}
                    className="border-b pb-2"
                  >
                    {cat}
                  </Link>
                ))}
              </nav>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
