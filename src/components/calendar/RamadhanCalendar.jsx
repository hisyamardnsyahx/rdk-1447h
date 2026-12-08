import React from 'react';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

const RamadhanCalendar = () => {
  // Simulate the days data based on the Figma design
  // 1-23: Past
  // 24: Selected
  // 25-30: Upcoming
  // Note: This is a static representation for the design implementation.
  // In a real app, this would be dynamic based on the current date.
  const days = [
    ...Array.from({ length: 23 }, (_, i) => ({ day: i + 1, status: 'past' })),
    { day: 24, status: 'selected' },
    ...Array.from({ length: 6 }, (_, i) => ({ day: i + 25, status: 'upcoming' })),
    // Add empty placeholders if needed to complete the grid row (30 days starts on Sunday?)
    // The Figma grid starts with "1" in the second cell (Monday) if strictly following a real calendar,
    // but the Figma code shows "1" at `left-[120px]`.
    // The grid headers are 7 cols. The first day "1" is at `left-[120px]` which is the 2nd column (index 1).
    // So day 1 is Monday. Sunday (index 0) is empty.
  ];

  // Adjusting the array to add padding for the start day
  // Figma: "1" is at left 120px. Grid cols are ~120px wide (based on 892px width / 7 ~ 127px? No, 120px gaps?)
  // Let's look at Figma positioning:
  // Col 1 (Min): left 0
  // Col 2 (Sen): left ~120 (approx)
  // Day 1 at left 120px -> Monday.
  const calendarDays = [
    { day: null, status: 'empty' }, // Sunday
    ...days
  ];

  return (
    <div className="w-full flex flex-col items-center gap-8">
      {/* Calendar Header Content Integrated */}
      <div className="w-full flex flex-col items-center justify-center py-10 gap-4 text-center">
        {/* Decorative Separator */}
        <div className="flex items-center gap-3 opacity-60">
          <div className="h-[1px] w-16 bg-gradient-to-r from-transparent to-[#b7000e]"></div>
          <div className="text-[#b7000e]">
            <Sparkles className="w-6 h-6" />
          </div>
          <div className="h-[1px] w-16 bg-gradient-to-l from-transparent to-[#b7000e]"></div>
        </div>

        {/* Heading */}
        <h2 className="font-playfair text-[#8b0010] text-4xl md:text-[52px] leading-tight tracking-wider">
          Pilih Hari Ramadhan
        </h2>

        {/* Subtitle */}
        <p className="font-montserrat text-[#4a5565] text-base md:text-lg font-medium">
          Klik tanggal untuk melihat agenda hari tersebut
        </p>
      </div>

      <div className="relative w-full max-w-[892px] mx-auto bg-white rounded-[24px] shadow-2xl overflow-hidden border-2 border-[#b7000e]/10">

      {/* Decorative Background Circles */}
      <div
        className="absolute top-0 right-0 w-[160px] h-[160px] rounded-bl-[100px] pointer-events-none"
        style={{ backgroundImage: "linear-gradient(135deg, rgba(244, 170, 61, 0.1) 0%, rgba(0, 0, 0, 0) 100%)" }}
      />
      <div
        className="absolute bottom-0 left-0 w-[160px] h-[160px] rounded-tr-[100px] pointer-events-none"
        style={{ backgroundImage: "linear-gradient(45deg, rgba(183, 0, 14, 0.1) 0%, rgba(0, 0, 0, 0) 100%)" }}
      />

      {/* Header Section */}
      <div className="relative bg-gradient-to-b from-rdk-maroon to-[#b7000e] p-8 pb-0 h-[214px]">
        {/* Navigation & Title */}
        <div className="flex items-center justify-between mb-6">
          <button className="w-12 h-12 flex items-center justify-center rounded-[14px] bg-white/10 border border-white/20 hover:bg-white/20 transition-colors">
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>

          <div className="flex flex-col items-center gap-2">
            <div className="flex items-center gap-4">
              <div className="w-2 h-2 rounded-full bg-rdk-gold opacity-50" />
              <h2 className="font-playfair text-4xl text-white tracking-widest">Ramadhan 1447H</h2>
              <div className="w-2 h-2 rounded-full bg-rdk-gold opacity-50" />
            </div>
            <p className="font-montserrat font-bold text-white/70 text-sm tracking-wide">
              Februari - Maret 2025
            </p>
          </div>

          <button className="w-12 h-12 flex items-center justify-center rounded-[14px] bg-white/10 border border-white/20 hover:bg-white/20 transition-colors">
            <ChevronRight className="w-6 h-6 text-white" />
          </button>
        </div>

        {/* Selected Date Info */}
        <div className="bg-white/10 border border-rdk-gold/30 rounded-[16px] p-4 flex items-center justify-center gap-3 backdrop-blur-sm">
          <Sparkles className="w-5 h-5 text-rdk-gold" />
          <span className="font-playfair text-white text-lg">Hari Terpilih:</span>
          <span className="font-playfair text-rdk-gold text-lg">24 Ramadhan 1447H</span>
          <Sparkles className="w-5 h-5 text-rdk-gold" />
        </div>
      </div>

      {/* Calendar Grid Section */}
      <div className="p-8 pt-6">
        {/* Day Names Header */}
        <div className="grid grid-cols-7 gap-3 mb-4 text-center">
          {['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'].map((day) => (
            <div key={day} className="py-2 bg-gradient-to-b from-rdk-gold/10 to-transparent rounded-[14px]">
              <span className="font-bold text-[#8b0010] text-sm">{day}</span>
            </div>
          ))}
        </div>

        {/* Days Grid */}
        <div className="grid grid-cols-7 gap-3 mb-8">
          {calendarDays.map((item, index) => {
            if (item.status === 'empty') {
              return <div key={`empty-${index}`} />;
            }

            let cellClass = "aspect-square rounded-[16px] flex items-center justify-center  font-montserrat font-bold text-xl transition-all duration-300 relative overflow-hidden group cursor-pointer";

            if (item.status === 'past') {
              cellClass += " bg-gray-100 text-gray-400 hover:bg-gray-200";
            } else if (item.status === 'upcoming') {
              cellClass += " bg-white border-2 border-rdk-maroon/10 text-rdk-maroon hover:border-rdk-maroon/30";
            } else if (item.status === 'selected') {
              // PERUBAHAN 1: Mengganti class warna kustom dengan hex code spesifik
              cellClass += " bg-gradient-to-b from-[#F4AA3D] to-[#B7000E] text-white shadow-xl scale-105 z-10";
            } else if (item.status === 'today') {
              cellClass += " bg-gradient-to-b from-rdk-maroon to-[#8b0010] text-white";
            }

            return (
              <div key={item.day} className={cellClass}>
                {/* Highlight Effect for Selected */}
                {item.status === 'selected' && (
                   // PERUBAHAN 2: Menyesuaikan warna efek glow agar serasi dengan warna awal gradien baru
                  <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-[#F4AA3D]/50 to-transparent opacity-50 blur-xl" />
                )}

                <span className="relative z-10">{item.day}</span>

                {/* Optional: Add marker for specific days if needed */}
              </div>
            );
          })}
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-600 font-montserrat">
          <div className="flex items-center gap-2">
            {/* PERUBAHAN 3: Menyesuaikan warna pada legend agar sesuai dengan kalender */}
            <div className="w-6 h-6 rounded-[10px] bg-gradient-to-b from-[#F4AA3D] to-[#B7000E]" />
            <span>Hari Terpilih</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-[10px] bg-gradient-to-b from-rdk-maroon to-[#8b0010]" />
            <span>Hari Ini</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-[10px] bg-gray-100 border border-gray-300" />
            <span>Sudah Lewat</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-[10px] bg-white border-2 border-rdk-maroon/20" />
            <span>Akan Datang</span>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
};

export default RamadhanCalendar;