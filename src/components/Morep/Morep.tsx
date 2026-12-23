import "./Morep.css"
import women from "../../assets/women1.png"
import man from "../../assets/man.jpg"
import womanto from "../../assets/women2.jpg"
const Morep = () => {
  return (
    <section className="morepsec">
      <h1>The World Needs More <br /> Physicians. Not Less.</h1>
      <p>Attend aims to ease the financial stress that contributes to burnout. Wherever you are in your career, <br /> a more successful financial future starts now.</p>
      <br /><br />
      <div className="fatherthree">
        <div className="child">
            <img src={women} alt="" /><br />
            <b>Attending Physicians</b>
            <br /><br />
            <p>You can do more than just <br /> make up for lost time</p>
        </div>
        <div className="child">
            <img height="234px" src={man} alt="" /><br />
            <b>Residents & Fellows</b>
            <br /><br />
            <p>You can do more than just <br /> make up for lost time</p>
        </div>
        <div className="child">
            <img height="234px" src={womanto} alt="" /><br />
            <b>Residents & Fellows</b>
            <br /><br />
            <p>You can do more than just <br /> make up for lost time</p>
        </div>
      </div>
    </section>
  )
}

export default Morep
