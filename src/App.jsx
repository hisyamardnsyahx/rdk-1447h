// src/App.jsx
import React, { useState, useEffect } from 'react';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import SplashScreen from './components/common/SplashScreen'; // Pindahkan import ke sini

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [animateContent, setAnimateContent] = useState(false);

  useEffect(() => {
    const splashTimer = setTimeout(() => {
      setShowSplash(false);
      const contentTimer = setTimeout(() => {
        setAnimateContent(true);
      }, 500);
    }, 3000);
    return () => clearTimeout(splashTimer);
  }, []);

  return (
    <div className="min-h-screen bg-[#F5F5F5] font-montserrat flex flex-col relative">
      
      {/* 1. SPLASH SCREEN (Z-50: Paling Atas) */}
      <SplashScreen isVisible={showSplash} />

      {/* 2. HEADER (FIXED + Z-40) */}
      {/* TAMBAHKAN: fixed, top-0, w-full, z-40 */}
      {/* Z-40 supaya di atas konten Home, tapi di bawah Splash Screen (z-50) */}
      <div className={`fixed top-0 left-0 w-full z-40 transition-all duration-1000 ease-out 
          ${animateContent ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`}>
        <Header />
      </div>

      {/* 3. MAIN CONTENT */}
      <main className="flex-grow mt-20">
        <Home startAnimation={animateContent} />
      </main>

      {/* 4. FOOTER */}
      <div className={`transition-all duration-1000 ease-out ${animateContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <Footer />
      </div>

    </div>
  )
}

export default App;