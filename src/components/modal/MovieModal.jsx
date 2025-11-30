import { useEffect } from "react"
import style from "./modal.module.css"

const MovieModal = ({ movie, onClose, imageBaseUrl, backdropBaseUrl, isInWatchlist, onToggleWatchlist }) => {
  
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [])

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose()
    }
  }

  const formatDate = (dateString) => {
    if (!dateString) return "N/A"
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const formatRuntime = (minutes) => {
    if (!minutes) return "N/A"
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`
  }

  const getGenreNames = (genres) => {
    if (!genres || genres.length === 0) return ["Movie"]
    return genres.map(g => g.name)
  }

  return (
    <div className={style.modalOverlay} onClick={handleBackdropClick}>
      <div className={style.modalContent}>
        <button className={style.closeButton} onClick={onClose} aria-label="Close">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>

        <div 
          className={style.modalBackdrop}
          style={{
            backgroundImage: movie.backdrop_path 
              ? `linear-gradient(to bottom, rgba(0,0,0,0.7), rgba(0,0,0,0.9)), url(${backdropBaseUrl}${movie.backdrop_path})`
              : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
          }}
        >
          <div className={style.modalHeader}>
            <div className={style.posterSection}>
              {movie.poster_path ? (
                <img 
                  src={`${imageBaseUrl}${movie.poster_path}`} 
                  alt={movie.title}
                  className={style.poster}
                />
              ) : (
                <div className={style.posterPlaceholder}>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="18" height="18" rx="2"></rect>
                    <circle cx="8.5" cy="8.5" r="1.5"></circle>
                    <polyline points="21 15 16 10 5 21"></polyline>
                  </svg>
                </div>
              )}
            </div>
            <div className={style.infoSection}>
              <h1 className={style.movieTitle}>{movie.title}</h1>
              {movie.tagline && (
                <p className={style.tagline}>{movie.tagline}</p>
              )}
              
              <div className={style.metaInfo}>
                <div className={style.rating}>
                  <span className={style.star}>⭐</span>
                  <span className={style.ratingValue}>{movie.vote_average?.toFixed(1) || "N/A"}</span>
                  <span className={style.ratingCount}>({movie.vote_count || 0} votes)</span>
                </div>
                <div className={style.details}>
                  <span>{formatDate(movie.release_date)}</span>
                  <span>•</span>
                  <span>{formatRuntime(movie.runtime)}</span>
                  {movie.production_countries && movie.production_countries.length > 0 && (
                    <>
                      <span>•</span>
                      <span>{movie.production_countries[0].iso_3166_1}</span>
                    </>
                  )}
                </div>
              </div>

              <div className={style.genres}>
                {getGenreNames(movie.genres).map((genre, index) => (
                  <span key={index} className={style.genreTag}>{genre}</span>
                ))}
              </div>

              <div className={style.actions}>
                <button 
                  className={`${style.watchlistButton} ${isInWatchlist ? style.inWatchlist : ''}`}
                  onClick={onToggleWatchlist}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    {isInWatchlist ? (
                      <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
                    ) : (
                      <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
                    )}
                  </svg>
                  {isInWatchlist ? "Remove from Watchlist" : "Add to Watchlist"}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className={style.modalBody}>
          <div className={style.section}>
            <h2 className={style.sectionTitle}>Overview</h2>
            <p className={style.overview}>{movie.overview || "No overview available."}</p>
          </div>

          {movie.credits && movie.credits.cast && movie.credits.cast.length > 0 && (
            <div className={style.section}>
              <h2 className={style.sectionTitle}>Cast</h2>
              <div className={style.castGrid}>
                {movie.credits.cast.slice(0, 8).map((actor) => (
                  <div key={actor.id} className={style.castMember}>
                    {actor.profile_path ? (
                      <img 
                        src={`${imageBaseUrl}${actor.profile_path}`}
                        alt={actor.name}
                        className={style.castImage}
                      />
                    ) : (
                      <div className={style.castPlaceholder}>
                        {actor.name.charAt(0)}
                      </div>
                    )}
                    <p className={style.castName}>{actor.name}</p>
                    <p className={style.castCharacter}>{actor.character}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {movie.production_companies && movie.production_companies.length > 0 && (
            <div className={style.section}>
              <h2 className={style.sectionTitle}>Production</h2>
              <div className={style.companies}>
                {movie.production_companies.slice(0, 5).map((company) => (
                  <span key={company.id} className={style.company}>{company.name}</span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default MovieModal

