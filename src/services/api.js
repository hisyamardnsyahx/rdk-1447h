import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: BASE_URL,
});

// UPDATE: Terima parameter page (default halaman 1)
export const getArticles = async (page = 1) => {
  try {
    // Request ke backend dengan query page & limit
    const response = await api.get(`/articles?page=${page}&limit=6`);
    
    // PENTING: Backend sekarang mengembalikan { data: [], pagination: {} }
    // Jadi kita return response.data (yang isinya objek tsb)
    return response.data;
  } catch (error) {
    console.error("Gagal mengambil artikel:", error);
    throw error;
  }
};

export const getArticleBySlug = async (slug) => {
  try {
    const response = await api.get(`/articles/${slug}`);
    return response.data;
  } catch (error) {
    console.error("Gagal mengambil detail artikel:", error);
    throw error;
  }
};

export const seedDatabase = async () => {
    try {
        const response = await api.get('/articles/seed');
        return response.data;
    } catch (error) {
        console.error("Gagal seeding:", error);
    }
}