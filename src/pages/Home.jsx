// src/pages/Home.jsx
import React from 'react';
import WaveBg from '../assets/images/infinity-rdk.png'; 

const Home = ({ startAnimation }) => {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gray-50 p-4 pt-28 pb-20">

      {/* --- PERBAIKAN FILTER GAMBAR --- */}
      <div 
        // 1. HAPUS 'opacity-60'. Kita bikin dia 100% muncul.
        className="absolute inset-0 z-0"
        style={{
            backgroundImage: `url(${WaveBg})`,
            backgroundSize: '500px auto', // Atur ukuran sesuai selera
            backgroundRepeat: 'repeat',
            backgroundPosition: 'top center',
            
            // --- INI RAHASIANYA BEB ---
            // contrast(150%): Bikin perbedaan warna makin tajam
            // brightness(90%): Gelapin dikit biar gak terlalu putih silau
            // grayscale(100%): Biar warnanya jadi hitam-putih tegas
            filter: 'contrast(150%) brightness(90%) grayscale(100%)',
            
            // Opsional: Kalau masih kurang gelap, pakai mix-blend-mode
            mixBlendMode: 'multiply' 
        }}
      ></div>

      {/* --- KOTAK GELAP (KONTEN) --- */}
      <div className="relative z-10 w-full max-w-6xl bg-black/80 backdrop-blur-sm rounded-[3rem] shadow-2xl overflow-hidden px-6 py-20 md:px-12 md:py-28 text-center">

         <div className="absolute top-0 left-0 w-64 h-64 bg-rdk-gold opacity-20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
         <div className="absolute bottom-0 right-0 w-96 h-96 bg-rdk-gold opacity-20 rounded-full blur-3xl translate-x-1/3 translate-y-1/3"></div>

         <div className="relative z-20 space-y-6 mx-auto max-w-4xl"> 
            
            <h1 className={`font-playfair text-4xl md:text-6xl lg:text-7xl font-bold text-[#F5F5DC] leading-tight drop-shadow-lg 
                transform transition-all duration-[1500ms] ease-out
                ${!startAnimation ? 'opacity-0 translate-y-32' : 'opacity-100 translate-y-0'}`}>
              Ramadhan di Kampus <br />
              <span className="text-rdk-gold">1447 Hijriah</span>
            </h1>

            <p className={`font-montserrat text-[#F5F5DC] text-base md:text-xl tracking-wide max-w-2xl mx-auto 
                transform transition-all duration-[1500ms] ease-out delay-300
                ${!startAnimation ? 'opacity-0 translate-y-20' : 'opacity-100 translate-y-0'}`}>
              Semarak 50 Tahun Syiar Kampus Membangun Peradaban
            </p>

            <div className={`pt-10 transform transition-all duration-[1500ms] ease-out delay-700
                ${!startAnimation ? 'opacity-0 translate-y-20 scale-50' : 'opacity-100 translate-y-0 scale-100'}`}>
              <button className="bg-rdk-gold text-[#800000] font-montserrat font-bold py-3 px-8 md:px-12 rounded-full shadow-lg hover:bg-yellow-400 hover:scale-105 transition-all duration-300 cursor-pointer text-sm md:text-base">
                Bismillah, Siap Coding! 🚀
              </button>
            </div>

         </div>
      </div>
    </div>
  );
};

export default Home;