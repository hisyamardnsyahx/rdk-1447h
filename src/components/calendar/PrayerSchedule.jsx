import React from 'react';

const imgIcon = "https://www.figma.com/api/mcp/asset/8ed3543e-10a0-44e1-a908-df4f66758362";
const imgIcon1 = "https://www.figma.com/api/mcp/asset/ef5f1bd8-6bb4-446a-845c-0549372075b2";
const imgIcon2 = "https://www.figma.com/api/mcp/asset/d58006a4-23a3-4452-bb11-59df5a2c9f38";
const imgIcon3 = "https://www.figma.com/api/mcp/asset/c1a5a0e3-49c1-4f58-8f7f-6befc5f7eb6d";
const imgIcon4 = "https://www.figma.com/api/mcp/asset/c9cd612a-bf8d-438b-bb6d-01c98307a484";
const imgIcon5 = "https://www.figma.com/api/mcp/asset/e0b6c737-ac1e-42ac-838e-726c5222e1ac";

const PrayerCard = ({ title, icon, time, gradientFrom, gradientTo, iconBg, emoji }) => {
  return (
    <div className="relative w-full h-[268px] shrink-0">
      <div className={`absolute inset-0 bg-gradient-to-b from-[${gradientFrom}] to-[${gradientTo}] rounded-[24px] blur-xl opacity-0 hover:opacity-20 transition-opacity duration-300`} />
      <div className="absolute inset-0 bg-white border-2 border-[rgba(183,0,14,0.1)] rounded-[24px] shadow-lg overflow-hidden flex flex-col hover:border-[#b7000e] transition-colors duration-300">

        {/* Header with Icon */}
        <div className="absolute top-[28px] left-[28px]">
          <div className="w-[64px] h-[64px] rounded-[16px] bg-gradient-to-b from-[#b7000e] to-[#8b0010] flex items-center justify-center shadow-lg">
            <img alt="" className="w-[32px] h-[32px]" src={icon} />
          </div>
        </div>

        {/* Decorative Corner */}
        <div className="absolute top-0 right-0 w-[80px] h-[80px] rounded-bl-[100px]"
             style={{ backgroundImage: "linear-gradient(135deg, rgba(244, 170, 61, 0.1) 0%, rgba(0, 0, 0, 0) 100%)" }} />

        {/* Title and Emoji */}
        <div className="absolute top-[112px] left-[28px] right-[28px]">
          <h3 className="font-['Arial',sans-serif] font-bold text-[20px] text-[#1e2939] leading-[28px]">
            {title}
          </h3>
          <div className="mt-2 opacity-70">
            <span className="text-[30px] font-['Arial',sans-serif] leading-[36px]">{emoji}</span>
          </div>
        </div>

        {/* Time */}
        <div className="absolute top-[196px] left-[28px]">
          <p className="font-['Poppins',sans-serif] font-bold text-[36px] leading-[40px] bg-clip-text text-transparent bg-gradient-to-b from-[#b7000e] to-[#8b0010]">
            {time}
          </p>
        </div>
      </div>
    </div>
  );
};

const PrayerSchedule = () => {
  const prayers = [
    { title: "Subuh", time: "04:45", icon: imgIcon1, emoji: "🌅", gradientFrom: "#b7000e", gradientTo: "#f4aa3d" },
    { title: "Dzuhur", time: "12:05", icon: imgIcon2, emoji: "☀️", gradientFrom: "#b7000e", gradientTo: "#f4aa3d" },
    { title: "Ashar", time: "15:20", icon: imgIcon3, emoji: "🌤️", gradientFrom: "#b7000e", gradientTo: "#f4aa3d" },
    { title: "Maghrib", time: "17:45", icon: imgIcon4, emoji: "🌇", gradientFrom: "#b7000e", gradientTo: "#f4aa3d" },
    { title: "Isya", time: "19:00", icon: imgIcon5, emoji: "🌙", gradientFrom: "#b7000e", gradientTo: "#f4aa3d" },
  ];

  return (
    <div className="relative w-full flex flex-col items-center gap-[64px] py-8">
      {/* Header Section */}
      <div className="w-full max-w-[1216px] relative h-[164px]">
        {/* Divider with Icon */}
        <div className="w-full flex items-center justify-center gap-[12px] h-[20px]">
          <div className="w-[64px] h-px bg-gradient-to-b from-transparent to-[#b7000e]" />
          <div className="w-[20px] h-[20px] relative">
            <img alt="" className="w-full h-full object-contain" src={imgIcon} />
          </div>
          <div className="w-[64px] h-px bg-gradient-to-b from-transparent to-[#b7000e]" />
        </div>

        {/* Title */}
        <div className="absolute top-[36px] left-1/2 -translate-x-1/2 flex flex-col items-center">
          <h2 className="font-serif text-[60px] text-[#8b0010] leading-[60px] text-center whitespace-nowrap">
            Jadwal Waktu Sholat
          </h2>
          <div className="mt-1 w-[128px] h-[4px] bg-gradient-to-b from-[#b7000e] to-[#b7000e] rounded-full" />
        </div>

        {/* Location */}
        <div className="absolute top-[136px] w-full flex items-center justify-center gap-[8px]">
          <div className="w-[8px] h-[8px] rounded-full bg-[#f4aa3d]" />
          <p className="font-['Arial',sans-serif] text-[18px] text-[#b7000e] text-center">
            Yogyakarta · WIB
          </p>
          <div className="w-[8px] h-[8px] rounded-full bg-[#f4aa3d]" />
        </div>
      </div>

      {/* Cards Grid */}
      <div className="w-full max-w-[1216px] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-[24px]">
        {prayers.map((prayer, index) => (
          <PrayerCard key={index} {...prayer} />
        ))}
      </div>

      {/* Important Note */}
      <div className="w-full max-w-[896px] relative">
        <div className="absolute inset-0 bg-gradient-to-b from-[#f4aa3d] to-[#b7000e] rounded-[16px] blur-xl opacity-20" />
        <div className="relative bg-gradient-to-r from-[rgba(244,170,61,0.1)] to-[rgba(183,0,14,0.1)] rounded-r-[16px] rounded-br-[16px] border-l-4 border-[#f4aa3d] p-[24px] pl-[28px]">
          <div className="flex gap-[16px] items-start">
            <div className="w-[40px] h-[40px] shrink-0 rounded-[14px] bg-gradient-to-b from-[#f4aa3d] to-[#b7000e] shadow-md flex items-center justify-center">
              <span className="text-[20px]">📍</span>
            </div>
            <div className="flex flex-col gap-[4px]">
              <h4 className="font-['Arial',sans-serif] font-bold text-[16px] text-[#8b0010] leading-[24px]">
                Catatan Penting
              </h4>
              <p className="font-['Arial',sans-serif] text-[14px] text-[#364153] leading-[22.75px]">
                Waktu sholat untuk wilayah Yogyakarta dan sekitarnya. Perbedaan waktu dapat terjadi ±2 menit tergantung lokasi Anda.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrayerSchedule;
