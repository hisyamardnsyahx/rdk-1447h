import React from 'react';
import { Clock } from 'lucide-react'; 
import useCountdown from '../../hooks/useCountdown'; 

// ✅ IMPORT BACKGROUND
import InfinityBg from '../../assets/images/infinity-rdk.png';
const imgVector = "https://www.figma.com/api/mcp/asset/7f24ff5b-c40f-438a-9d8f-a8d72b71ddd0";

const HeroSection = () => {
  const { hours, minutes, seconds } = useCountdown();

  return (
    <section className="relative w-full min-h-screen flex items-center overflow-hidden pt-24 pb-12 lg:py-0">

      {/* === BACKGROUND LAYER === */}
      <img
        src={InfinityBg}
        alt="Infinity Pattern"
        className="absolute inset-0 w-full h-full object-cover z-0"
        style={{ opacity: 1 }}
      />

      {/* === VECTOR OVERLAY === */}
      <div className="absolute inset-[-20%_-7.89%_-21.08%_-7.89%] z-[5] pointer-events-none">
        <img alt="" className="block max-w-none size-full object-cover" src={imgVector} />
      </div>

      {/* === CONTAINER UTAMA === */}
      <div className="container mx-auto max-w-7xl px-6 lg:px-12 relative z-10 w-full">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          
          {/* --- KOLOM KIRI (TEKS) --- */}
          {/* UPDATE: items-center (biar tengah di HP), lg:items-start (biar kiri di Laptop) */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left space-y-4 lg:space-y-6">
            
            <div className="mb-1 lg:mb-2">
               <img src="/rdk-red.png" alt="RDK Logo" className="h-14 md:h-20 w-auto object-contain" />
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-7xl font-serif font-bold text-[#4A0404] leading-[1.15]">
              Ramadhan <br />
              <span className="text-[#8B0000]">Di Kampus</span> <br />
              Universitas <br />
              Gadjah Mada
            </h1>

            {/* UPDATE: mx-auto lg:mx-0 (biar paragrafnya di tengah juga pas HP) */}
            <p className="text-[#2D0A0A] text-sm md:text-lg leading-relaxed font-sans mt-2 font-medium max-w-md mx-auto lg:mx-0">
              Menghadirkan nuansa kehangatan dan keberkahan di kampus biru. Mari sambut bulan suci dengan penuh suka cita.
            </p>
          </div>

          {/* --- KOLOM KANAN (FOTO & WIDGET) --- */}
          <div className="lg:col-span-7 relative flex justify-center lg:justify-end mt-6 lg:mt-0">
            
            {/* CONTAINER WRAPPER */}
            {/* KUNCI LEBARNYA DI SINI: max-w-[340px]. Jadi Foto & Widget lebarnya bakal SAMA. */}
            <div className="relative w-full max-w-[340px] md:max-w-md lg:max-w-[500px] flex flex-col md:block items-center">
              
              {/* Foto Utama */}
              <div className="relative z-10 w-full rounded-[2rem] md:rounded-[2.5rem] overflow-hidden shadow-2xl border-[4px] md:border-[6px] border-white aspect-[4/5]">
                <img 
                  src="/hero-img.png" 
                  alt="Suasana RDK" 
                  className="w-full h-full object-cover"
                />
              </div>

              {/* --- WIDGET 1: HARI KE-24 --- */}
              {/* MOBILE: relative, w-full (ikut lebar container foto 340px), rounded-xl (biar senada) */}
              <div className="animate-wiggle relative md:absolute mt-4 md:mt-0 md:top-6 md:-left-10 z-20 bg-[#8B0000] text-white p-5 md:p-6 rounded-2xl md:rounded-[1.5rem] shadow-xl border-[3px] md:border-[4px] border-white w-full md:w-auto md:min-w-[180px]">
                <div className="text-[10px] font-bold opacity-90 mb-1 border-b border-white/20 pb-2 inline-block uppercase tracking-wider">
                  Ramadhan 1447H
                </div>
                <div className="text-3xl md:text-4xl font-serif font-bold mt-1">Hari Ke-24</div>
              </div>

              {/* --- WIDGET 2: COUNTDOWN --- */}
              {/* MOBILE: relative, w-full (ikut lebar container foto), mt-3 (jarak tipis) */}
              <div className="animate-wiggle-slow relative md:absolute mt-3 md:mt-0 md:-bottom-8 md:-right-6 z-20 bg-[#500000] text-white p-5 md:p-6 rounded-2xl md:rounded-[2rem] shadow-2xl border-[3px] md:border-[4px] border-white w-full md:w-auto md:min-w-[300px]">
                 
                <div className="flex items-start gap-3 md:gap-4 mb-3 md:mb-4">
                  <div className="p-2 bg-white/10 rounded-full border border-white/20">
                     <Clock className="text-white w-5 h-5 md:w-6 md:h-6" />
                  </div>
                  <div>
                    <div className="text-[10px] md:text-xs font-bold opacity-80 uppercase tracking-wide">Hitung Mundur Menuju</div>
                    <div className="text-base md:text-lg font-bold">Sholat Dhuhur</div>
                    <div className="text-[10px] md:text-xs opacity-60 mt-1">29 Maret 2026</div>
                  </div>
                </div>

                 {/* Kotak Angka */}
                 <div className="bg-[#FDFBF7] rounded-xl p-3 md:p-4 flex items-center justify-between text-[#680000]">
                   <div className="text-center w-14 md:w-16">
                      <span className="text-xl md:text-2xl font-bold block">{hours}</span>
                      <span className="text-[8px] md:text-[10px] font-bold uppercase tracking-wider">Hours</span>
                   </div>
                   <span className="text-xl font-bold opacity-30">:</span>
                   <div className="text-center w-14 md:w-16">
                      <span className="text-xl md:text-2xl font-bold block">{minutes}</span>
                      <span className="text-[8px] md:text-[10px] font-bold uppercase tracking-wider">Minutes</span>
                   </div>
                   <span className="text-xl font-bold opacity-30">:</span>
                   <div className="text-center w-14 md:w-16">
                      <span className="text-xl md:text-2xl font-bold block">{seconds}</span>
                      <span className="text-[8px] md:text-[10px] font-bold uppercase tracking-wider">Seconds</span>
                   </div>
                 </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;