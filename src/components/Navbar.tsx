import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Search, Menu, Bell, User, LogOut } from 'lucide-react';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';
import { AuthModal } from './AuthModal';

export const Navbar: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const categories = ['Nasional', 'Ekonomi', 'Teknologi', 'Budaya', 'Olahraga'];
  const today = format(new Date(), 'EEEE, d MMMM yyyy', { locale: id });

  useEffect(() => {
    const savedUser = localStorage.getItem('lana_user');
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  const handleAuthSuccess = (userData: any) => {
    setUser(userData);
    localStorage.setItem('lana_user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('lana_user');
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Simple search logic - in real app would go to search page
      alert(`Mencari: ${searchQuery}`);
      setIsSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <>
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        {/* Top Bar */}
        <div className="max-w-7xl mx-auto px-4 py-2 flex justify-between items-center text-[11px] text-slate-500 border-b border-slate-100">
          <div className="flex gap-4">
            <span>{today}</span>
            <span className="hidden sm:inline cursor-pointer hover:text-blue-600">E-Paper</span>
            <span className="hidden sm:inline cursor-pointer hover:text-blue-600">Newsletter</span>
          </div>
          <div className="flex gap-4 items-center">
            {user ? (
              <div className="flex items-center gap-3">
                <span className="font-bold text-slate-900">Halo, {user.username}</span>
                <button onClick={handleLogout} className="text-red-500 hover:text-red-700 flex items-center gap-1">
                  <LogOut className="w-3 h-3" /> Logout
                </button>
              </div>
            ) : (
              <>
                <button onClick={() => setIsAuthOpen(true)} className="hover:text-blue-600 transition-colors">Login</button>
                <button onClick={() => setIsAuthOpen(true)} className="bg-blue-600 text-white px-3 py-1 rounded-sm hover:bg-blue-700 transition-colors">Daftar</button>
              </>
            )}
          </div>
        </div>

        {/* Main Nav */}
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <button className="p-1 hover:bg-slate-100 rounded-md lg:hidden">
              <Menu className="w-6 h-6 text-slate-700" />
            </button>
            <Link to="/" className="flex flex-col">
              <span className="text-3xl font-black tracking-tighter text-blue-900 leading-none">LANA NEWS</span>
              <span className="text-[10px] font-bold tracking-[0.2em] text-slate-400 uppercase">Jendela Indonesia</span>
            </Link>
          </div>

          <div className="hidden lg:flex items-center gap-8">
            {categories.map((cat) => (
              <Link 
                key={cat} 
                to={`/category/${cat}`}
                className={`text-sm font-bold uppercase tracking-wide hover:text-blue-600 transition-colors ${
                  location.pathname === `/category/${cat}` ? 'text-blue-600 border-b-2 border-blue-600 pb-1' : 'text-slate-700'
                }`}
              >
                {cat}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <div className={`relative flex items-center ${isSearchOpen ? 'w-48 sm:w-64' : 'w-10'} transition-all duration-300`}>
              {isSearchOpen ? (
                <form onSubmit={handleSearch} className="w-full">
                  <input
                    autoFocus
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cari berita..."
                    className="w-full pl-3 pr-10 py-2 bg-slate-100 rounded-full text-sm outline-none focus:ring-2 focus:ring-blue-600"
                    onBlur={() => !searchQuery && setIsSearchOpen(false)}
                  />
                  <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2">
                    <Search className="w-4 h-4 text-slate-600" />
                  </button>
                </form>
              ) : (
                <button onClick={() => setIsSearchOpen(true)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                  <Search className="w-5 h-5 text-slate-600" />
                </button>
              )}
            </div>
            <button className="p-2 hover:bg-slate-100 rounded-full transition-colors hidden sm:block" onClick={() => alert('Tidak ada notifikasi baru.')}>
              <Bell className="w-5 h-5 text-slate-600" />
            </button>
          </div>
        </div>
      </header>

      <AuthModal 
        isOpen={isAuthOpen} 
        onClose={() => setIsAuthOpen(false)} 
        onSuccess={handleAuthSuccess} 
      />
    </>
  );
};
