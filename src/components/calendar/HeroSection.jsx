import React from 'react';

export default function HeroSection() {
  return (
    <div className="flex flex-col gap-5 items-center relative w-full text-center z-10">

      <div className="font-playfair leading-[1.2] relative shrink-0 text-[#f4aa3d] text-5xl md:text-7xl lg:text-[96px] drop-shadow-[0_4px_6px_rgba(0,0,0,0.15)] tracking-wide w-full max-w-6xl px-4">
        <p className="mb-0">Kalender Ajaib</p>
        <p>RDK 1447H</p>
      </div>
      <div className="font-montserrat font-medium leading-[1.6] relative shrink-0 text-lg md:text-[22px] text-white w-full max-w-3xl px-4">
        <p className="mb-0">informasi harian untuk seluruh rangkaian agenda</p>
        <p>Ramadhan Di Kampus UGM 1447H</p>
      </div>
    </div>
  );
}
