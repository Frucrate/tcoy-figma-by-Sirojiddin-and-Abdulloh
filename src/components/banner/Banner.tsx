import "./Banner.css"
import bannerimg from "../../assets/bannerimg.png"
const Banner = () => {
  return (
    <div className="banner">
      <div className="leftside">
        <h1>Take <br />Care <br />Of you </h1>
        <p>Meet the modern finance platform created for physicians, by physicians. <br /> Your path to financial independence is here.</p>
        <button>Join the waitlist</button>
      </div>
      <img src={bannerimg} alt="" />
    </div>
  )
}

export default Banner
