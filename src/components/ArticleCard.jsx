import React from 'react';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';

// 1. IMPORT GAMBAR LOKAL MAS DISINI
// Pastikan path-nya sesuai struktur folder Mas.
// Kalau file ini ada di 'src/components', maka naik satu folder (../) ke assets
import DefaultThumbnail from '../assets/images/aset-artikel.png'; 

const ArticleCard = ({ article }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 flex flex-col h-full border border-gray-100">
      
      {/* 1. Thumbnail Image */}
      <div className="relative h-48 overflow-hidden group">
        <img 
          // LOGIKA PENTING:
          // Jika di database ada link gambar, pakai itu.
          // Jika kosong/null, pakai DefaultThumbnail (aset-artikel.png)
          src={article.thumbnail ? article.thumbnail : DefaultThumbnail} 
          
          alt={article.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          
          // Jaga-jaga kalau link dari internet error/rusak, fallback ke default juga
          onError={(e) => { e.target.src = DefaultThumbnail; }}
        />
        
        {/* Kategori Badge */}
        <div className="absolute top-4 right-4 bg-rdk-gold text-[#800000] text-xs font-bold px-3 py-1 rounded-full shadow-md uppercase tracking-wider">
          {article.category}
        </div>
      </div>

      {/* 2. Content */}
      <div className="p-6 flex flex-col flex-grow">
        {/* Tanggal & Author */}
        <div className="flex items-center text-xs text-gray-500 mb-3 space-x-2">
          <span>📅 {format(new Date(article.createdAt), 'dd MMMM yyyy', { locale: id })}</span>
          <span>•</span>
          <span>✍️ {article.author?.displayName || 'Admin RDK'}</span>
        </div>

        {/* Judul */}
        <h3 className="text-xl font-playfair font-bold text-gray-800 mb-3 line-clamp-2 leading-tight group-hover:text-[#800000] transition-colors">
          {article.title}
        </h3>

        {/* Cuplikan Isi */}
        <p className="text-gray-600 text-sm font-montserrat line-clamp-3 mb-4 flex-grow">
          {article.content.substring(0, 100)}...
        </p>

        {/* Tombol Baca */}
        <button 
            className="w-full mt-auto border-2 border-[#800000] text-[#800000] hover:bg-[#800000] hover:text-white font-bold py-2 px-4 rounded-xl transition-colors duration-300 text-sm"
            onClick={() => window.location.href = `/Artikel/${article.slug}`} 
        >
          Baca Selengkapnya →
        </button>
      </div>
    </div>
  );
};

export default ArticleCard;