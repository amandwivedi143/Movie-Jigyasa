import style from "./sort.module.css"

const SortFilter = ({ sortBy, onSortChange }) => {
  const sortOptions = [
    { value: "popularity.desc", label: "Most Popular" },
    { value: "vote_average.desc", label: "Highest Rated" },
    { value: "vote_average.asc", label: "Lowest Rated" },
    { value: "release_date.desc", label: "Newest First" },
    { value: "release_date.asc", label: "Oldest First" },
    { value: "title.asc", label: "Title A-Z" },
    { value: "title.desc", label: "Title Z-A" }
  ]

  return (
    <div className={style.sortContainer}>
      <div className={style.sortWrapper}>
        <svg 
          className={style.sortIcon}
          xmlns="http://www.w3.org/2000/svg" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2"
        >
          <path d="M3 6h18M7 12h10M11 18h2"></path>
        </svg>
        <span className={style.sortLabel}>Sort by:</span>
        <select 
          className={style.sortSelect}
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
        >
          {sortOptions.map(option => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}

export default SortFilter

