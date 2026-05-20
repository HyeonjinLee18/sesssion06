import { useEffect, useState } from "react";
import "./App.css";
import {
  getMovieGenres,
  getMovieList,
  searchMovies,
  IMAGE_BASE_URL,
} from "./api/tmdb.js";

function App() {
  const [movies, setMovies] = useState([]);
  const [genres, setGenres] = useState([]);

  const [searchText, setSearchText] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [sortType, setSortType] = useState("default");
  const [wishList, setWishList] = useState([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleAddWish = (movie) => {
    const alreadyAdded = wishList.some((item) => item.id === movie.id);

    if (alreadyAdded) {
      alert("이미 Wish List에 추가된 영화입니다.");
      return;
    }

    setWishList([...wishList, movie]);
  };

  const handleRemoveWish = (movieId) => {
    const newWishList = wishList.filter((movie) => movie.id !== movieId);
    setWishList(newWishList);
  };

  const getSortByValue = () => {
    if (sortType === "rating") {
      return "vote_average.desc";
    }

    if (sortType === "latest") {
      return "primary_release_date.desc";
    }

    return "popularity.desc";
  };

  useEffect(() => {
    const fetchGenres = async () => {
      try {
        const data = await getMovieGenres();
        setGenres(data);
      } catch (error) {
        console.error("장르 리스트를 불러오지 못했습니다.", error);
      }
    };

    fetchGenres();
  }, []);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setLoading(true);
        setError("");

        let data = [];

        if (searchText.trim()) {
          data = await searchMovies(searchText);

          if (selectedGenre !== "All") {
            data = data.filter((movie) =>
              movie.genre_ids.includes(Number(selectedGenre))
            );
          }

          if (sortType === "rating") {
            data = [...data].sort((a, b) => b.vote_average - a.vote_average);
          }

          if (sortType === "latest") {
            data = [...data].sort(
              (a, b) => new Date(b.release_date) - new Date(a.release_date)
            );
          }
        } else {
          const genreId = selectedGenre === "All" ? "" : selectedGenre;
          const sortBy = getSortByValue();

          data = await getMovieList(genreId, sortBy);
        }

        setMovies(data);
      } catch (error) {
        console.error("영화 데이터를 불러오지 못했습니다.", error);
        setError("영화 데이터를 불러오지 못했습니다.");
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, [searchText, selectedGenre, sortType]);

  return (
    <div className="page">
      <div className="app-container">
        <header className="header">
          <h1>KWU LIKELION THEATER</h1>

          <div className="search-area">
            <input
              type="text"
              placeholder="검색어를 입력하세요"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
            <span>⌕</span>
          </div>

          <button className="menu-button">-</button>
        </header>

        <div className="filter-area">
          <select
            value={selectedGenre}
            onChange={(e) => setSelectedGenre(e.target.value)}
          >
            <option value="All">장르</option>
            {genres.map((genre) => (
              <option key={genre.id} value={genre.id}>
                {genre.name}
              </option>
            ))}
          </select>

          <select
            value={sortType}
            onChange={(e) => setSortType(e.target.value)}
          >
            <option value="default">정렬</option>
            <option value="rating">평점순</option>
            <option value="latest">최신순</option>
          </select>
        </div>

        <main className="main">
          {loading && <p>영화 데이터를 불러오는 중입니다...</p>}
          {error && <p>{error}</p>}

          <section className="movie-grid">
            {movies.map((movie) => (
              <div className="movie-card" key={movie.id}>
                <div className="movie-info">
                  <div className="movie-title-row">
                    <h2>{movie.title}</h2>
                    <span>⭐ {movie.vote_average?.toFixed(1)}</span>
                  </div>

                  <p className="description">
                    {movie.overview || "등록된 영화 설명이 없습니다."}
                  </p>

                  <div className="movie-bottom">
                    <p>개봉: {movie.release_date || "정보 없음"}</p>
                    <button onClick={() => handleAddWish(movie)}>Wish</button>
                  </div>
                </div>

                <div className="poster">
                  {movie.poster_path ? (
                    <img
                      src={`${IMAGE_BASE_URL}${movie.poster_path}`}
                      alt={movie.title}
                    />
                  ) : (
                    <div className="poster-circle">KWU</div>
                  )}
                </div>
              </div>
            ))}
          </section>

          <section>
            <h2>Wish List</h2>

            {wishList.length === 0 ? (
              <p>아직 추가된 영화가 없습니다.</p>
            ) : (
              wishList.map((movie) => (
                <div key={movie.id}>
                  <span>{movie.title}</span>
                  <button onClick={() => handleRemoveWish(movie.id)}>
                    삭제
                  </button>
                </div>
              ))
            )}
          </section>
        </main>

        <footer className="footer">
          <span>LIKELION X KWU</span>
          <span>14TH FRONTEND</span>
        </footer>
      </div>
    </div>
  );
}

export default App;