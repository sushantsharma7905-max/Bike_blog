import "../css/About.css";
import moto from "../assets/images/moto.jpg";

function About() {
  return (
    <section className="about">
      <div className="about-container">
        <div className="about-image">
          <img
            src={moto}
            alt="Bike Rider"
          />
        </div>

        <div className="about-content">
          <h2>About BikeBlog</h2>

          <p>
            Welcome to BikeBlog, your ultimate destination for motorcycle
            reviews, riding gear recommendations, maintenance tips, and
            adventure stories.
          </p>

          <p>
            We are passionate riders dedicated to helping biking enthusiasts
            choose the best motorcycles and accessories for every journey.
          </p>

          <button>Learn More</button>
        </div>
      </div>
    </section>
  );
}

export default About;