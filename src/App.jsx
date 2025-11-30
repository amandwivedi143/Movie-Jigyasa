import { useState, useEffect } from 'react'
import './App.css'
import Nav from "./components/navbar/Nav"
import First from "./components/first/First"
import General from "./components/general/General"
import Card from "./components/card/Card"
import SearchBar from "./components/search/SearchBar"
import MovieModal from "./components/modal/MovieModal"
import SortFilter from "./components/sort/SortFilter"
import AISuggestion from "./components/ai/AISuggestion"

const API_KEY = "163df827b937ae37196e7fd1dcf94d35"
const BASE_URL = "https://api.themoviedb.org/3"
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500"
const BACKDROP_BASE_URL = "https://image.tmdb.org/t/p/w1280"

// Genre mapping for TMDB API
const GENRE_MAP = {
  "All": null,
  "Action": 28,
  "Adventure": 12,
  "Comedy": 35,
  "Sci-Fi": 878,
  "Suspense": 53,
  "Horror": 27,
  "Thriller": 53,
  "Mystery": 9648
}

function App() {
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedGenre, setSelectedGenre] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")
  const [error, setError] = useState(null)
  const [selectedMovie, setSelectedMovie] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [sortBy, setSortBy] = useState("popularity.desc")
  const [watchlist, setWatchlist] = useState(() => {
    const saved = localStorage.getItem('watchlist')
    return saved ? JSON.parse(saved) : []
  })
  const [showAIModal, setShowAIModal] = useState(false)

  // Save watchlist to localStorage
  useEffect(() => {
    localStorage.setItem('watchlist', JSON.stringify(watchlist))
  }, [watchlist])

  // Fetch movies based on search or genre
  useEffect(() => {
    const fetchMovies = async () => {
      setLoading(true)
      setError(null)
      
      try {
        let url
        let data
        
        if (searchQuery.trim()) {
          // Search movies - doesn't support sort_by, so we'll sort client-side
          const response = await fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(searchQuery)}&page=${currentPage}`)
          if (!response.ok) {
            throw new Error('Failed to fetch movies')
          }
          data = await response.json()
          
          // Client-side sorting for search results
          let sortedResults = [...(data.results || [])]
          if (sortBy === "vote_average.desc") {
            sortedResults.sort((a, b) => (b.vote_average || 0) - (a.vote_average || 0))
          } else if (sortBy === "vote_average.asc") {
            sortedResults.sort((a, b) => (a.vote_average || 0) - (b.vote_average || 0))
          } else if (sortBy === "release_date.desc") {
            sortedResults.sort((a, b) => {
              const dateA = a.release_date ? new Date(a.release_date) : new Date(0)
              const dateB = b.release_date ? new Date(b.release_date) : new Date(0)
              return dateB - dateA
            })
          } else if (sortBy === "release_date.asc") {
            sortedResults.sort((a, b) => {
              const dateA = a.release_date ? new Date(a.release_date) : new Date(0)
              const dateB = b.release_date ? new Date(b.release_date) : new Date(0)
              return dateA - dateB
            })
          } else if (sortBy === "title.asc") {
            sortedResults.sort((a, b) => (a.title || "").localeCompare(b.title || ""))
          } else if (sortBy === "title.desc") {
            sortedResults.sort((a, b) => (b.title || "").localeCompare(a.title || ""))
          } else if (sortBy === "popularity.desc") {
            sortedResults.sort((a, b) => (b.popularity || 0) - (a.popularity || 0))
          }
          // Default: keep original order (popularity.desc from API)
          
          setMovies(sortedResults)
          setTotalPages(data.total_pages || 1)
        } else {
          // Use discover endpoint for both "All" and specific genres - supports sort_by
          if (selectedGenre === "All") {
            // Fetch all movies sorted
            url = `${BASE_URL}/discover/movie?api_key=${API_KEY}&page=${currentPage}&sort_by=${sortBy}`
          } else {
            // Fetch movies by genre
            const genreId = GENRE_MAP[selectedGenre]
            url = `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=${genreId}&page=${currentPage}&sort_by=${sortBy}`
          }
          
          const response = await fetch(url)
          if (!response.ok) {
            throw new Error('Failed to fetch movies')
          }
          
          data = await response.json()
          setMovies(data.results || [])
          setTotalPages(data.total_pages || 1)
        }
      } catch (err) {
        setError(err.message)
        setMovies([])
      } finally {
        setLoading(false)
      }
    }

    fetchMovies()
  }, [selectedGenre, searchQuery, currentPage, sortBy])

  const handleGenreChange = (genre) => {
    setSelectedGenre(genre)
    setSearchQuery("")
    setCurrentPage(1)
  }

  const handleSearch = (query) => {
    setSearchQuery(query)
    setSelectedGenre("All")
    setCurrentPage(1)
  }

  const handleSortChange = (newSortBy) => {
    setSortBy(newSortBy)
    setCurrentPage(1) // Reset to first page when sorting changes
  }

  const handleMovieClick = async (movie) => {
    try {
      const response = await fetch(`${BASE_URL}/movie/${movie.id}?api_key=${API_KEY}&append_to_response=videos,credits`)
      const data = await response.json()
      setSelectedMovie(data)
    } catch (err) {
      console.error('Failed to fetch movie details:', err)
      setSelectedMovie(movie)
    }
  }

  const closeModal = () => {
    setSelectedMovie(null)
  }

  const toggleWatchlist = (movie) => {
    setWatchlist(prev => {
      const exists = prev.find(m => m.id === movie.id)
      if (exists) {
        return prev.filter(m => m.id !== movie.id)
      } else {
        return [...prev, movie]
      }
    })
  }

  const isInWatchlist = (movieId) => {
    return watchlist.some(m => m.id === movieId)
  }

  const handleAIMoviesFound = async (movieTitles) => {
    // Search for each movie title and combine results
    try {
      const searchPromises = movieTitles.map(title =>
        fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(title)}&page=1`)
          .then(res => res.json())
          .then(data => data.results?.[0]) // Get first result
          .catch(() => null)
      )
      
      const results = await Promise.all(searchPromises)
      const validMovies = results.filter(movie => movie !== null && movie !== undefined)
      
      if (validMovies.length > 0) {
        setMovies(validMovies)
        setSearchQuery("AI Suggestions")
        setSelectedGenre("All")
        setCurrentPage(1)
        setShowAIModal(false)
      }
    } catch (err) {
      console.error('Failed to fetch AI suggested movies:', err)
    }
  }

  return (
    <div className="app">
      <Nav watchlistCount={watchlist.length} />
      <First/>
      <SearchBar onSearch={handleSearch} searchQuery={searchQuery} onAIClick={() => setShowAIModal(true)} />
      <SortFilter sortBy={sortBy} onSortChange={handleSortChange} />
      <General selectedGenre={selectedGenre} onGenreChange={handleGenreChange} />
      <Card 
        movies={movies} 
        loading={loading} 
        error={error}
        imageBaseUrl={IMAGE_BASE_URL}
        backdropBaseUrl={BACKDROP_BASE_URL}
        searchQuery={searchQuery}
        onMovieClick={handleMovieClick}
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
        watchlist={watchlist}
        toggleWatchlist={toggleWatchlist}
        isInWatchlist={isInWatchlist}
      />
      {selectedMovie && (
        <MovieModal 
          movie={selectedMovie}
          onClose={closeModal}
          imageBaseUrl={IMAGE_BASE_URL}
          backdropBaseUrl={BACKDROP_BASE_URL}
          isInWatchlist={isInWatchlist(selectedMovie.id)}
          onToggleWatchlist={() => toggleWatchlist(selectedMovie)}
        />
      )}
      {showAIModal && (
        <AISuggestion
          onMoviesFound={handleAIMoviesFound}
          onClose={() => setShowAIModal(false)}
        />
      )}
    </div>
  )
}

export default App;
