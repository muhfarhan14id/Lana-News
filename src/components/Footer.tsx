import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Youtube, Globe } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 mt-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="space-y-6">
            <Link to="/" className="flex flex-col">
              <span className="text-3xl font-black tracking-tighter text-white leading-none">LANA NEWS</span>
              <span className="text-[10px] font-bold tracking-[0.2em] text-slate-500 uppercase">Jendela Indonesia</span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              Portal berita terpercaya yang menyajikan informasi terkini seputar Indonesia dengan integritas dan akurasi tinggi.
            </p>
            <div className="flex gap-4">
              <button onClick={() => alert('Membuka Facebook Lana News')} className="p-2 bg-slate-800 rounded-full hover:bg-blue-600 transition-colors"><Facebook className="w-4 h-4" /></button>
              <button onClick={() => alert('Membuka Twitter Lana News')} className="p-2 bg-slate-800 rounded-full hover:bg-blue-400 transition-colors"><Twitter className="w-4 h-4" /></button>
              <button onClick={() => alert('Membuka Instagram Lana News')} className="p-2 bg-slate-800 rounded-full hover:bg-pink-600 transition-colors"><Instagram className="w-4 h-4" /></button>
              <button onClick={() => alert('Membuka Youtube Lana News')} className="p-2 bg-slate-800 rounded-full hover:bg-red-600 transition-colors"><Youtube className="w-4 h-4" /></button>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Kategori</h4>
            <ul className="space-y-4 text-sm">
              <li><Link to="/category/Nasional" className="hover:text-white transition-colors">Nasional</Link></li>
              <li><Link to="/category/Ekonomi" className="hover:text-white transition-colors">Ekonomi</Link></li>
              <li><Link to="/category/Teknologi" className="hover:text-white transition-colors">Teknologi</Link></li>
              <li><Link to="/category/Budaya" className="hover:text-white transition-colors">Budaya</Link></li>
              <li><Link to="/category/Olahraga" className="hover:text-white transition-colors">Olahraga</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Perusahaan</h4>
            <ul className="space-y-4 text-sm">
              <li><button onClick={() => alert('Halaman Tentang Kami')} className="hover:text-white transition-colors">Tentang Kami</button></li>
              <li><button onClick={() => alert('Halaman Redaksi')} className="hover:text-white transition-colors">Redaksi</button></li>
              <li><button onClick={() => alert('Halaman Karir')} className="hover:text-white transition-colors">Karir</button></li>
              <li><button onClick={() => alert('Halaman Kontak')} className="hover:text-white transition-colors">Kontak</button></li>
              <li><button onClick={() => alert('Halaman Pedoman Media Siber')} className="hover:text-white transition-colors">Pedoman Media Siber</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Newsletter</h4>
            <p className="text-sm text-slate-400 mb-4">Dapatkan berita terpopuler langsung di email Anda.</p>
            <form className="flex gap-2" onSubmit={async (e) => {
              e.preventDefault();
              const email = (e.currentTarget.elements.namedItem('email') as HTMLInputElement).value;
              try {
                const res = await fetch('/api/newsletter', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({ email }),
                });
                const data = await res.json();
                alert(data.message);
                (e.target as HTMLFormElement).reset();
              } catch (err) {
                alert('Gagal mendaftar newsletter.');
              }
            }}>
              <input 
                name="email"
                type="email" 
                required
                placeholder="Email Anda" 
                className="bg-slate-800 border-none rounded px-4 py-2 text-sm w-full focus:ring-2 focus:ring-blue-600 outline-none"
              />
              <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded text-sm font-bold hover:bg-blue-700 transition-colors">Ikuti</button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-[11px] text-slate-500">
          <p>© 2026 NUSAWARTA Media Group. All rights reserved.</p>
          <div className="flex gap-6">
            <button className="hover:text-white transition-colors">Privacy Policy</button>
            <button className="hover:text-white transition-colors">Terms of Service</button>
            <button className="hover:text-white transition-colors">Cookie Policy</button>
          </div>
        </div>
      </div>
    </footer>
  );
};
