// src/components/common/SplashScreen.jsx
import React from 'react';

const SplashScreen = ({ isVisible }) => {
  return (
    <div 
      className={`fixed inset-0 bg-[#800000] z-50 flex flex-col items-center justify-center 
      transition-all duration-1500 ease-in-out ${ // <--- INI KUNCINYA
        isVisible 
          ? "opacity-100 visible" 
          : "opacity-0 invisible pointer-events-none" 
      }`}
    >
      {/* Konten Logo Tetap Sama */}
      <div className={`text-center transition-transform duration-1500 ${!isVisible ? 'scale-110' : 'scale-100'}`}>
        <img 
          src="/vite.svg" // Pastikan path ini benar
          alt="Loading..." 
          className="w-32 h-32 md:w-48 md:h-48 object-contain mb-4 mx-auto animate-pulse"
        />
        <h2 className="font-playfair text-[#F5F5DC] text-2xl font-bold tracking-widest uppercase">
          Ramadhan Di Kampus
        </h2>
        <p className="font-montserrat text-rdk-gold text-sm tracking-wider mt-2">
          Universitas Gadjah Mada
        </p>
      </div>

      <div className="absolute bottom-10">
        <div className="w-8 h-8 border-4 border-rdk-gold border-t-transparent rounded-full animate-spin"></div>
      </div>
    </div>
  );
};

export default SplashScreen;