import React from 'react';
import WaveBg from '../assets/images/infinity-rdk.png';
import HeroSection from '../components/calendar/HeroSection';
import RamadhanCalendar from '../components/calendar/RamadhanCalendar';
import DailyAgenda from '../components/calendar/DailyAgenda';
import PrayerSchedule from '../components/calendar/PrayerSchedule';
import SajianHariIni from '../components/calendar/SajianHariIni';
import AgendaKajian from '../components/calendar/AgendaKajian';

  const Kalender = ({ startAnimation }) => {
    return (
      <div className="relative min-h-screen flex items-center justify-center bg-gray-50 p-4 pt-28 pb-20">
              <div 
                className="absolute inset-0 z-0"
                style={{
                    backgroundImage: `url(${WaveBg})`,
                    backgroundSize: '500px auto',
                    backgroundRepeat: 'repeat',
                    backgroundPosition: 'top center',
                    filter: 'contrast(150%) brightness(90%) grayscale(100%)',
                    mixBlendMode: 'multiply' 
                }}
              ></div>
      <div className="relative z-10 w-full max-w-6xl px-4 flex flex-col items-center gap-8">
        <HeroSection />
        <RamadhanCalendar />
        <DailyAgenda />
        <PrayerSchedule />
        <SajianHariIni />
        <AgendaKajian />
      </div>
    </div>
  );
};

export default Kalender;