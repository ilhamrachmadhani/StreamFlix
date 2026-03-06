const MovieCard = ({ movie, onClick }) => {

    const posterUrl = movie.Poster !== "N/A" ? movie.Poster : "https://placehold.co/400x600?text=No+Poster";

    return (
        <div onClick={() => onClick(movie.imdbID)}
            className="bg-gray-900 rounded-xl overflow-hidden shadow-lg cursor-pointer transform transition duration-300 hover:scale-105 hover:shadow-2xl"
        >
            <img
                src={posterUrl}
                alt={movie.Title}
                className="w-full h-80 object-cover" />
            <div className="p-4">
                <h3 className="text-white font-bold text-lg truncate">{movie.Title}</h3>
                <p className="text-gray-500 mt-1">{movie.Year}</p>
            </div>
        </div>
    )
}

export default MovieCard;