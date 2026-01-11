// src/components/layout/Footer.jsx
import { MapPin, Mail, Instagram, Twitter, Youtube, Facebook, Music } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#800000] text-white pt-16 pb-10 font-montserrat border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* === BAGIAN ATAS (Upper Section) === */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 mb-12">
          
          {/* 1. DIV KIRI: Identitas & Kontak */}
          <div className="lg:w-5/12 space-y-6">
            
            <div className="flex flex-wrap gap-10 items-center opacity-90 grayscale hover:grayscale-0 transition-all duration-500">
              {/* Ganti src dengan logo partner yang sesuai */}
              <img src="/vite.svg" alt="RDK" className="h-20 w-auto" />
              <img src="/logo-ugm-footer.svg" alt="UGM" className="h-20 w-auto" />
              <img src="/logo-js-footer.svg" alt="JS" className="h-20 w-auto" />
              <img src="/logo-maskam-footer.svg" alt="Maskam" className="h-20 w-auto" />
            </div>

            {/* Nama Penyelenggara */}
            <div className="space-y-1">
              <h3 className="font-bold text-sm md:text-base leading-relaxed">
                Unit Kegiatan Mahasiswa Kerohanian Islam Jama'ah Shalahuddin
              </h3>
              <p className="font-medium text-sm md:text-base">
                Universitas Gadjah Mada
              </p>
            </div>

            {/* Alamat & Email */}
            <div className="space-y-4 text-sm text-gray-200 mt-4">
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 shrink-0 text-rdk-white" />
                <span className="leading-relaxed">
                  Sekretariat Jama'ah Shalahuddin, Sayap Selatan Masjid Kampus UGM <br />
                  Jl. Tevesia No. 1 Bulaksumur, UGM, Yogyakarta 55281
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 shrink-0 text-rdk-white" />
                <span className="font-medium">rdk@ugm.ac.id</span>
              </div>
            </div>

            {/* Tagar (Hashtags) */}
            <div className="flex flex-col gap-1 text-sm font-bold text-rdk-white/90 mt-2">
              <span>#RDKUGM</span>
              <span>#RDK1447H</span>
              <span>#Ramadhan1447H</span>
            </div>
          </div>

          {/* 2. DIV KANAN: Fitur Menu + Logo Partner */}
          <div className="lg:w-7/12 flex flex-col justify-between">
            
            {/* Grid Menu Links */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-8 mb-10">
              {/* Kolom Eksplorasi */}
              <div>
                <h4 className="font-playfair font-bold text-xl mb-6 text-rdk-white">Eksplorasi</h4>
                <ul className="space-y-3 text-sm text-gray-200">
                  <li><a href="#" className="hover:text-white transition">Beranda</a></li>
                  <li><a href="#" className="hover:text-white transition">Artikel</a></li>
                  <li><a href="#" className="hover:text-white transition">Menu</a></li>
                  <li><a href="#" className="hover:text-white transition">Kalender Ajaib</a></li>
                  <li><a href="#" className="hover:text-white transition">FAQ</a></li>
                </ul>
              </div>

              {/* Kolom Kegiatan */}
              <div>
                <h4 className="font-playfair font-bold text-xl mb-6 text-rdk-white">Kegiatan</h4>
                <ul className="space-y-3 text-sm text-gray-200">
                  <li><a href="#" className="hover:text-white transition">Samudra</a></li>
                  <li><a href="#" className="hover:text-white transition">Mimbar Subuh</a></li>
                  <li><a href="#" className="hover:text-white transition">RPL</a></li>
                  <li><a href="#" className="hover:text-white transition">Big Events</a></li>
                </ul>
              </div>

              {/* Kolom Petunjuk */}
              <div>
                <h4 className="font-playfair font-bold text-xl mb-6 text-rdk-white">Petunjuk</h4>
                <ul className="space-y-3 text-sm text-gray-200">
                  <li><a href="#" className="hover:text-white transition">Donasi</a></li>
                  <li><a href="#" className="hover:text-white transition">Kuis Artikel RDK</a></li>
                </ul>
              </div>
            </div>

            {/* Macam-macam Logo Partner (Di Bawah Menu) */}
            {/* <div className="flex flex-wrap gap-10 items-center opacity-90 grayscale hover:grayscale-0 transition-all duration-500">
              
              <img src="/vite.svg" alt="RDK" className="h-20 w-auto" />
              <img src="/logo-ugm-footer.svg" alt="UGM" className="h-20 w-auto" />
              <img src="/logo-js-footer.svg" alt="JS" className="h-20 w-auto" />
              <img src="/logo-maskam-footer.svg" alt="Maskam" className="h-20 w-auto" />
            </div> */}

          </div>
        </div>

        {/* PEMISAH GARIS */}
        <hr className="border-t-4 border-white/40 my-8" />

        {/* === BAGIAN BAWAH (Lower Section) === */}
        <div className="flex flex-col-reverse md:flex-row justify-between items-center gap-8">
          
          {/* DIV KIRI: Copyright */}
          <div className="text-xs text-gray-400 font-medium text-center md:text-left">
            © RDK UGM 1447 H. All Rights Reserved
          </div>

          {/* DIV KANAN: Logo Medsos (2 Group) */}
          <div className="flex flex-col sm:flex-row gap-8 sm:gap-16 w-full md:w-auto">
            
            {/* Group 1: Medsos RDK */}
            <div>
              <h5 className="font-bold text-xs uppercase tracking-wider mb-3 text-white">Ramadhan di Kampus</h5>
              <div className="flex gap-3">
                
                {/* Instagram RDK */}
                <SocialIcon 
                  Icon={Instagram} 
                  link="https://instagram.com/rdkugm" 
                />
                
                {/* Twitter / X RDK */}
                <SocialIcon 
                  Icon={Twitter} 
                  link="https://x.com/rdkugm/" 
                /> 
                
                {/* TikTok RDK */}
                <TikTokIcon 
                  link="https://www.tiktok.com/@rdkugm_" 
                />
                
                {/* Youtube RDK */}
                <SocialIcon 
                  Icon={Youtube} 
                  link="https://www.youtube.com/@rdkugm" 
                />
                
              </div>
            </div>

            {/* Group 2: Medsos Maskam */}
            <div>
              <h5 className="font-bold text-xs uppercase tracking-wider mb-3 text-white">Masjid Kampus UGM</h5>
              <div className="flex gap-3">
                
                {/* Instagram Maskam */}
                <SocialIcon 
                  Icon={Instagram} 
                  link="https://www.instagram.com/masjidkampusugm/" 
                />
                
                {/* Twitter Maskam */}
                <SocialIcon 
                  Icon={Twitter} 
                  link="https://x.com/masjidkampusugm/" 
                />
                
                {/* TikTok Maskam */}
                <TikTokIcon 
                  link="https://www.tiktok.com/@masjidkampusugm" 
                />
                
                {/* Youtube Maskam */}
                <SocialIcon 
                  Icon={Youtube} 
                  link="https://www.youtube.com/@masjidkampusugm" 
                />
                
                {/* Spotify Maskam */}
                <SpotifyIcon 
                  link="https://open.spotify.com/show/4HBxMmTZXQ3GQjBgw33yjw" 
                />
                
                {/* Facebook Maskam */}
                <SocialIcon 
                  Icon={Facebook} 
                  link="https://web.facebook.com/maskamugm/?_rdc=1&_rdr#" 
                />
                
              </div>
            </div>

          </div>

        </div>

      </div>
    </footer>
  );
};

// Komponen Kecil untuk Icon Bulat Putih
const SocialIcon = ({ Icon, link }) => (
  <a 
    href={link} 
    target="_blank" 
    rel="noopener noreferrer"
    className="w-8 h-8 bg-white text-[#800000] rounded hover:bg-rdk-gold hover:text-white flex items-center justify-center transition-all duration-300"
  >
    <Icon size={16} />
  </a>
);

// Icon TikTok Custom
const TikTokIcon = ({ link }) => (
  <a 
    href={link} 
    target="_blank" 
    rel="noopener noreferrer"
    className="w-8 h-8 bg-white text-[#800000] rounded hover:bg-rdk-gold hover:text-white flex items-center justify-center transition-all duration-300"
  >
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
    </svg>
  </a>
);

// Icon Spotify Custom
const SpotifyIcon = ({ link }) => (
  <a 
    href={link} 
    target="_blank" 
    rel="noopener noreferrer"
    className="w-8 h-8 bg-white text-[#800000] rounded hover:bg-rdk-gold hover:text-white flex items-center justify-center transition-all duration-300"
  >
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
       <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm4.59 14.42a.63.63 0 0 1-.86.21c-2.36-1.44-5.36-1.77-8.88-.97a.62.62 0 1 1-.27-1.22c3.92-.89 7.26-.51 9.9 1.1a.63.63 0 0 1 .11.88zm1.22-2.72a.78.78 0 0 1-1.07.26c-2.69-1.65-6.8-2.13-9.92-1.17a.78.78 0 1 1-.46-1.51c3.62-1.11 8.24-.55 11.34 1.35a.78.78 0 0 1 .11 1.07zm.1-2.82C14.75 8.7 8.56 8.52 5 9.61a.94.94 0 1 1-.54-1.8c4.12-1.25 10.9-1.04 14.64 1.18a.94.94 0 0 1-1.18 1.59z"/>
    </svg>
  </a>
);

export default Footer;