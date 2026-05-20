import axios from "axios";

const tmdbApi = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
  params: {
    api_key: import.meta.env.VITE_API_KEY,
    language: "ko-KR",
  },
});


export const getMovieGenres = async () => {
  const response = await tmdbApi.get("/genre/movie/list");
  return response.data.genres;
};


export const getMovieList = async (genreId, sortBy = "popularity.desc") => {
  const response = await tmdbApi.get("/discover/movie", {
    params: {
      with_genres: genreId,
      sort_by: sortBy,
    },
  });

  return response.data.results;
};


export const searchMovies = async (query) => {
  if (!query.trim()) return [];

  const response = await tmdbApi.get("/search/movie", {
    params: {
      query: query,
    },
  });

  return response.data.results;
};

export const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

export default tmdbApi;