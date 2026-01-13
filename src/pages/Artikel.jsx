import React, { useState, useEffect } from 'react';
import WaveBg from '../assets/images/infinity-rdk.png'; 
import ArticleCard from '../components/ArticleCard'; 
import { getArticles, seedDatabase } from '../services/api'; 

const Artikel = ({ startAnimation }) => {
  // State Data
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // State Pagination
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // Fungsi Fetch Data (Bisa dipanggil saat ganti halaman)
  const fetchArticles = async (pageNumber) => {
    setLoading(true);
    try {
      const result = await getArticles(pageNumber);
      
      // Masukkan data artikel ke state
      setArticles(result.data);
      
      // Masukkan info total halaman ke state
      setTotalPages(result.pagination.totalPages);
      
      setLoading(false);
      
      // Scroll sedikit ke atas grid biar enak dilihat pas ganti halaman
      if(pageNumber > 1) {
          window.scrollTo({ top: 500, behavior: 'smooth' });
      }

    } catch {
      setError("Gagal memuat artikel. Pastikan server nyala!");
      setLoading(false);
    }
  };

  // 1. Fetch Data Awal (Halaman 1)
  useEffect(() => {
    const t = setTimeout(() => fetchArticles(1), 0);
    return () => clearTimeout(t);
  }, []);

  // Handler Tombol Next/Prev
  const handlePageChange = (newPage) => {
      if (newPage >= 1 && newPage <= totalPages) {
          setPage(newPage);
          fetchArticles(newPage);
      }
  };

  // 2. Fungsi Reset Data
  const handleSeed = async () => {
      const confirmReset = window.confirm("Reset database akan membuat 60 DATA DUMMY baru. Lanjutkan?");
      if (confirmReset) {
          setLoading(true); 
          await seedDatabase();
          window.location.reload(); 
      }
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-32 pb-20 font-montserrat relative">
      
      {/* =========================================
          BAGIAN 1: HERO SECTION
      ========================================== */}
      <div className="max-w-7xl mx-auto px-6 mb-10">
        <div className="relative bg-[#1a1a1a] rounded-[3rem] shadow-2xl overflow-hidden text-center">
            
            {/* Padding Bottom Besar untuk ruang kartu */}
            <div className="relative z-10 py-20 pb-56 px-4"> 
                {/* Background Pattern */}
                <div 
                    className="absolute inset-0 z-0 opacity-20 mix-blend-overlay" 
                    style={{ 
                        backgroundImage: `url(${WaveBg})`, 
                        backgroundSize: 'cover', 
                        backgroundPosition: 'center',
                    }}
                ></div>

                {/* Konten Text */}
                <div className="relative z-10 space-y-6 max-w-4xl mx-auto">
                    <h1 className={`font-playfair text-4xl md:text-6xl font-bold text-[#F5F5DC] leading-tight transform transition-all duration-[1500ms] ease-out ${!startAnimation ? 'opacity-0 translate-y-10' : 'opacity-100 translate-y-0'}`}>
                      Kabar & Artikel <br /> 
                      <span className="text-[#D4AF37] drop-shadow-md">Inspirasi RDK</span>
                    </h1>
                    
                    <p className={`text-gray-300 text-base md:text-xl leading-relaxed max-w-2xl mx-auto transform transition-all duration-[1500ms] delay-300 ${!startAnimation ? 'opacity-0' : 'opacity-100'}`}>
                      Menyelami hikmah Ramadhan melalui tulisan inspiratif, berita kegiatan, dan khazanah keislaman terkini.
                    </p>
                </div>
            </div>

            {/* Hiasan Blur */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-red-900/30 rounded-full blur-[80px] pointer-events-none"></div>
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-yellow-600/20 rounded-full blur-[80px] pointer-events-none"></div>
        </div>
      </div>

      {/* =========================================
          BAGIAN 2: GRID ARTIKEL
      ========================================== */}
      {/* Margin Negative (-mt-24) menarik kartu ke atas Hero */}
      <div className="max-w-7xl mx-auto px-6 -mt-0 relative z-20">
        
        {loading && (
            <div className="text-center py-20 bg-white/95 backdrop-blur rounded-3xl shadow-xl border border-gray-100">
                <div className="animate-spin text-4xl mb-4 text-rdk-gold">⏳</div>
                <p className="text-gray-600 font-medium">Sedang mengambil data...</p>
            </div>
        )}

        {error && (
            <div className="text-center py-10 bg-white rounded-3xl shadow-lg border-l-4 border-red-500">
                <p className="text-red-600 font-bold mb-4">{error}</p>
                <button onClick={handleSeed} className="bg-gray-900 text-white px-6 py-2 rounded-full text-sm hover:bg-gray-700 transition shadow-lg">
                   🛠️ Coba Generate Data Lagi
                </button>
            </div>
        )}

        {!loading && !error && (
            <>
                {articles.length === 0 ? (
                    <div className="text-center py-20 bg-white rounded-3xl shadow-lg">
                        <p className="text-gray-500 mb-4">Belum ada artikel yang diposting.</p>
                        <button 
                            onClick={handleSeed} 
                            className="bg-blue-600 text-white px-6 py-2 rounded-full text-sm hover:bg-blue-700 transition shadow"
                        >
                            Buat Data Dummy (60 Item)
                        </button>
                    </div>
                ) : (
                    <>
                        {/* GRID CARD */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                            {articles.map((article) => (
                                <ArticleCard key={article._id} article={article} />
                            ))}
                        </div>

                        {/* TOMBOL PAGINATION */}
                        <div className="flex justify-center items-center gap-4 pb-12">
                            <button 
                                onClick={() => handlePageChange(page - 1)}
                                disabled={page === 1}
                                className="px-5 py-2.5 bg-white rounded-full shadow-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed text-sm font-bold text-gray-700 transition-all border border-gray-100"
                            >
                                ← Sebelumnya
                            </button>

                            <span className="text-gray-600 font-medium bg-white px-4 py-2 rounded-full shadow-sm border border-gray-100 text-sm">
                                Halaman <span className="text-rdk-gold font-bold">{page}</span> dari {totalPages}
                            </span>

                            <button 
                                onClick={() => handlePageChange(page + 1)}
                                disabled={page === totalPages}
                                className="px-5 py-2.5 bg-white rounded-full shadow-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed text-sm font-bold text-gray-700 transition-all border border-gray-100"
                            >
                                Selanjutnya →
                            </button>
                        </div>
                    </>
                )}
            </>
        )}
      </div>

      {/* =========================================
          DEV TOOL: TOMBOL RESET (Floating)
      ========================================== */}
      <button 
        onClick={handleSeed}
        className="fixed bottom-6 right-6 z-50 bg-red-600 hover:bg-red-700 text-white p-4 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-110 group flex items-center gap-2"
        title="Reset Database ke 60 Data Dummy"
      >
        <span className="text-xl">🔄</span>
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 ease-in-out whitespace-nowrap text-sm font-bold">
            Reset Data (60 Item)
        </span>
      </button>

    </div>
  );
};

export default Artikel;