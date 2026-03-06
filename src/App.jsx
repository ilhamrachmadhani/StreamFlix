import { useState, useEffect, useRef, useCallback } from 'react';
import { searchMovies, getMovieDetails } from './services/api';
import MovieCard from './components/MovieCard';
import MovieDetail from './components/MovieDetail';

function App() {
  // --- 1. STATE MANAGEMENT ---
  const [movies, setMovies] = useState([]);           // Menyimpan list film
  const [searchTerm, setSearchTerm] = useState('Batman'); // Kata kunci pencarian default
  const [loading, setLoading] = useState(false);      // Status loading pencarian
  const [error, setError] = useState(null);           // Pesan error jika ada masalah

  // --- PAGINATION STATE ---
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);

  // State untuk detail movie
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);

  // --- 2. API CALL: Pencarian Film ---
  const fetchMovies = async (query, pageNum = 1) => {
    try {
      if (pageNum === 1) setLoading(true);
      else setLoadingMore(true);

      setError(null);

      const data = await searchMovies(query, pageNum);

      if (data.Response === "True") {
        setMovies(prev => pageNum === 1 ? data.Search : [...prev, ...data.Search]);
        const totalResults = parseInt(data.totalResults, 10);
        setHasMore(pageNum * 10 < totalResults); // 10 results per page dari OMDb
      } else {
        if (pageNum === 1) {
          setError(data.Error); // Tampilkan pesan error dari API
          setMovies([]);
        }
        setHasMore(false);
      }
    } catch (err) {
      console.error("Fetch error detail:", err);
      if (pageNum === 1) {
        setError(`Gagal mengambil data: ${err.message}. Periksa koneksi internetmu atau matikan AdBlock.`);
      }
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  // --- OBSERVER UNTUK INFINITE SCROLL ---
  const observer = useRef();
  const lastMovieElementRef = useCallback(node => {
    if (loading || loadingMore) return;
    if (observer.current) observer.current.disconnect();

    observer.current = new IntersectionObserver(entries => {
      // Jika elemen terakhir terlihat di layar dan API masih memiliki data
      if (entries[0].isIntersecting && hasMore) {
        setPage(prevPage => prevPage + 1);
      }
    });

    if (node) observer.current.observe(node);
  }, [loading, loadingMore, hasMore]);

  // useEffect untuk memanggil fetchMovies saat page berubah 
  useEffect(() => {
    fetchMovies(searchTerm, page);
  }, [page]);

  // Menangani ketika user menekan tombol cari
  const handleSearch = (e) => {
    e.preventDefault(); // Mencegah halaman me-refresh saat form disubmit
    if (searchTerm.trim() !== "") {
      setPage(1); // Reset ke halaman pertama
      if (page === 1) {
        // Panggil manual jika state page tidak berubah
        fetchMovies(searchTerm, 1);
      }
    }
  };

  // --- 3. API CALL: Detail Film ---
  const handleMovieClick = async (id) => {
    try {
      setDetailLoading(true);
      const data = await getMovieDetails(id);
      setSelectedMovie(data);
    } catch (err) {
      console.error("Gagal memuat detail", err);
    } finally {
      setDetailLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans">

      {/* Header & Search Bar */}
      <header className="bg-black p-6 shadow-md sticky top-0 z-10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <h1 className="text-3xl font-extrabold text-red-500 tracking-wider">
            Stream<span className="text-white">Flix</span>
          </h1>

          <form onSubmit={handleSearch} className="flex w-full md:w-auto">
            <input
              type="text"
              placeholder="Cari judul film..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full md:w-80 px-4 py-2 rounded-l-lg text-white focus:outline-none focus:ring-2 focus:ring-white bg-gray-900"
            />
            <button
              type="submit"
              className="bg-red-600 hover:bg-red-700 px-6 py-2 rounded-r-lg font-semibold transition duration-200"
            >
              Cari
            </button>
          </form>
        </div>
      </header>

      {/* Konten Utama */}
      <main className="max-w-6xl mx-auto p-6">

        {/* --- CONDITIONAL RENDERING --- */}
        {loading ? (
          <div className="flex justify-center mt-20">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-500"></div>
          </div>
        ) : error ? (
          <div className="text-center mt-20 text-red-400 text-xl font-semibold">
            {error}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6 mt-6">
              {movies.map((movie, index) => {
                const isLastElement = movies.length === index + 1;
                const card = (
                  <MovieCard
                    movie={movie}
                    onClick={handleMovieClick}
                  />
                );

                return isLastElement ? (
                  <div ref={lastMovieElementRef} key={`${movie.imdbID}-${index}`}>
                    {card}
                  </div>
                ) : (
                  <div key={`${movie.imdbID}-${index}`}>
                    {card}
                  </div>
                );
              })}
            </div>

            {/* Animasi Loading saat load more ke bawah */}
            {loadingMore && (
              <div className="flex justify-center mt-8 mb-6">
                <div className="animate-spin rounded-full h-10 w-10 border-t-4 border-red-600"></div>
              </div>
            )}
          </>
        )}
      </main>

      {/* Modal Detail Film */}
      {detailLoading ? (
        <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 text-white">Memuat detail...</div>
      ) : (
        selectedMovie && (
          <MovieDetail
            movie={selectedMovie}
            onClose={() => setSelectedMovie(null)}
          />
        )
      )}

    </div>
  );
}

export default App;