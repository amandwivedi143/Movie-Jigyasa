import style from "./navbar.module.css"
const Nav = ({ watchlistCount = 0 }) => {
  return (
    <div className={style.nav}>
        <div className={style.logo}><h1>Movie Jigyasa</h1></div>
        <div className={style.navActions}>
          {watchlistCount > 0 && (
            <div className={style.watchlistBadge}>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
              </svg>
              <span>{watchlistCount}</span>
            </div>
          )}
          <div className={style.profile}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
              <circle cx="12" cy="7" r="4"></circle>
            </svg>
          </div>
        </div>
    </div>
  )
}

export default Nav
