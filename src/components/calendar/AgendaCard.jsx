import React from 'react';

// Icons (Tetap sama)
const iconTime = "https://www.figma.com/api/mcp/asset/e805de7d-f78a-48e3-944e-d0b2b4b41482";
const iconSpeaker = "https://www.figma.com/api/mcp/asset/f51ce22f-0570-447c-93e4-a3bf6440b522";
const iconLocation = "https://www.figma.com/api/mcp/asset/a5390af7-85b4-41fe-846f-7b9db639e92e";
const iconArrow = "https://www.figma.com/api/mcp/asset/ff82eed2-d980-4eb0-b20b-95cd4be9fc06";

const AgendaCard = ({
  day,
  title,
  time,
  speaker,
  location,
  category,
  image,
}) => {
  return (
    <div className="relative w-full shrink-0">
      {/* Background Gradient Hover Effect */}
      <div className="absolute inset-0 w-full h-full bg-gradient-to-b from-[#b7000e] to-[#f4aa3d] rounded-[24px] blur-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-500" />

      <div className="relative w-full bg-white border-2 border-[rgba(183,0,14,0.1)] rounded-[24px] shadow-sm overflow-hidden group hover:shadow-lg transition-all duration-300">
        
        {/* Decorative Background Circles */}
        <div className="absolute top-0 right-0 w-[128px] h-[128px] bg-gradient-to-br from-[rgba(244,170,61,0.1)] to-transparent rounded-bl-[100%] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[96px] h-[96px] bg-gradient-to-tr from-[rgba(183,0,14,0.1)] to-transparent rounded-tr-[100%] pointer-events-none" />

        {/* Main Flex Container */}
        <div className="relative p-5 md:p-6 flex flex-col md:flex-row gap-5 items-center">

          {/* 1. SECTION IMAGE (Left) - Sedikit diperkecil agar proporsional */}
          <div className="shrink-0 w-[96px] h-[96px] md:w-[100px] md:h-[100px]">
            <div className="relative w-full h-full bg-white border-4 border-white rounded-[16px] shadow-md overflow-hidden">
              <img
                src={image}
                alt={speaker}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[rgba(183,0,14,0.2)] to-transparent" />
            </div>
          </div>

          {/* 2. SECTION CONTENT (Middle) */}
          <div className="flex-1 flex flex-col gap-2 w-full text-center md:text-left">
            
            {/* Header: Day Badge */}
            <div className="flex justify-center md:justify-start">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-gradient-to-r from-[rgba(183,0,14,0.1)] to-[rgba(244,170,61,0.1)] border border-[rgba(183,0,14,0.2)] rounded-full">
                <div className="w-1.5 h-1.5 rounded-full bg-[#b7000e]" />
                <span className="font-sans font-bold text-[#8b0010] text-[10px] uppercase tracking-wider">
                  {day}
                </span>
              </div>
            </div>

            {/* Title - Line height diperketat */}
            <h3 className="font-serif text-[#8b0010] text-xl md:text-2xl leading-tight font-bold mb-1">
              {title}
            </h3>

            {/* INFO GRID (UPDATED: Lebih Rapat & Kecil) */}
            {/* Menggunakan Flex pada desktop agar item saling berdekatan (compact) */}
            <div className="flex flex-col md:flex-row md:flex-wrap gap-y-2 gap-x-6 w-full mt-0.5">
              
              {/* Item: Waktu */}
              <div className="flex items-center gap-2.5 justify-center md:justify-start">
                <div className="w-8 h-8 rounded-full bg-[#fcefed] border border-[#f5cdcf] flex items-center justify-center shrink-0 text-[#b7000e]">
                   <img src={iconTime} alt="time" className="w-4 h-4 opacity-80" />
                </div>
                <div className="text-left flex flex-col">
                  <p className="text-[#64748b] text-[10px] font-medium uppercase tracking-wide leading-none mb-0.5">Waktu</p>
                  <p className="font-bold text-[#1e293b] text-[13px] md:text-sm leading-tight">{time}</p>
                </div>
              </div>

              {/* Item: Pemateri */}
              <div className="flex items-center gap-2.5 justify-center md:justify-start">
                 <div className="w-8 h-8 rounded-full bg-[#fff4e5] border border-[#ffe0b2] flex items-center justify-center shrink-0">
                   <img src={iconSpeaker} alt="speaker" className="w-4 h-4 opacity-80" />
                </div>
                <div className="text-left flex flex-col">
                  <p className="text-[#64748b] text-[10px] font-medium uppercase tracking-wide leading-none mb-0.5">Pemateri</p>
                  <p className="font-bold text-[#1e293b] text-[13px] md:text-sm leading-tight line-clamp-1">{speaker}</p>
                </div>
              </div>

              {/* Item: Lokasi */}
              <div className="flex items-center gap-2.5 justify-center md:justify-start">
                <div className="w-8 h-8 rounded-full bg-[#fcefed] border border-[#f5cdcf] flex items-center justify-center shrink-0">
                   <img src={iconLocation} alt="location" className="w-4 h-4 opacity-80" />
                </div>
                <div className="text-left flex flex-col">
                  <p className="text-[#64748b] text-[10px] font-medium uppercase tracking-wide leading-none mb-0.5">Lokasi</p>
                  <p className="font-bold text-[#1e293b] text-[13px] md:text-sm leading-tight line-clamp-1">{location}</p>
                </div>
              </div>
            </div>

            {/* Category Tag */}
             <div className="flex justify-center md:justify-start mt-1">
              <div className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-[#fff8e1] border border-[#ffe0b2] rounded-[6px]">
                <div className="w-1 h-1 rounded-full bg-[#f59e0b]" />
                <span className="text-[#92400e] text-[10px] md:text-[11px] font-medium">{category}</span>
              </div>
            </div>
          </div>

          {/* 3. SECTION BUTTON (Right) */}
          <div className="shrink-0 mt-2 md:mt-0">
            <button className="relative group/btn overflow-hidden rounded-[16px] bg-gradient-to-b from-[#B7000E] to-[#8B0010] hover:brightness-110 h-[40px] px-5 flex items-center justify-center gap-2 transition-all active:scale-95 shadow-md hover:shadow-lg">
              <span className="font-bold text-white text-xs md:text-sm">Detail Kajian</span>
              <img 
                src={iconArrow} 
                alt="arrow" 
                className="w-3.5 h-3.5 invert brightness-0" 
                style={{ filter: 'brightness(0) invert(1)' }} 
              />
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default AgendaCard;