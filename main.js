import { useState } from "react";
import "./App.css";

const movies = [
  {
    id: 1,
    title: "The Maze Runner 1",
    genre: "Action",
    rating: 7.4,
    releaseDate: "2026-03-03",
    description: "영화 설명을 주절주절 이 영화 재미있어요. 근데 마지막에 주인공이 어쩌고저쩌고 해서 결말이 인상적입니다.",
  },
  {
    id: 2,
    title: "The Maze Runner 2",
    genre: "Action",
    rating: 7.1,
    releaseDate: "2026-04-12",
    description: "미로를 탈출한 뒤 새로운 사건이 펼쳐지는 이야기입니다.",
  },
  {
    id: 3,
    title: "The Incredibles",
    genre: "Animation",
    rating: 8.0,
    releaseDate: "2025-12-20",
    description: "슈퍼히어로 가족이 힘을 합쳐 문제를 해결하는 영화입니다.",
  },
  {
    id: 4,
    title: "Superman Returns",
    genre: "SF",
    rating: 6.8,
    releaseDate: "2024-09-10",
    description: "슈퍼맨이 다시 돌아와 세상을 구하는 이야기를 담고 있습니다.",
  },
  {
    id: 5,
    title: "The Matrix",
    genre: "SF",
    rating: 8.7,
    releaseDate: "1999-03-31",
    description: "현실과 가상 세계 사이에서 진실을 찾는 SF 영화입니다.",
  },
  {
    id: 6,
    title: "About Time",
    genre: "Romance",
    rating: 7.8,
    releaseDate: "2013-12-05",
    description: "시간 여행 능력을 가진 남자의 사랑과 인생 이야기입니다.",
  },
];

function App() {
  const [searchText, setSearchText] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [sortType, setSortType] = useState("default");
  const [wishList, setWishList] = useState([]);

  const handleAddWish = (movie) => {
    setWishList([...wishList, movie]);
  };

  const handleRemoveWish = (movieId) => {
    const newWishList = wishList.filter((movie) => movie.id !== movieId);
    setWishList(newWishList);
  };

  const filteredMovies = movies.filter((movie) => {
    const matchesSearch = movie.title
      .toLowerCase()
      .includes(searchText.toLowerCase());

    const matchesGenre =
      selectedGenre === "All" || movie.genre === selectedGenre;

    return matchesSearch && matchesGenre;
  });

  const sortedMovies = [...filteredMovies].sort((a, b) => {
    if (sortType === "rating") {
      return b.rating - a.rating;
    }

    if (sortType === "latest") {
      return new Date(b.releaseDate) - new Date(a.releaseDate);
    }

    return 0;
  });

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
            <option value="Action">Action</option>
            <option value="SF">SF</option>
            <option value="Animation">Animation</option>
            <option value="Romance">Romance</option>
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
          <section className="movie-grid">
            {sortedMovies.map((movie) => (
              <div className="movie-card" key={movie.id}>
                <div className="movie-info">
                  <div className="movie-title-row">
                    <h2>{movie.title}</h2>
                    <span>⭐ {movie.rating}</span>
                  </div>

                  <p className="description">{movie.description}</p>

                  <div className="movie-bottom">
                    <p>개봉: {movie.releaseDate}</p>
                    <button onClick={() => handleAddWish(movie)}>Wish</button>
                  </div>
                </div>

                <div className="poster">
                  <div className="poster-circle">KWU</div>
                </div>
              </div>
            ))}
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