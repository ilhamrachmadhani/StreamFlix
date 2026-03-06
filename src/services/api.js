// Mengambil API key dari file .env
const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
const BASE_URL = 'https://www.omdbapi.com/';

export const searchMovies = async (query, page = 1) => {
    const response = await fetch(`${BASE_URL}?s=${query}&apikey=${API_KEY}&page=${page}`);
    const data = await response.json();
    return data;
};

export const getMovieDetails = async (id) => {
    const response = await fetch(`${BASE_URL}?i=${id}&apikey=${API_KEY}`);
    const data = await response.json();
    return data;
};