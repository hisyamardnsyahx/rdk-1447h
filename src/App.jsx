// src/App.jsx
import React, { useState, useEffect } from 'react';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import SplashScreen from './components/common/SplashScreen';

// Import Halaman-Halaman
import Home from './pages/Home';
import Artikel from './pages/Artikel';
import Donasi from './pages/Donasi';
import Kalender from './pages/Kalender';
import Galeri from './pages/Galeri';
import Kuis from './pages/Kuis';
import Menu from './pages/Menu';

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [animateContent, setAnimateContent] = useState(false);
  
  // 1. AMBIL ALAMAT URL SEKARANG
  const path = window.location.pathname;

  useEffect(() => {
    // Reset animasi biar mulus
    setAnimateContent(false);

    // LOGIKA SPLASH SCREEN:
    // Kita cuma mau Splash Screen muncul lama di HOME ('/')
    // Kalau di halaman lain, percepat aja biar gak ganggu user
    if (path === '/') {
      const splashTimer = setTimeout(() => {
        setShowSplash(false);
        const contentTimer = setTimeout(() => {
          setAnimateContent(true);
        }, 500);
        return () => clearTimeout(contentTimer);
      }, 3000);
      return () => clearTimeout(splashTimer);
    } else {
      // Di halaman lain, langsung hilangkan splash screen
      setShowSplash(false);
      setTimeout(() => setAnimateContent(true), 100);
    }
  }, [path]); // Efek dijalankan ulang kalau URL berubah (walaupun di mode reload ini otomatis)

  // 2. FUNGSI UNTUK MILIH HALAMAN
  const renderPage = () => {
    switch (path) {
      case '/':
        return <Home startAnimation={animateContent} />;
      case '/Artikel':
        return <Artikel startAnimation={animateContent} />;
      case '/Donasi':
        return <Donasi startAnimation={animateContent} />;
      case '/Kalender':
        return <Kalender startAnimation={animateContent} />;
      case '/Galeri':
        return <Galeri startAnimation={animateContent} />;
      case '/Kuis':
        return <Kuis startAnimation={animateContent} />;
      case '/Menu':
        return <Menu startAnimation={animateContent} />;
      default:
        // Kalau halaman gak dikenal, balikin ke Home
        return <Home startAnimation={animateContent} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5] font-montserrat flex flex-col relative">
      
      {/* 1. SPLASH SCREEN (Cuma muncul animasi full di Home) */}
      {path === '/' && <SplashScreen isVisible={showSplash} />}

      {/* 2. HEADER */}
      <div className={`fixed top-0 left-0 w-full z-40 transition-all duration-1000 ease-out 
          ${animateContent ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`}>
        <Header />
      </div>

      {/* 3. MAIN CONTENT (DINAMIS SESUAI HALAMAN) */}
      <main className="flex-grow mt-20">
        {/* JANGAN TULIS <Home /> DISINI! PANGGIL FUNGSI renderPage() */}
        {renderPage()}
      </main>

      {/* 4. FOOTER */}
      <div className={`transition-all duration-1000 ease-out ${animateContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <Footer />
      </div>

    </div>
  )
}

export default App;