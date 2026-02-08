
import React, { useState, useEffect, createContext, useContext } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { NewsPost, SiteSettings, User } from './types';
import { INITIAL_NEWS_POSTS, INITIAL_SITE_SETTINGS } from './constants';

// Context for global state
interface AppState {
  posts: NewsPost[];
  settings: SiteSettings;
  user: User | null;
  setPosts: React.Dispatch<React.SetStateAction<NewsPost[]>>;
  setSettings: React.Dispatch<React.SetStateAction<SiteSettings>>;
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
}

const AppContext = createContext<AppState | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};

// Layout Components
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import NewsTicker from './components/layout/NewsTicker';

// Pages
import HomePage from './pages/Home';
import NewsDetail from './pages/NewsDetail';
import CategoryPage from './pages/CategoryPage';
import SearchPage from './pages/Search';
import StaticPage from './pages/StaticPage';
import AdminDashboard from './pages/admin/Dashboard';
import AdminPosts from './pages/admin/ManagePosts';
import AdminEditPost from './pages/admin/EditPost';
import AdminSettings from './pages/admin/Settings';
import AdminLogin from './pages/admin/Login';

// Protected Route for Admin
const ProtectedRoute = ({ children }: { children?: React.ReactNode }) => {
  const { user } = useApp();
  if (!user) return <Navigate to="/admin/login" />;
  return <>{children}</>;
};

const App: React.FC = () => {
  // Load initial data from LocalStorage if available
  const [posts, setPosts] = useState<NewsPost[]>(() => {
    try {
      const saved = localStorage.getItem('gamanika_posts');
      return saved ? JSON.parse(saved) : INITIAL_NEWS_POSTS;
    } catch (e) {
      return INITIAL_NEWS_POSTS;
    }
  });

  const [settings, setSettings] = useState<SiteSettings>(() => {
    try {
      const saved = localStorage.getItem('gamanika_settings');
      return saved ? JSON.parse(saved) : INITIAL_SITE_SETTINGS;
    } catch (e) {
      return INITIAL_SITE_SETTINGS;
    }
  });

  const [user, setUser] = useState<User | null>(() => {
    try {
      const saved = localStorage.getItem('gamanika_user');
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      return null;
    }
  });

  // Sync state with LocalStorage for persistence
  useEffect(() => {
    localStorage.setItem('gamanika_posts', JSON.stringify(posts));
  }, [posts]);

  useEffect(() => {
    localStorage.setItem('gamanika_settings', JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('gamanika_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('gamanika_user');
    }
  }, [user]);

  return (
    <AppContext.Provider value={{ posts, settings, user, setPosts, setSettings, setUser }}>
      <Router>
        <div className="flex flex-col min-h-screen selection:bg-rose-100 selection:text-rose-700">
          <Header />
          <NewsTicker />
          <main className="flex-grow container mx-auto px-4 py-6">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<HomePage />} />
              <Route path="/news/:slug" element={<NewsDetail />} />
              <Route path="/category/:category" element={<CategoryPage />} />
              <Route path="/search" element={<SearchPage />} />
              <Route path="/about" element={<StaticPage title="మా గురించి" />} />
              <Route path="/contact" element={<StaticPage title="సంప్రదించండి" />} />
              <Route path="/privacy" element={<StaticPage title="ప్రైవసీ పాలసీ" />} />
              <Route path="/terms" element={<StaticPage title="నియమ నిబంధనలు" />} />

              {/* Admin Routes */}
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route path="/admin" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
              <Route path="/admin/posts" element={<ProtectedRoute><AdminPosts /></ProtectedRoute>} />
              <Route path="/admin/posts/new" element={<ProtectedRoute><AdminEditPost /></ProtectedRoute>} />
              <Route path="/admin/posts/edit/:id" element={<ProtectedRoute><AdminEditPost /></ProtectedRoute>} />
              <Route path="/admin/settings" element={<ProtectedRoute><AdminSettings /></ProtectedRoute>} />
              
              {/* Catch all redirect to home */}
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AppContext.Provider>
  );
};

export default App;
