// src/components/layout/Header.jsx
import { useState, useEffect } from 'react';
import ReactDOM from 'react-dom';

// --- 1. DATA LINK (Ditaruh luar biar stabil) ---
const leftLinks = [
  { name: "Sahur & Takjil", link: "/Menu" },
  { name: "Donasi", link: "/Donasi" },
  { name: "Artikel", link: "/Artikel" },
];

const rightLinks = [
  { name: "Kalender Ajaib", link: "/Kalender" },
  { name: "Galeri", link: "/Galeri" },
  { name: "Main Kuis", link: "/Kuis" },
];

const mobileLinks = [
  { name: "Beranda", link: "/" }, 
  ...leftLinks,
  ...rightLinks
];

// --- 2. KOMPONEN MENU MOBILE (Ditaruh luar Header biar animasi jalan) ---
const MobileMenuOverlay = ({ isOpen, onClose }) => {
  // Render Portal ke Body
  return ReactDOM.createPortal(
    <div 
      className={`fixed inset-0 z-[99999] flex flex-col items-center justify-center 
        transition-all duration-500 ease-in-out bg-[#800000]
        ${isOpen 
          ? "opacity-100 visible pointer-events-auto" 
          : "opacity-0 invisible pointer-events-none delay-300" 
        }`}
    >
      
      {/* Tombol Close */}
      <button 
        onClick={onClose}
        className={`absolute top-6 right-6 p-4 text-white hover:text-rdk-gold transition-all duration-500
          ${isOpen ? 'opacity-100 rotate-0 delay-300' : 'opacity-0 -rotate-90'}`}
      >
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" /></svg>
      </button>

      {/* Logo */}
      <div className={`mb-8 text-center transition-all duration-700 delay-100
          ${isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`}>
         <img src="/vite.svg" alt="RDK Logo" className="w-24 h-24 object-contain mx-auto" />
         <div className="h-1 w-20 bg-[#F5F5DC] mx-auto mt-4 rounded-full"></div>
      </div>

      {/* List Menu (Waterfall Animation) */}
      <div className="flex flex-col space-y-6 text-center w-full px-6">
        {mobileLinks.map((item, idx) => (
          <a 
            key={idx} 
            href={item.link}
            onClick={onClose}
            style={{ transitionDelay: `${100 + (idx * 50)}ms` }} // Delay bertingkat
            className={`font-playfair font-bold text-3xl text-[#F5F5DC] hover:text-rdk-gold transition-all duration-500 ease-out transform
              ${isOpen 
                ? 'opacity-100 translate-y-0 scale-100' 
                : 'opacity-0 translate-y-10 scale-90'
              }`}
          >
            {item.name}
          </a>
        ))}
      </div>

      {/* Footer */}
      <div className={`absolute bottom-10 text-white/50 text-sm tracking-widest uppercase transition-all duration-1000 delay-500
          ${isOpen ? 'opacity-100' : 'opacity-0'}`}>
        Ramadhan 1447 H
      </div>
    </div>,
    document.body
  );
};

// --- 3. COMPONENT HEADER UTAMA ---
const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : 'unset';
  }, [isMobileMenuOpen]);

  const handleLogoClick = (e) => {
    e.preventDefault();
    if (window.innerWidth < 1024) {
       setIsMobileMenuOpen(true);
    } else {
       window.location.href = '/';
    }
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${scrolled ? 'py-2' : 'py-6'}`}>
        <div className="max-w-7xl mx-auto px-4 relative text-center">
          <div className="relative w-full filter drop-shadow-2xl">
            
            {/* Navbar Body */}
            <div className="bg-[#800000] h-20 rounded-xl flex items-center justify-between px-4 lg:px-12 relative z-20">
              <div className="hidden lg:flex flex-1 justify-start gap-[40px]">
                {leftLinks.map((item) => (
                  <a key={item.name} href={item.link} className="font-playfair font-bold text-white text-sm tracking-wide hover:text-rdk-gold transition-colors">{item.name}</a>
                ))}
              </div>
              <div className="w-20 lg:w-32 pointer-events-none"></div>
              <div className="hidden lg:flex flex-1 justify-end gap-[40px]">
                {rightLinks.map((item) => (
                  <a key={item.name} href={item.link} className="font-playfair font-bold text-white text-sm tracking-wide hover:text-rdk-gold transition-colors">{item.name}</a>
                ))}
              </div>
            </div>

            {/* Logo Tengah */}
            <div className="absolute left-1/2 -translate-x-1/2 top-0 z-30 flex flex-col items-center">
              <div className="text-[#800000] mt-[79px]"> 
                <svg width="140" height="20" viewBox="0 0 140 20" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                  <path d="M0 0 C 30 0, 50 15, 70 15 C 90 15, 110 0, 140 0 V-10 H0 Z" />
                </svg>
              </div>
              <div onClick={handleLogoClick} className="absolute top-[15px] cursor-pointer group">
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-rdk-gold/40 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                 <img src="/vite.svg" alt="RDK" className="h-[60px] w-[60px] drop-shadow-lg" />
              </div>
            </div>

          </div>
        </div>
      </nav>

      {/* Render Menu Mobile Overlay */}
      <MobileMenuOverlay isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
    </>
  );
};

export default Header;