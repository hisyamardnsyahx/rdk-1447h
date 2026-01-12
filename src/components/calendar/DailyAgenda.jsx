import React from 'react';

const imgImageRamadhan = "https://www.figma.com/api/mcp/asset/812ab55e-0244-4337-a06a-6c9610a91790";
const imgImageSahur = "https://www.figma.com/api/mcp/asset/d99af832-de6a-4cf3-86fa-8e04460da957";
const imgImageBukaPuasa = "https://www.figma.com/api/mcp/asset/fddad15e-95a4-4eba-9ac5-8f55d320381b";
const imgContainer = "https://www.figma.com/api/mcp/asset/b2cb0719-3001-4f09-9974-7736e9c557ac";
const imgIcon = "https://www.figma.com/api/mcp/asset/cb4d45b6-a601-4b03-8f35-ad01779d086e";
const imgIcon1 = "https://www.figma.com/api/mcp/asset/500556ca-344f-47d6-90d3-103907732a31";
const imgIcon2 = "https://www.figma.com/api/mcp/asset/69b14cfd-039a-4720-a3ee-fa8a73d52a7e";
const imgIcon3 = "https://www.figma.com/api/mcp/asset/d35a5058-7921-4b17-ad51-ce1cdb60d881";

const DailyAgenda = () => {
  return (
    <div className="content-stretch flex flex-col gap-[64px] items-start w-full relative mt-16">
      {/* Header Section */}
      <div className="h-[164px] relative shrink-0 w-full">
        <div className="absolute content-stretch flex gap-[12px] h-[20px] items-center justify-center left-0 top-0 w-full">
          <div className="bg-gradient-to-b from-[rgba(0,0,0,0)] h-px shrink-0 to-[#b7000e] w-[48px]" />
          <div className="relative shrink-0 size-[20px]">
            <img alt="" className="block max-w-none size-full" src={imgIcon} />
          </div>
          <div className="bg-gradient-to-b from-[rgba(0,0,0,0)] h-px shrink-0 to-[#b7000e] w-[48px]" />
        </div>
        <div className="absolute h-[28px] left-0 top-[136px] w-full flex justify-center">
          <p className="font-['Arial',sans-serif] leading-[28px] not-italic text-[#4a5565] text-[18px] text-center">
            Senin, 24 Februari 2025 · 24 Ramadhan 1447H
          </p>
        </div>
        <div className="absolute h-[60px] left-1/2 -translate-x-1/2 top-[36px] w-auto text-center flex flex-col items-center">
          <p className="font-serif leading-[60px] not-italic text-[#8b0010] text-[60px] text-center whitespace-nowrap">
            Daily Agenda
          </p>
          <div className="bg-gradient-to-b from-[#b7000e] h-[4px] rounded-full to-[#b7000e] w-[96px] mt-1" />
        </div>
      </div>

      {/* Content Section */}
      <div className="relative shrink-0 w-full flex flex-col xl:flex-row gap-8">

        {/* Left Column */}
        <div className="flex flex-col gap-[32px] items-start flex-1">
          {/* Main Agenda Card */}
          <div className="bg-[rgba(255,255,255,0)] border-2 border-[rgba(183,0,14,0.2)] border-solid flex flex-col h-[388px] items-start overflow-hidden p-[2px] relative rounded-[24px] shadow-lg w-full">
            <div className="h-[384px] overflow-hidden relative shrink-0 w-full rounded-[22px]">
              <img alt="" className="absolute inset-0 object-cover w-full h-full" src={imgImageRamadhan} />
              <div className="absolute inset-0 bg-gradient-to-t from-[#8b0010] to-transparent" />

              {/* Hari Badge */}
              <div className="absolute bg-[#f4aa3d] border border-[rgba(255,255,255,0.2)] flex gap-[8px] h-[46px] items-center right-[24px] px-[21px] py-px rounded-[14px] shadow-md top-[24px]">
                <div className="relative shrink-0 size-[16px]">
                  <img alt="" className="block max-w-none size-full" src={imgIcon1} />
                </div>
                <p className="font-bold leading-[24px] text-[16px] text-white">
                  Hari Ke-24
                </p>
              </div>

              {/* Text Content */}
              <div className="absolute bottom-[32px] left-[32px] right-[32px]">
                <div className="flex gap-[8px] h-[20px] items-center mb-4">
                  <div className="bg-[#f4aa3d] opacity-[0.564] rounded-full shrink-0 size-[8px]" />
                  <p className="font-['Arial',sans-serif] leading-[20px] text-[#f4aa3d] text-[14px] tracking-[0.7px] uppercase">
                    Hari Pertama Ramadhan
                  </p>
                </div>
                <h3 className="font-serif leading-[48px] text-[48px] text-white mb-4">
                  Agenda Hari Ini
                </h3>
                <p className="font-['Arial',sans-serif] leading-[29.25px] text-[18px] text-[rgba(255,255,255,0.9)]">
                  Mari kita awali Ramadhan dengan penuh semangat dan berkah. Jangan lewatkan sajian spesial dan kajian inspiratif hari ini!
                </p>
              </div>
            </div>
          </div>

          {/* Sahur & Buka Puasa Row */}
          <div className="flex flex-col md:flex-row gap-8 w-full">

            {/* Sahur Card */}
            <div className="bg-[rgba(255,255,255,0)] border-2 border-[rgba(183,0,14,0.2)] flex-1 h-[380px] overflow-hidden rounded-[16px] shadow-md relative">
              <div className="absolute h-[160px] left-0 top-0 w-full overflow-hidden">
                <img alt="" className="absolute inset-0 object-cover w-full h-full" src={imgImageSahur} />
                <div className="absolute inset-0 bg-black/10" />
                <div className="absolute bg-[#b7000e] border border-[rgba(255,255,255,0.2)] h-[42px] right-[12px] rounded-[14px] shadow-sm top-[12px] px-4 flex items-center justify-center">
                  <p className="font-bold text-[16px] text-white">04:32</p>
                </div>
              </div>

              <div className="absolute top-[160px] left-0 w-full p-[24px] flex flex-col gap-[16px]">
                <div className="flex gap-[12px] h-[48px] items-center">
                  <div className="bg-gradient-to-b from-[#b7000e] to-[#8b0010] rounded-[14px] shadow-sm shrink-0 size-[48px] flex items-center justify-center">
                    <img alt="" className="size-[24px]" src={imgIcon2} />
                  </div>
                  <div className="flex flex-col">
                    <p className="font-bold text-[12px] text-[rgba(183,0,14,0.7)] tracking-[0.6px] uppercase">
                      Waktu Imsak
                    </p>
                    <p className="font-bold text-[#8b0010] text-[24px]">
                      Menu Sahur
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-[10px]">
                  <div className="flex gap-[8px] items-center">
                    <span className="text-[18px]">🌙</span>
                    <span className="text-[#364153] text-[14px]">Kurma Smoothies</span>
                  </div>
                  <div className="flex gap-[8px] items-center">
                    <span className="text-[18px]">💧</span>
                    <span className="text-[#364153] text-[14px]">Air Zam-Zam Sejukkan</span>
                  </div>
                  <div className="flex gap-[8px] items-center">
                    <span className="text-[18px]">🍚</span>
                    <span className="text-[#364153] text-[14px]">Nasi Uduk Spesial</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Buka Puasa Card */}
            <div className="bg-[rgba(255,255,255,0)] border-2 border-[rgba(244,170,61,0.3)] flex-1 h-[380px] overflow-hidden rounded-[16px] shadow-md relative">
              <div className="absolute inset-0 bg-[#f4aa3d]/5 pointer-events-none" />
              <div className="absolute h-[160px] left-0 top-0 w-full overflow-hidden">
                <img alt="" className="absolute inset-0 object-cover w-full h-full" src={imgImageBukaPuasa} />
                <div className="absolute bg-[#f4aa3d] border border-[rgba(255,255,255,0.2)] h-[42px] right-[12px] rounded-[14px] shadow-sm top-[12px] px-4 flex items-center justify-center">
                  <p className="font-bold text-[16px] text-white">17:45</p>
                </div>
              </div>

              <div className="absolute top-[160px] left-0 w-full p-[24px] flex flex-col gap-[16px]">
                <div className="flex gap-[12px] h-[48px] items-center">
                  <div className="bg-gradient-to-b from-[#b7000e] to-[#8b0010] rounded-[14px] shadow-sm shrink-0 size-[48px] flex items-center justify-center border border-gray-100">
                     <img alt="" className="size-[24px]" src={imgIcon2} />
                  </div>
                  <div className="flex flex-col">
                    <p className="font-bold text-[12px] text-[rgba(183,0,14,0.7)] tracking-[0.6px] uppercase">
                      Waktu Maghrib
                    </p>
                    <p className="font-bold text-[#8b0010] text-[24px]">
                      Menu Berbuka
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-[10px]">
                  <div className="flex gap-[8px] items-center">
                    <span className="text-[18px]">🍧</span>
                    <span className="text-[#364153] text-[14px]">Es Cendol</span>
                  </div>
                  <div className="flex gap-[8px] items-center">
                    <span className="text-[18px]">🍤</span>
                    <span className="text-[#364153] text-[14px]">Gorengan Spesial</span>
                  </div>
                  <div className="flex gap-[8px] items-center">
                    <span className="text-[18px]">🍌</span>
                    <span className="text-[#364153] text-[14px]">Kolak Pisang</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Right Column (Sidebar) */}
        <div className="flex flex-col gap-[24px] w-full xl:w-[395px] shrink-0">

          {/* Untaian Kajian */}
          <div className="h-[456px] relative rounded-[24px] shadow-lg overflow-hidden w-full">
            <div className="absolute inset-0 bg-gradient-to-b from-[#8b0010] to-[#510006]" />
            <div className="absolute inset-0 opacity-20">
               <img alt="" className="absolute inset-0 object-cover w-full h-full mix-blend-overlay" src={imgContainer} />
            </div>

            <div className="absolute inset-0 border-2 border-[rgba(244,170,61,0.2)] flex flex-col gap-[24px] p-[30px]">
              <div className="flex gap-[12px] h-[44px] items-center">
                <div className="bg-[rgba(244,170,61,0.2)] border border-[rgba(244,170,61,0.3)] rounded-[14px] shrink-0 size-[44px] flex items-center justify-center">
                   <img alt="" className="size-[20px]" src={imgIcon3} />
                </div>
                <p className="font-serif text-[24px] text-white">
                  Untaian Kajian
                </p>
              </div>

              <div className="flex flex-col gap-[12px] overflow-y-auto pr-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                {/* List Items */}
                {[1, 2, 3].map((_, idx) => (
                  <div key={idx} className="bg-[rgba(255,255,255,0.1)] border border-[rgba(244,170,61,0.2)] flex flex-col gap-[8px] p-[17px] rounded-[14px] w-full">
                    <div className="flex items-center gap-2">
                      <div className="bg-[#f4aa3d] rounded-full size-[6px]" />
                      <p className="text-[12px] text-white opacity-90">Masjid Kampus · 18:00 WIB</p>
                    </div>
                    <p className="font-bold text-[14px] text-white">Kita Ini Adalah Bangsa Yang Besar</p>
                  </div>
                ))}

                <div className="bg-[rgba(255,255,255,0.1)] border border-[rgba(244,170,61,0.2)] flex flex-col gap-[8px] p-[17px] rounded-[14px] w-full">
                  <div className="flex items-center gap-2">
                    <div className="bg-[#f4aa3d] rounded-full size-[6px]" />
                    <p className="text-[12px] text-white opacity-90">Aula UGM · 20:00 WIB</p>
                  </div>
                  <p className="font-bold text-[14px] text-white">Kasih Sayang dalam Islam</p>
                </div>
              </div>
            </div>
          </div>

          {/* Countdown Card */}
          <div className="bg-white border-2 border-[rgba(183,0,14,0.1)] flex flex-col h-[318px] overflow-hidden p-[2px] rounded-[24px] shadow-lg w-full">
            <div className="bg-gradient-to-b from-[#b7000e] to-[#b7000e] h-[156px] relative w-full overflow-hidden rounded-t-[22px]">
              <div className="absolute inset-0 opacity-20">
                <div className="absolute bg-[#f4aa3d] blur-2xl left-[20%] opacity-60 rounded-full size-[80px] top-0" />
                <div className="absolute bg-white blur-2xl right-[20%] opacity-90 rounded-full size-[80px] top-[50%]" />
              </div>

              <div className="relative z-10 flex flex-col items-center justify-center h-full">
                <p className="font-['Arial',sans-serif] text-[14px] text-[rgba(255,255,255,0.9)] tracking-[0.7px] uppercase">
                  Hari Ramadhan Ke
                </p>
                <p className="font-bold text-[#f4aa3d] text-[60px] leading-tight drop-shadow-md">
                  24
                </p>
                <p className="font-['Arial',sans-serif] text-[12px] text-[rgba(244,170,61,0.7)]">
                  dari 30 hari
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-b from-[rgba(244,170,61,0.05)] to-white flex flex-col gap-[12px] flex-1 p-[20px] rounded-b-[22px]">
              <p className="text-[12px] text-[rgba(183,0,14,0.6)] text-center tracking-[0.6px] uppercase font-bold">
                Menuju Maghrib
              </p>

              <div className="flex gap-3 justify-center">
                {[
                  { val: '07', label: 'Jam' },
                  { val: '15', label: 'Menit' },
                  { val: '06', label: 'Detik' }
                ].map((item, idx) => (
                  <div key={idx} className="border border-[rgba(244,170,61,0.2)] flex flex-col items-center justify-center h-[90px] w-[90px] rounded-[14px] bg-gradient-to-br from-[rgba(244,170,61,0.2)] to-[rgba(244,170,61,0.1)]">
                    <p className="font-bold text-[#b7000e] text-[30px]">{item.val}</p>
                    <p className="text-[12px] text-[rgba(183,0,14,0.6)]">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default DailyAgenda;
