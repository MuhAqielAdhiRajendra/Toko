import { useEffect, useRef, useState } from 'react';
import { animate, stagger } from 'animejs';
import CustomiserPage from './CustomiserPage';

export default function App() {
  const navRef = useRef<HTMLElement>(null);
  const heroTextRef = useRef<HTMLDivElement>(null);
  const heroImageRef = useRef<HTMLDivElement>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isCustomiseMode, setIsCustomiseMode] = useState(false);

  // Set default theme from system preference
  useEffect(() => {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setIsDarkMode(true);
    }
  }, []);

  useEffect(() => {
    if (isCustomiseMode) return;
    if (!navRef.current || !heroTextRef.current || !heroImageRef.current) return;

    // Navbar animation
    animate(navRef.current, {
      translateY: [-50, 0],
      opacity: [0, 1],
      duration: 1000,
      ease: 'outExpo'
    });

    // Hero Text animation
    animate(heroTextRef.current.children, {
      translateY: [30, 0],
      opacity: [0, 1],
      duration: 1000,
      delay: stagger(150, { start: 300 }),
      ease: 'outExpo'
    });

    // Hero Image animation
    animate(heroImageRef.current, {
      translateX: [50, 0],
      opacity: [0, 1],
      duration: 1200,
      delay: 500,
      ease: 'outExpo'
    });

    // Product Cards animation
    animate('.product-card', {
      translateY: [40, 0],
      opacity: [0, 1],
      duration: 1000,
      delay: stagger(150, { start: 800 }), 
      ease: 'outElastic(1, 1)'
    });
  }, [isCustomiseMode]);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    setIsMenuOpen(false); 
    
    const target = document.getElementById(targetId);
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 80,
        behavior: 'smooth'
      });
    } else if (targetId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  if (isCustomiseMode) {
    return <CustomiserPage onClose={() => setIsCustomiseMode(false)} />;
  }

  return (
    <div id="top" className={`min-h-screen font-sans overflow-x-hidden transition-colors duration-300 ${isDarkMode ? 'dark bg-slate-950 text-slate-50 selection:bg-indigo-500 selection:text-white' : 'bg-slate-50 text-slate-900 selection:bg-indigo-500 selection:text-white'}`}>
      
      {/* NAVBAR */}
      <nav ref={navRef} className="fixed w-full top-0 z-50 bg-white/80 dark:bg-slate-950/80 backdrop-blur-lg border-b border-slate-200/50 dark:border-slate-800 opacity-0 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
          <div className="flex items-center gap-3 cursor-pointer" onClick={(e) => scrollToSection(e as any, 'top')}>
            <div className="w-10 h-10 bg-indigo-600 text-white font-black flex items-center justify-center rounded-xl shadow-lg shadow-indigo-200 dark:shadow-none transition-shadow">C</div>
            <h1 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white transition-colors">Cemal<span className="text-indigo-600 dark:text-indigo-400">-Cemol</span></h1>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 text-sm font-semibold text-slate-600 dark:text-slate-300">
            <a href="#" onClick={(e) => scrollToSection(e, 'top')} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Beranda</a>
            <a href="#layanan" onClick={(e) => scrollToSection(e, 'layanan')} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Layanan</a>
            <a href="#tentang" onClick={(e) => scrollToSection(e, 'tentang')} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Tentang</a>
          </div>
          
          <div className="hidden md:flex gap-4 items-center">
            {/* Dark Mode Toggle Desktop */}
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-600 dark:text-slate-300 cursor-pointer"
              aria-label="Toggle Dark Mode"
            >
              {isDarkMode ? '☀️' : '🌙'}
            </button>
            <button 
              onClick={() => setIsCustomiseMode(true)}
              className="bg-indigo-50 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 font-bold py-2.5 px-5 rounded-xl transition-all transform hover:scale-105 active:scale-95 cursor-pointer border border-indigo-200 dark:border-indigo-800"
            >
              Coba Web Builder
            </button>
            <button className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-2.5 px-5 rounded-xl shadow-md shadow-indigo-200 dark:shadow-none transition-all transform hover:scale-105 active:scale-95 cursor-pointer">
              Pesan Sekarang
            </button>
          </div>

          {/* Hamburger Menu & Dark Mode Toggle untuk Mobile */}
          <div className="md:hidden flex items-center gap-2 z-50">
            <button 
              onClick={() => setIsCustomiseMode(true)}
              className="bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300 text-xs font-bold py-2 px-3 rounded-lg"
            >
              Builder
            </button>
            <button 
              className="flex flex-col justify-center items-center w-10 h-10 gap-1.5 cursor-pointer"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle Menu"
            >
              <span className={`block w-6 h-0.5 bg-slate-900 dark:bg-white transition-transform duration-300 origin-center ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
              <span className={`block w-6 h-0.5 bg-slate-900 dark:bg-white transition-opacity duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}></span>
              <span className={`block w-6 h-0.5 bg-slate-900 dark:bg-white transition-transform duration-300 origin-center ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        <div className={`md:hidden absolute top-20 left-0 w-full bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border-b border-slate-200/50 dark:border-slate-800/50 shadow-xl transition-all duration-300 overflow-hidden ${isMenuOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="flex flex-col p-6 gap-5 font-semibold text-slate-600 dark:text-slate-300">
            <a href="#" onClick={(e) => scrollToSection(e, 'top')} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Beranda</a>
            <a href="#layanan" onClick={(e) => scrollToSection(e, 'layanan')} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Layanan</a>
            <a href="#tentang" onClick={(e) => scrollToSection(e, 'tentang')} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Tentang</a>
            <hr className="border-slate-100 dark:border-slate-800 my-1 transition-colors" />
            <button onClick={toggleTheme} className="text-left w-full hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
              Toggle Dark Mode ({isDarkMode ? 'On' : 'Off'})
            </button>
            <button className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 rounded-xl shadow-md dark:shadow-none text-center cursor-pointer transition-colors">Pesan Sekarang</button>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="pt-32 pb-20 px-6 max-w-7xl mx-auto min-h-[90vh] flex flex-col md:flex-row items-center gap-12">
        <div ref={heroTextRef} className="flex-1 space-y-8 text-center md:text-left z-10">
          <div className="inline-block opacity-0 bg-indigo-50 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-300 font-bold px-4 py-2 rounded-full text-sm mb-2 border border-indigo-100 dark:border-indigo-500/30 transition-colors duration-300">
            ✨ Jasa Web Front-End Premium
          </div>
          <h2 className="text-5xl md:text-7xl font-black leading-[1.1] text-slate-900 dark:text-white opacity-0 transition-colors duration-300">
            Wujudkan Website <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-500 dark:from-indigo-400 dark:to-violet-400">
              Impian Anda.
            </span>
          </h2>
          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-xl mx-auto md:mx-0 leading-relaxed opacity-0 transition-colors duration-300">
            Kami menyediakan layanan pembuatan website front-end profesional, responsif, dan modern dengan teknologi terbaru untuk memajukan bisnis Anda.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start opacity-0">
            <button className="bg-slate-900 dark:bg-white hover:bg-slate-800 dark:hover:bg-slate-200 text-white dark:text-slate-900 font-bold py-4 px-8 rounded-2xl shadow-xl shadow-slate-200 dark:shadow-none transition-all transform hover:-translate-y-1 cursor-pointer flex items-center justify-center gap-2">
              Mulai Projek
            </button>
            <button className="bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 font-bold py-4 px-8 rounded-2xl transition-all cursor-pointer flex items-center justify-center">
              Lihat Portofolio
            </button>
          </div>
        </div>
        <div ref={heroImageRef} className="flex-1 relative w-full opacity-0">
          <div className="absolute inset-0 bg-gradient-to-tr from-indigo-100 to-purple-50 dark:from-indigo-900/30 dark:to-purple-900/30 rounded-3xl transform rotate-3 scale-105 -z-10 transition-colors duration-300"></div>
          <img 
            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=1200" 
            alt="Frontend Development" 
            className="w-full object-cover rounded-3xl shadow-2xl dark:shadow-indigo-900/20 h-[500px] transition-shadow duration-300"
          />
        </div>
      </section>

      {/* PRODUCT SECTION */}
      <section id="layanan" className="py-24 px-6 max-w-7xl mx-auto bg-white dark:bg-slate-900 rounded-[3rem] shadow-sm border border-slate-100 dark:border-slate-800 my-10 scroll-mt-24 transition-colors duration-300">
        <div className="text-center mb-16">
          <h3 className="text-4xl font-black text-slate-900 dark:text-white mb-4 transition-colors duration-300">Paket Layanan Kami</h3>
          <p className="text-slate-500 dark:text-slate-400 text-lg transition-colors duration-300">Solusi website yang sesuai dengan kebutuhan Anda</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          
          {/* Card 1 */}
          <div className="product-card opacity-0 group bg-slate-50 dark:bg-slate-800/50 rounded-3xl p-4 transition-all duration-300 hover:shadow-2xl hover:shadow-indigo-100 dark:hover:shadow-indigo-900/30 hover:-translate-y-2 border border-slate-100 dark:border-slate-700 flex flex-col h-full">
            <div className="relative h-64 rounded-2xl overflow-hidden mb-6 bg-white dark:bg-slate-700 shrink-0 transition-colors duration-300">
              <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80" alt="Landing Page" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute top-4 right-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur text-xs font-bold px-3 py-1.5 rounded-full shadow-sm text-indigo-600 dark:text-indigo-400 transition-colors duration-300">
                Terpopuler
              </div>
            </div>
            <div className="px-2 flex flex-col flex-grow">
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-bold text-xl text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">Paket Basic</h4>
              </div>
              <p className="text-indigo-600 dark:text-indigo-400 text-sm font-semibold mb-4 transition-colors">Landing Page</p>
              
              <ul className="text-sm text-slate-600 dark:text-slate-300 mb-6 space-y-2 flex-grow transition-colors">
                <li className="flex items-start gap-2"><span className="text-indigo-500 font-bold">✓</span> 1 Halaman Responsif</li>
                <li className="flex items-start gap-2"><span className="text-indigo-500 font-bold">✓</span> Desain UI/UX Eksklusif</li>
                <li className="flex items-start gap-2"><span className="text-indigo-500 font-bold">✓</span> Formulir Kontak Email</li>
                <li className="flex items-start gap-2"><span className="text-indigo-500 font-bold">✓</span> Optimasi Kecepatan Web</li>
              </ul>

              <div className="flex justify-between items-end mt-auto pt-4 border-t border-slate-200 dark:border-slate-700 transition-colors">
                <div className="flex flex-col">
                  <span className="text-xs text-slate-400 dark:text-slate-500 line-through transition-colors">Rp 1.500.000</span>
                  <span className="font-black text-xl text-slate-900 dark:text-white transition-colors">Rp 999.000</span>
                </div>
                <button className="bg-slate-900 dark:bg-indigo-600 text-white font-bold py-2 px-4 rounded-xl hover:bg-indigo-600 dark:hover:bg-indigo-500 transition-colors shadow-lg dark:shadow-none cursor-pointer">
                  Pilih
                </button>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="product-card opacity-0 group bg-slate-50 dark:bg-slate-800/50 rounded-3xl p-4 transition-all duration-300 hover:shadow-2xl hover:shadow-indigo-100 dark:hover:shadow-indigo-900/30 hover:-translate-y-2 border border-slate-100 dark:border-slate-700 flex flex-col h-full">
            <div className="relative h-64 rounded-2xl overflow-hidden mb-6 bg-white dark:bg-slate-700 shrink-0 transition-colors duration-300">
              <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80" alt="Company Profile" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            </div>
            <div className="px-2 flex flex-col flex-grow">
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-bold text-xl text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">Paket Standard</h4>
              </div>
              <p className="text-indigo-600 dark:text-indigo-400 text-sm font-semibold mb-4 transition-colors">Company Profile</p>
              
              <ul className="text-sm text-slate-600 dark:text-slate-300 mb-6 space-y-2 flex-grow transition-colors">
                <li className="flex items-start gap-2"><span className="text-indigo-500 font-bold">✓</span> Hingga 5 Halaman</li>
                <li className="flex items-start gap-2"><span className="text-indigo-500 font-bold">✓</span> Animasi Transisi Halus</li>
                <li className="flex items-start gap-2"><span className="text-indigo-500 font-bold">✓</span> Integrasi SEO Dasar</li>
                <li className="flex items-start gap-2"><span className="text-indigo-500 font-bold">✓</span> Galeri Portofolio & Testimoni</li>
              </ul>

              <div className="flex justify-between items-end mt-auto pt-4 border-t border-slate-200 dark:border-slate-700 transition-colors">
                <div className="flex flex-col">
                  <span className="font-black text-xl text-slate-900 dark:text-white transition-colors">Rp 2.500.000</span>
                </div>
                <button className="bg-slate-900 dark:bg-indigo-600 text-white font-bold py-2 px-4 rounded-xl hover:bg-indigo-600 dark:hover:bg-indigo-500 transition-colors shadow-lg dark:shadow-none cursor-pointer">
                  Pilih
                </button>
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="product-card opacity-0 group bg-slate-50 dark:bg-slate-800/50 rounded-3xl p-4 transition-all duration-300 hover:shadow-2xl hover:shadow-indigo-100 dark:hover:shadow-indigo-900/30 hover:-translate-y-2 border border-slate-100 dark:border-slate-700 flex flex-col h-full">
            <div className="relative h-64 rounded-2xl overflow-hidden mb-6 bg-white dark:bg-slate-700 shrink-0 transition-colors duration-300">
              <img src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80" alt="Web App" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute top-4 right-4 bg-indigo-600 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">
                Rekomendasi
              </div>
            </div>
            <div className="px-2 flex flex-col flex-grow">
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-bold text-xl text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">Paket Premium</h4>
              </div>
              <p className="text-indigo-600 dark:text-indigo-400 text-sm font-semibold mb-4 transition-colors">Web App Interaktif</p>
              
              <ul className="text-sm text-slate-600 dark:text-slate-300 mb-6 space-y-2 flex-grow transition-colors">
                <li className="flex items-start gap-2"><span className="text-indigo-500 font-bold">✓</span> Single Page App (React)</li>
                <li className="flex items-start gap-2"><span className="text-indigo-500 font-bold">✓</span> Integrasi REST API / Backend</li>
                <li className="flex items-start gap-2"><span className="text-indigo-500 font-bold">✓</span> State Management Kompleks</li>
                <li className="flex items-start gap-2"><span className="text-indigo-500 font-bold">✓</span> Maintenance Gratis 1 Bulan</li>
              </ul>

              <div className="flex justify-between items-end mt-auto pt-4 border-t border-slate-200 dark:border-slate-700 transition-colors">
                <div className="flex flex-col">
                  <span className="text-xs text-slate-400 dark:text-slate-500 line-through transition-colors">Rp 7.500.000</span>
                  <span className="font-black text-xl text-slate-900 dark:text-white transition-colors">Rp 5.000.000</span>
                </div>
                <button className="bg-slate-900 dark:bg-indigo-600 text-white font-bold py-2 px-4 rounded-xl hover:bg-indigo-600 dark:hover:bg-indigo-500 transition-colors shadow-lg dark:shadow-none cursor-pointer">
                  Pilih
                </button>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer id="tentang" className="bg-slate-900 dark:bg-slate-950 text-slate-400 py-12 px-6 mt-10 scroll-mt-20 transition-colors duration-300">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-indigo-600 text-white font-black flex items-center justify-center rounded-lg">C</div>
            <span className="text-xl font-bold text-white">Cemal-Cemol</span>
          </div>
          <p className="text-sm">© 2026 Cemal-Cemol Web Studio. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition">Instagram</a>
            <a href="#" className="hover:text-white transition">Twitter</a>
            <a href="#" className="hover:text-white transition">LinkedIn</a>
          </div>
        </div>
      </footer>

    </div>
  );
}