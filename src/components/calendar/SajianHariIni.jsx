import React from 'react';

const imgImageKurmaSmoothies = "https://www.figma.com/api/mcp/asset/e1d2b503-f29d-48f6-ab41-1e53be8e5519";
const imgImageNasiUdukSpesial = "https://www.figma.com/api/mcp/asset/dac6ee34-5f03-4cc5-987e-eac7f3eae209";
const imgImageEsCendol = "https://www.figma.com/api/mcp/asset/1231ae80-5ee2-42fa-be02-5b9865b41715";
const imgIcon = "https://www.figma.com/api/mcp/asset/a612ba1d-c8b3-48cf-95e4-57f3d454c3a3";

const MenuItem = ({ title, description, image, iconEmoji, borderColor, gradientFrom }) => (
  <div className={`bg-gradient-to-r ${gradientFrom} border ${borderColor} border-solid h-[106px] relative rounded-[16px] shrink-0 w-full transition-all duration-300 hover:shadow-md hover:scale-[1.01]`}>
    <div className="absolute content-stretch flex flex-col gap-[4px] h-[54.75px] items-start left-[100px] top-[20px] right-[20px]">
      <div className="h-[28px] relative shrink-0 w-full">
        <p className="absolute font-bold leading-[28px] left-0 not-italic text-[#8b0010] text-[18px] top-[-1px]">
          {title}
        </p>
      </div>
      <div className="h-[22.75px] relative shrink-0 w-full">
        <p className="absolute font-sans leading-[22.75px] left-0 not-italic text-[#4a5565] text-[14px] top-[-2px]">
          {description}
        </p>
      </div>
    </div>

    <div className="absolute bg-white left-[20px] overflow-hidden rounded-[14px] shadow-sm size-[64px] top-[20px]">
      <div className="absolute inset-0">
        <img alt={title} className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={image} />
      </div>
      <div className="absolute inset-0" style={{ backgroundImage: "linear-gradient(135deg, rgba(183, 0, 14, 0.2) 0%, rgba(0, 0, 0, 0) 100%)" }} />
      <div className="absolute inset-0 flex items-center justify-center">
        <p className="font-sans leading-[36px] not-italic relative shrink-0 text-[#0a0a0a] text-[30px] drop-shadow-sm">
          {iconEmoji}
        </p>
      </div>
    </div>
  </div>
);

const SajianHariIni = () => {
  return (
    <div className="w-full flex flex-col gap-[64px] items-center py-8">
      {/* Header Section */}
      <div className="h-[164px] relative shrink-0 w-full max-w-[1216px]">
        <div className="absolute content-stretch flex gap-[12px] h-[20px] items-center justify-center left-0 top-0 w-full">
          <div className="bg-gradient-to-b from-[rgba(0,0,0,0)] h-px shrink-0 to-[#b7000e] w-[64px]" />
          <div className="relative shrink-0 size-[20px]">
            <img alt="" className="block max-w-none size-full" src={imgIcon} />
          </div>
          <div className="bg-gradient-to-b from-[rgba(0,0,0,0)] h-px shrink-0 to-[#b7000e] w-[64px]" />
        </div>

        <div className="absolute top-[36px] w-full flex flex-col items-center">
          <h2 className="font-serif leading-[60px] not-italic text-[#8b0010] text-[40px] md:text-[60px] text-center">
            Sajian Hari Ini
          </h2>
          <div className="bg-gradient-to-b from-[#b7000e] h-[4px] rounded-full to-[#b7000e] w-[128px] mt-1" />
        </div>

        <div className="absolute left-0 top-[136px] w-full flex justify-center">
          <p className="font-sans leading-[28px] not-italic text-[#4a5565] text-[18px] text-center">
            Menu Sahur dan Berbuka untuk Hari Pertama
          </p>
        </div>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-[40px] w-full max-w-[1216px]">

        {/* Menu Sahur Column */}
        <div className="relative w-full">
          <div className="absolute bg-gradient-to-b filter from-[#b7000e] h-full left-0 opacity-0 lg:opacity-100 rounded-[24px] to-[#8b0010] top-0 w-full pointer-events-none" />
          <div className="relative bg-white border-2 border-[rgba(183,0,14,0.1)] flex flex-col items-start overflow-hidden p-[2px] rounded-[24px] shadow-lg w-full h-full">

            {/* Sahur Header */}
            <div className="bg-gradient-to-b from-[#b7000e] h-[156px] relative shrink-0 to-[#510006] w-full overflow-hidden rounded-t-[22px]">
              <div className="absolute bg-[rgba(244,170,61,0.2)] blur-3xl filter right-[-20px] rounded-full size-[160px] top-0" />
              <div className="absolute bg-[rgba(255,255,255,0.1)] blur-2xl filter left-0 rounded-full size-[128px] top-[28px]" />

              <div className="absolute left-[32px] top-[32px] right-[32px] flex justify-between items-start">
                <div className="flex flex-col gap-[8px]">
                  <div className="flex gap-[8px] items-center">
                    <div className="bg-[#f4aa3d] opacity-[0.564] rounded-full shrink-0 size-[8px]" />
                    <p className="font-sans leading-[20px] text-[14px] text-[rgba(244,170,61,0.8)] tracking-[0.7px] uppercase">
                      Imsak · 04:32 WIB
                    </p>
                  </div>
                  <h3 className="font-serif leading-[40px] text-[36px] text-white">
                    Menu Sahur
                  </h3>
                  <p className="font-sans leading-[20px] text-[14px] text-[rgba(255,255,255,0.7)]">
                    Hari Pertama · 24 Feb 2025
                  </p>
                </div>
                <div className="text-[60px] leading-[60px]">
                  🌙
                </div>
              </div>
            </div>

            {/* Sahur Items */}
            <div className="flex flex-col gap-[24px] p-[28px] w-full bg-white rounded-b-[22px] flex-1">
              <div className="flex flex-col gap-[16px] w-full">
                <MenuItem
                  title="Kurma Smoothies"
                  description="Smoothies kurma segar dengan susu almond"
                  image={imgImageKurmaSmoothies}
                  iconEmoji="🥤"
                  borderColor="border-[rgba(183,0,14,0.1)]"
                  gradientFrom="from-[rgba(183,0,14,0.05)] to-transparent"
                />
                <MenuItem
                  title="Air Zam-Zam Sejukkan"
                  description="Air zam-zam dingin untuk menyegarkan"
                  image={imgImageKurmaSmoothies} // Using same image as source
                  iconEmoji="💧"
                  borderColor="border-[rgba(183,0,14,0.1)]"
                  gradientFrom="from-[rgba(183,0,14,0.05)] to-transparent"
                />
                <MenuItem
                  title="Nasi Uduk Spesial"
                  description="Nasi uduk dengan lauk pauk lengkap"
                  image={imgImageNasiUdukSpesial}
                  iconEmoji="🍚"
                  borderColor="border-[rgba(183,0,14,0.1)]"
                  gradientFrom="from-[rgba(183,0,14,0.05)] to-transparent"
                />
              </div>

              <button className="bg-gradient-to-b from-[#b7000e] to-[#8b0010] h-[56px] w-full rounded-[16px] flex items-center justify-center text-white font-bold text-[16px] shadow-md hover:shadow-lg transition-shadow mt-auto">
                Informasi Lebih Lengkap
              </button>
            </div>
          </div>
        </div>

        {/* Menu Buka Column */}
        <div className="relative w-full">
          <div className="absolute bg-gradient-to-b filter from-[#f4aa3d] h-full left-0 opacity-0 lg:opacity-100 rounded-[24px] to-[#b7000e] top-0 w-full pointer-events-none" />
          <div className="relative bg-white border-2 border-[rgba(244,170,61,0.2)] flex flex-col items-start overflow-hidden p-[2px] rounded-[24px] shadow-lg w-full h-full">

            {/* Buka Header */}
            <div className="bg-gradient-to-b from-[#b7000e] h-[156px] relative shrink-0 to-[#510006] w-full overflow-hidden rounded-t-[22px]">
              <div className="absolute bg-[rgba(255,255,255,0.2)] blur-3xl filter right-[-20px] rounded-full size-[160px] top-0" />
              <div className="absolute bg-[rgba(183,0,14,0.3)] blur-2xl filter left-0 rounded-full size-[128px] top-[28px]" />

              <div className="absolute left-[32px] top-[32px] right-[32px] flex justify-between items-start">
                <div className="flex flex-col gap-[8px]">
                  <div className="flex gap-[8px] items-center">
                    <div className="bg-white opacity-[0.564] rounded-full shrink-0 size-[8px]" />
                    <p className="font-sans leading-[20px] text-[14px] text-[rgba(255,255,255,0.8)] tracking-[0.7px] uppercase">
                      Maghrib · 17:45 WIB
                    </p>
                  </div>
                  <h3 className="font-serif leading-[40px] text-[36px] text-white">
                    Menu Buka
                  </h3>
                  <p className="font-sans leading-[20px] text-[14px] text-[rgba(255,255,255,0.7)]">
                    Hari Pertama · 24 Feb 2025
                  </p>
                </div>
                <div className="text-[60px] leading-[60px]">
                  ☀️
                </div>
              </div>
            </div>

            {/* Buka Items */}
            <div className="flex flex-col gap-[24px] p-[28px] w-full bg-white rounded-b-[22px] flex-1">
              <div className="flex flex-col gap-[16px] w-full">
                <MenuItem
                  title="Es Cendol"
                  description="Cendol segar dengan gula merah dan santan"
                  image={imgImageEsCendol}
                  iconEmoji="🍧"
                  borderColor="border-[rgba(244,170,61,0.2)]"
                  gradientFrom="from-[rgba(244,170,61,0.1)] to-transparent"
                />
                <MenuItem
                  title="Gorengan Spesial"
                  description="Aneka gorengan dengan bumbu pilihan"
                  image={imgImageNasiUdukSpesial} // Using source logic
                  iconEmoji="🍤"
                  borderColor="border-[rgba(244,170,61,0.2)]"
                  gradientFrom="from-[rgba(244,170,61,0.1)] to-transparent"
                />
                <MenuItem
                  title="Kolak Pisang"
                  description="Kolak pisang manis dengan kuah santan"
                  image={imgImageEsCendol} // Using source logic
                  iconEmoji="🍌"
                  borderColor="border-[rgba(244,170,61,0.2)]"
                  gradientFrom="from-[rgba(244,170,61,0.1)] to-transparent"
                />
              </div>

              <button className="bg-gradient-to-b from-[#b7000e] to-[#510006] h-[56px] w-full rounded-[16px] flex items-center justify-center text-white font-bold text-[16px] shadow-md hover:shadow-lg transition-shadow mt-auto">
                Informasi Lebih Lengkap
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SajianHariIni;
