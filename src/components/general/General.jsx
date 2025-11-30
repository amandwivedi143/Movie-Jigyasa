import style from "./general.module.css"

const General = ({ selectedGenre, onGenreChange }) => {
  const genres = ["All", "Action", "Adventure", "Comedy", "Sci-Fi", "Suspense", "Horror", "Thriller", "Mystery"]
  
  return (
    <div className={style.general}>
      <div className={style.btn}>
        {genres.map((genre) => (
          <button
            key={genre}
            className={selectedGenre === genre ? style.active : ""}
            onClick={() => onGenreChange(genre)}
          >
            {genre}
          </button>
        ))}
      </div>
    </div>
  )
}

export default General;
