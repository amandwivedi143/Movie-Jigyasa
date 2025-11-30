import style from "./first.module.css"

const First = () => {
  return (
    <div className={style.first}>
      <div className={style.content}>
       <h3>What should you watch tonight?</h3>
       <p>Select your preferred genre and let us suggest the perfect movies for your mood</p>
      </div>
    </div>
  )
}

export default First;
