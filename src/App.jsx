// src/App.jsx
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';

function App() {
  return (
    <div className="min-h-screen bg-[#F5F5F5] font-montserrat flex flex-col relative">
      
      {/* Background Pattern (Opsional: Kalau mau efek gelombang kayak di gambar) */}
      <div className="absolute inset-0 z-0 opacity-5 pointer-events-none" 
           style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/cubes.png")' }}>
      </div>

      <Header />

      <main className="flex-grow z-10">
        
        {/* HERO SECTION / KOTAK HITAM KOSONG */}
        {/* Sesuai gambar image_678a4a.png, ada kotak besar di bawah navbar */}
        <div className="pt-32 pb-10 px-4 max-w-7xl mx-auto">
          
          {/* Ini Kotak Hitam Besar di Gambar Referensi */}
          <div className="bg-gray-900 rounded-3xl w-full h-[400px] md:h-[500px] shadow-2xl flex items-center justify-center relative overflow-hidden group">
             
             {/* Placeholder Gambar/Video */}
             <div className="text-center">
               <h2 className="text-white font-playfair text-3xl mb-2">Video Teaser / Highlight</h2>
               <p className="text-gray-400">Letakkan konten video atau slider gambar di sini</p>
             </div>

             {/* Efek Hover Keren */}
             <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-all duration-500"></div>
          </div>

        </div>

        
        
        <div className="h-20"></div> 
      </main>

      {/* Footer Merah (Sesuai gambar referensi baru, footernya merah kan?) */}
      {/* Kalau mau footer merah, kita harus edit component Footer sedikit, atau biarkan hitam dulu */}
      <Footer />

    </div>
  )
}

export default App