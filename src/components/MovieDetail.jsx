const MovieDetail = ({ movie, onClose }) => {
    if (!movie) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-80 flex item-center justify-center p-4 z-50">
            <div className="bg-gray-900 rounded-2xl max-w-2xl w-full flex flex-col md:flex-row overflow-hidden relative">
                {/*tombol tutup*/}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-white text-2xl font-bold">
                    &times;
                </button>

                <img className="w-full md:w-1/2 object-cover h-96 md:h-auto"
                    src={movie.Poster !== "N/A" ? movie.Poster : "https://placehold.co/400x600?text=No+Poster"}
                    alt={movie.Title} />

                <div className="p-6  md:w-1/2 text-white flex flex-col justify-center">
                    <h2 className="text-3xl font-bold mb-2">
                        {movie.Title}
                    </h2>
                    <p className="text-blue-400 font-semibold mb-4">
                        {movie.Year} {movie.Runtime}
                    </p>

                    <div className="mb-4">
                        <span className="bg-yellow-500 text-black px-2 py-1 rounded font-bold text-sm"> ⭐ {movie.imdbRating}</span>
                        <span className="ml-3 text-sm text-gray-400">{movie.Genre}</span>
                    </div>
                    <p className="text-gray-300 text-sm leading-relaxed mb-4">{movie.Plot}</p>

                    <div className="text-sm text-gray-400">
                        <p><strong>Sutradara</strong>{movie.Director}</p>
                        <p><strong>Penulis</strong>{movie.Writer}</p>
                        <p><strong>Starring</strong>{movie.Actors}</p>
                    </div>
                </div>
            </div>
        </div>
    )
};

export default MovieDetail;