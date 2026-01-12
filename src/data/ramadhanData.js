// src/data/ramadhanData.js

export const RAMADHAN_DATA = {
  sahur: {
    mode: "sahur",
    title: "Lokasi & Waktu Sahur",
    subTitle: "Pembagian sahur dimulai menjelang subuh",
    dateBadge: "Kamis, 1 Januari 2026",
    timeBadge: "04:32",
    menuTitle: "Menu Sahur",
    menuItems: [
      { name: "Kurma Smoothies", icon: "🌙" },
      { name: "Air Zam-Zam Sejukkan", icon: "💧" },
      { name: "Nasi Uduk Spesial", icon: "🍚" },
    ],
    location: {
      title: "Sekretariat Jama'ah Shalahuddin",
      address: "Sayap Selatan Masjid Kampus UGM",
      time: "03:45 - 04:45",
      quota: "300 paket",
      mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3953.176495861464!2d110.37599057597148!3d-7.771059677085719!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a59b2d4729729%3A0xac4d8aa8d601d397!2sMasjid%20Kampus%20UGM!5e0!3m2!1sen!2sid!4v1709400000000!5m2!1sen!2sid"
    },
    tutorial: {
      timeRange: "03:30-04:30",
    }
  },
  takjil: {
    mode: "takjil",
    title: "Lokasi & Waktu Takjil",
    subTitle: "Pembagian takjil dimulai menjelang berbuka",
    dateBadge: "Kamis, 1 Januari 2026",
    timeBadge: "17:56",
    menuTitle: "Menu Berbuka",
    menuItems: [
      { name: "Es Buah Segar", icon: "🍧" },
      { name: "Kurma Pilihan", icon: "🌴" },
      { name: "Nasi Ayam Bakar", icon: "🍗" },
    ],
    location: {
      title: "Sayap Utara Masjid Kampus", 
      address: "Masjid Kampus UGM",
      time: "16:30 - 17:30",
      quota: "500 paket",
      mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3953.176495861464!2d110.37599057597148!3d-7.771059677085719!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a59b2d4729729%3A0xac4d8aa8d601d397!2sMasjid%20Kampus%20UGM!5e0!3m2!1sen!2sid!4v1709400000000!5m2!1sen!2sid"
    },
    tutorial: {
      timeRange: "16:30-17:30",
    }
  }
};

export const FAQ_ITEMS = [
  {
    question: "Apakah pembagian takjil dan sahur boleh untuk umum?",
    answer: "Ya, pembagian ini terbuka untuk umum, terutama mahasiswa dan warga sekitar kampus UGM."
  },
  {
    question: "Bagaimana jika saya datang telat? Apakah masih bisa mendapatkan paket?",
    answer: "Pembagian dilakukan sesuai jadwal. Jika kuota masih tersedia, Anda mungkin masih bisa mendapatkannya, tetapi kami sarankan datang tepat waktu."
  },
  {
    question: "Bagaimana jika hujan? Apakah pembagian tetap dilaksanakan?",
    answer: "Insya Allah tetap dilaksanakan. Panitia akan menyesuaikan lokasi antrean agar tetap kondusif."
  },
  {
    question: "Berapa kuota paket per lokasi?",
    answer: "Kuota bervariasi setiap harinya, rata-rata tersedia 300-500 paket per sesi."
  },
  {
    question: "Bolehkah titip mengambil paket untuk teman?",
    answer: "Tidak diperkenankan. Satu orang hanya boleh mengambil satu paket untuk dirinya sendiri."
  },
  {
    question: "Apakah harus membawa KTM atau identitas lain?",
    answer: "Disarankan membawa KTM (Kartu Tanda Mahasiswa) sebagai antisipasi jika panitia melakukan pengecekan acak."
  },
];