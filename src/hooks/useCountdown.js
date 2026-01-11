import { useState, useEffect } from 'react';

const useCountdown = () => {
  const [timeLeft, setTimeLeft] = useState({
    hours: '00',
    minutes: '00',
    seconds: '00',
  });

  useEffect(() => {
    // Target: Jam 18:00 (Maghrib Dummy) hari ini
    const target = new Date();
    target.setHours(18, 0, 0, 0);

    const interval = setInterval(() => {
      const now = new Date();
      const difference = target - now;

      if (difference <= 0) {
        // Kalau sudah lewat, reset ke besok (logic sederhana)
        target.setDate(target.getDate() + 1);
      } else {
        const h = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const m = Math.floor((difference / 1000 / 60) % 60);
        const s = Math.floor((difference / 1000) % 60);

        setTimeLeft({
          hours: h < 10 ? `0${h}` : h,
          minutes: m < 10 ? `0${m}` : m,
          seconds: s < 10 ? `0${s}` : s,
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return timeLeft;
};

export default useCountdown;