import React from 'react';

// Import Komponen yang sudah kita buat
import Header from '../components/layout/Header';
import HeroSection from '../components/home/HeroSection';

const Home = () => {
  return (
    <div className="relative w-full overflow-x-hidden">
      
      {/* 1. NAVBAR (Header) */}
      {/* Posisinya fixed, jadi dia akan ngambang di atas konten lain */}
      

      {/* 2. HERO SECTION */}
      {/* Ini halaman muka utama (yang gambar Infinity tadi) */}
      <HeroSection />

      {/* 3. SECTION SELANJUTNYA (NANTI) */}
      {/* Nanti di sini kita tambah section Jadwal Sholat, Artikel, dll. */}
      {/* <JadwalSholatSection /> */}
      
    </div>
  );
};

export default Home;