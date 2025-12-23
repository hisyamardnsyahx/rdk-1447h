// src/components/layout/Header.jsx
import { useState, useEffect } from 'react';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const leftLinks = [
    { name: "Sahur & Takjil", link: "#sahur" },
    { name: "Donasi", link: "#donasi" },
    { name: "Artikel", link: "#artikel" },
  ];

  const rightLinks = [
    { name: "Kalender Ajaib", link: "#kalender" },
    { name: "Galeri", link: "#galeri" },
    { name: "Main Kuis", link: "#kuis" },
  ];

  const allLinks = [...leftLinks, ...rightLinks];

  const handleLogoClick = (e) => {
    if (window.innerWidth < 1024) { 
      e.preventDefault(); 
      setIsMobileMenuOpen(!isMobileMenuOpen);
    }
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'py-2' : 'py-6'}`}>
        <div className="max-w-7xl mx-auto px-4 relative text-center">
          
          {/* WRAPPER UTAMA */}
          <div className="relative w-full filter drop-shadow-2xl">
            
            {/* 1. BADAN UTAMA (KOTAK MERAH SOLID) */}
            <div className="bg-[#800000] h-20 rounded-xl flex items-center justify-between px-4 lg:px-12 relative z-20">
              
              {/* Menu Kiri */}
              <div className="hidden lg:flex flex-1 justify-start gap-[40px] xl:gap-[60px]">
                {leftLinks.map((item) => (
                  <a key={item.name} href={item.link} className="font-playfair font-bold text-white text-sm tracking-wide hover:text-rdk-gold transition-colors whitespace-nowrap">
                    {item.name}
                  </a>
                ))}
              </div>

              {/* AREA TENGAH KITA KOSONGKAN (Bukan pakai spacer, tapi blank space) */}
              <div className="w-20 lg:w-32 pointer-events-none"></div>

              {/* Menu Kanan */}
              <div className="hidden lg:flex flex-1 justify-end gap-[40px] xl:gap-[60px]">
                {rightLinks.map((item) => (
                  <a key={item.name} href={item.link} className="font-playfair font-bold text-white text-sm tracking-wide hover:text-rdk-gold transition-colors whitespace-nowrap">
                    {item.name}
                  </a>
                ))}
              </div>
            </div>

            {/* 2. GROUP TENGAH (LOGO + LENGKUNGAN) */}
            {/* Kita pakai absolute centering biar 100% presisi di tengah */}
            <div className="absolute left-1/2 -translate-x-1/2 top-0 z-30 flex flex-col items-center">
              
              {/* A. LENGKUNGAN MANGKOK (SVG) */}
              {/* Posisi relative terhadap parent absolute */}
              <div className="text-[#800000] mt-[79px]"> 
                <svg 
                  width="140" 
                  height="20" 
                  viewBox="0 0 140 20" 
                  fill="currentColor" 
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* PATH SIMETRIS SEMPURNA */}
                  {/* Start(0,0) -> Curve Bawah Kiri -> Titik Tengah Bawah(70,45) -> Curve Bawah Kanan -> End(140,0) */}
                  <path d="M0 0 C 30 0, 50 15, 70 15 C 90 15, 110 0, 140 0 V-10 H0 Z" />
                </svg>
              </div>

              {/* B. LOGO */}
              {/* Absolute terhadap group tengah, diangkat ke atas (-mt) biar duduk di lengkungan */}
              <div 
                onClick={handleLogoClick}
                className="absolute top-[15px] cursor-pointer group"
              >
                 {/* Glow Effect */}
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-rdk-gold/50 rounded-full blur-xl group-hover:bg-rdk-gold/70 transition-all"></div>
                 
                 <img 
                   src="/vite.svg" // PASTIKAN FILE LOGO BENAR
                   alt="RDK" 
                   className="h-[60px] w-[60px] drop-shadow-lg group-hover:scale-105 transition-transform duration-300"
                 />
              </div>

            </div>

          </div>
        </div>

        {/* --- MOBILE MENU OVERLAY --- */}
        <div className={`fixed inset-0 bg-[#800000] z-[60] transition-all duration-500 ease-in-out flex flex-col items-center justify-center space-y-8 ${isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'}`}>
          <button 
            onClick={() => setIsMobileMenuOpen(false)}
            className="absolute top-8 right-8 text-white hover:text-rdk-gold p-2"
          >
            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
          
          <img src="/vite.svg" className="h-24 w-auto mb-6 animate-bounce" alt="Logo" />
          
          {allLinks.map((item, idx) => (
            <a 
              key={idx} 
              href={item.link}
              onClick={() => setIsMobileMenuOpen(false)}
              className="font-playfair font-bold text-2xl text-white hover:text-rdk-gold transform hover:scale-110 transition-all"
            >
              {item.name}
            </a>
          ))}
        </div>

      </nav>
    </>
  );
};

export default Header;