import { useState } from "react"
import style from "./card.module.css"

const Card = ({ 
  movies, 
  loading, 
  error, 
  imageBaseUrl, 
  searchQuery,
  onMovieClick,
  currentPage,
  totalPages,
  onPageChange,
  watchlist,
  toggleWatchlist,
  isInWatchlist
}) => {
  
  // Get genre name from genre IDs
  const getGenreName = (genreIds) => {
    const genreMap = {
      28: "Action",
      12: "Adventure",
      16: "Animation",
      35: "Comedy",
      80: "Crime",
      99: "Documentary",
      18: "Drama",
      10751: "Family",
      14: "Fantasy",
      36: "History",
      27: "Horror",
      10402: "Music",
      9648: "Mystery",
      10749: "Romance",
      878: "Sci-Fi",
      10770: "TV Movie",
      53: "Thriller",
      10752: "War",
      37: "Western"
    }
    return genreIds && genreIds.length > 0 ? genreMap[genreIds[0]] || "Movie" : "Movie"
  }

  const handleCardClick = (movie) => {
    if (onMovieClick) {
      onMovieClick(movie)
    }
  }

  const handleWatchlistClick = (e, movie) => {
    e.stopPropagation()
    if (toggleWatchlist) {
      toggleWatchlist(movie)
    }
  }

  if (loading) {
    return (
      <div className={style.cardContainer}>
        <div className={style.loadingContainer}>
          <div className={style.spinner}></div>
          <p>Loading movies...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className={style.cardContainer}>
        <div className={style.errorContainer}>
          <p className={style.errorMessage}>⚠️ {error}</p>
          <p className={style.errorSubtext}>Please try again later</p>
        </div>
      </div>
    )
  }

  if (movies.length === 0) {
    return (
      <div className={style.cardContainer}>
        <div className={style.emptyContainer}>
          <p className={style.emptyMessage}>
            {searchQuery ? `No movies found for "${searchQuery}"` : "No movies available"}
          </p>
          <p className={style.emptySubtext}>Try searching for something else</p>
        </div>
      </div>
    )
  }

  return (
    <div className={style.cardContainer}>
      <div className={style.header}>
        <h2>
          {searchQuery 
            ? `Search Results for "${searchQuery}"` 
            : "Popular Movies"}
        </h2>
        <p>
          {searchQuery 
            ? `Found ${movies.length} movie${movies.length !== 1 ? 's' : ''}` 
            : "Discover your next favorite movie"}
        </p>
      </div>
      <div className={style.grid}>
        {movies.map((movie, index) => (
          <div 
            key={movie.id} 
            className={style.card}
            style={{ animationDelay: `${index * 0.05}s` }}
            onClick={() => handleCardClick(movie)}
          >
            <div className={style.imageContainer}>
              {movie.poster_path ? (
                <img 
                  src={`${imageBaseUrl}${movie.poster_path}`} 
                  alt={movie.title} 
                  className={style.image}
                  loading="lazy"
                  onError={(e) => {
                    e.target.style.display = 'none'
                    e.target.nextSibling.style.display = 'flex'
                  }}
                />
              ) : null}
              <div 
                className={style.placeholderImage}
                style={{ display: movie.poster_path ? 'none' : 'flex' }}
              >
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2"
                >
                  <rect x="3" y="3" width="18" height="18" rx="2"></rect>
                  <circle cx="8.5" cy="8.5" r="1.5"></circle>
                  <polyline points="21 15 16 10 5 21"></polyline>
                </svg>
              </div>
              <div className={style.overlay}>
                <div className={style.rating}>
                  <span className={style.star}>⭐</span>
                  <span>{movie.vote_average?.toFixed(1) || "N/A"}</span>
                </div>
                {toggleWatchlist && (
                  <button
                    className={`${style.watchlistButton} ${isInWatchlist && isInWatchlist(movie.id) ? style.inWatchlist : ''}`}
                    onClick={(e) => handleWatchlistClick(e, movie)}
                    aria-label={isInWatchlist && isInWatchlist(movie.id) ? "Remove from watchlist" : "Add to watchlist"}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
                    </svg>
                  </button>
                )}
              </div>
            </div>
            <div className={style.content}>
              <h3 className={style.title}>{movie.title}</h3>
              {movie.overview && (
                <p className={style.overview}>
                  {movie.overview.length > 100 
                    ? `${movie.overview.substring(0, 100)}...` 
                    : movie.overview}
                </p>
              )}
              <div className={style.meta}>
                <span className={style.genre}>
                  {getGenreName(movie.genre_ids)}
                </span>
                <span className={style.year}>
                  {movie.release_date ? new Date(movie.release_date).getFullYear() : "N/A"}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {totalPages > 1 && (
        <div className={style.pagination}>
          <button
            className={style.pageButton}
            onClick={() => onPageChange(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
            Previous
          </button>
          <div className={style.pageInfo}>
            <span>Page {currentPage} of {totalPages}</span>
          </div>
          <button
            className={style.pageButton}
            onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages}
          >
            Next
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </button>
        </div>
      )}
    </div>
  )
}

export default Card;
