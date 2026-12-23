
import "./Fsp.css";

const people = [
  { name: "A", color: "#177b69", position: "one" },
  { name: "X", color: "#b38e82", position: "two" },
  { name: "M", color: "#294c76", position: "three" },
];

function Fsp() {
  return (
    <main className="page">
      <div className="top-image">
        <img
          src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1000"
          alt="Financial team"
        />
      </div>

      <section className="hero">
        <span className="tag">Financial Power</span>
        <h1>
          Attending to Your
          <br />
          Financial Life
        </h1>
        <p>
          Professional financial services to help you make
          smarter decisions and achieve your financial goals.
          Always here to support your financial journey.
        </p>
      </section>

      <section className="animation-area">
        <div className="orbit">
          <div className="orbit-center">✦</div>
          {people.map((person) => (
            <div
              key={person.name}
              className={`avatar ${person.position}`}
              style={{ backgroundColor: person.color }}
            >
              {person.name}
            </div>
          ))}
        </div>

        <div className="small-avatar">◉</div>
      </section>

      <section className="services">
        <div className="service-info">
          <h2>A Financial Solutions Platform that is...</h2>

          <div className="service-item">
            <div>
              <h4>Tailored</h4>
              <p>
                Only for physicians — because there's
                something unique like you.
              </p>
            </div>
            <span>+</span>
          </div>

          <div className="service-item">
            <div>
              <h4>Comprehensive</h4>
              <p>
                Everything you need in one simple place.
              </p>
            </div>
            <span>+</span>
          </div>

          <div className="service-item">
            <div>
              <h4>Convenient</h4>
              <p>
                The actionable information you need to
                make financial decisions.
              </p>
            </div>
            <span>+</span>
          </div>

          <div className="service-item">
            <div>
              <h4>Always on digital</h4>
              <p>
                Always on digital solution that fits in
                seamlessly with your everyday lifestyle.
              </p>
            </div>
          </div>

          <button className="learn-btn">Learn More ↗</button>
        </div>

        <div className="phone">
          <div className="phone-top">♧</div>
          <button className="attend">Attend</button>
          <div className="line"></div>
          <div className="line short"></div>

          <div className="form-list">
            {["Financial planning", "Investment", "Your goals", "Future plans"].map(
              (item, index) => (
                <div className="form-row" key={item}>
                  <span>{index + 1}</span>
                  <p>{item}</p>
                </div>
              )
            )}
          </div>

          <button className="phone-btn">Get Started</button>
        </div>
      </section>

      <div className="bottom-avatars">
        <span>E</span>
        <span>G</span>
        <span>M</span>
      </div>

      <footer>FINANCIAL LIFE · YOUR FUTURE</footer>
    </main>
  );
}

export default Fsp;
