import { RAMADHAN_DATA } from "../../data/ramadhanData";

const TutorialSection = ({ mode }) => {
  const steps = [
    {
      num: 1,
      title: "Datang Tepat Waktu",
      desc: `Hadir sesuai jadwal yang tertera. Untuk ${mode}: ${RAMADHAN_DATA[mode].tutorial.timeRange}`,
    },
    {
      num: 2,
      title: "Antre Sesuai Jalur",
      desc: "Ikuti jalur antrean yang telah disediakan, jaga jarak dan tertib.",
    },
    {
      num: 3,
      title: "Tunjukkan Identitas",
      desc: "Siapkan KTM atau identitas mahasiswa (jika diperlukan oleh panitia).",
    },
    {
      num: 4,
      title: "Ambil 1 Paket Per Orang",
      desc: "Setiap mahasiswa hanya boleh mengambil 1 paket makanan.",
    },
    {
      num: 5,
      title: "Buang Sampah pada Tempatnya",
      desc: "Jaga kebersihan lingkungan kampus dengan membuang sampah di tempat yang tersedia.",
    },
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 mb-16">
      <h2 className="font-playfair md:text-6xl text-4xl font-bold text-center text-rdk-maroon mb-16">
        Tutorial Pengambilan
      </h2>
      <div className="space-y-0">
        {steps.map((step, idx) => (
          <div key={idx} className="relative flex gap-8 pb-12 last:pb-0">
            {idx !== steps.length - 1 && (
              <div className="absolute left-[23px] top-12 w-[2px] h-[calc(100%-10px)] bg-rdk-maroon/60"></div>
            )}

            <div className="relative z-10 shrink-0 w-12 h-12 rounded-full bg-rdk-maroon text-rdk-cream flex items-center justify-center font-bold text-lg shadow-sm border-4 border-white">
              {step.num}
            </div>

            <div className="pt-1">
              <h3 className="font-playfair text-2xl font-bold text-black">
                {step.title}
              </h3>
              <p className="font-montserrat text-gray-800 mt-1 leading-relaxed">
                {step.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TutorialSection;
