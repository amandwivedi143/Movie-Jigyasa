import { useState } from "react"
import style from "./search.module.css"

const SearchBar = ({ onSearch, searchQuery, onAIClick }) => {
  const [inputValue, setInputValue] = useState(searchQuery)

  const handleSubmit = (e) => {
    e.preventDefault()
    onSearch(inputValue)
  }

  const handleChange = (e) => {
    setInputValue(e.target.value)
    // Real-time search as user types
    onSearch(e.target.value)
  }

  const handleClear = () => {
    setInputValue("")
    onSearch("")
  }

  return (
    <div className={style.searchContainer}>
      <div className={style.searchWrapperContainer}>
        <form onSubmit={handleSubmit} className={style.searchForm}>
          <div className={style.searchWrapper}>
            <svg 
              className={style.searchIcon} 
              xmlns="http://www.w3.org/2000/svg" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.35-4.35"></path>
            </svg>
            <input
              type="text"
              className={style.searchInput}
              placeholder="Search for movies..."
              value={inputValue}
              onChange={handleChange}
            />
            {inputValue && (
              <button
                type="button"
                onClick={handleClear}
                className={style.clearButton}
                aria-label="Clear search"
              >
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                >
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            )}
          </div>
        </form>
        {onAIClick && (
          <button
            type="button"
            onClick={onAIClick}
            className={style.aiButton}
            aria-label="AI Movie Suggestions"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
              <path d="M2 17l10 5 10-5"></path>
              <path d="M2 12l10 5 10-5"></path>
            </svg>
            <span>AI Suggestions</span>
          </button>
        )}
      </div>
    </div>
  )
}

export default SearchBar

