import placeholderImage from "../../assets/placeholder.png";
import "./About.css";

function About() {
  return (
    <section className="about" aria-labelledby="about-title">
      <div className="about__container">
        <img
          className="about__image"
          src={placeholderImage}
          alt="Placeholder portrait"
        />
        <div className="about__content">
          <h2 className="about__title" id="about-title">
            About the author
          </h2>
          <p className="about__text">
            This block describes the project author. Here you should indicate
            your name, what you do, and which development technologies you know.
          </p>
          <p className="about__text">
            You can also talk about your experience with TripleTen, what you
            learned there, and how you can help potential customers.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
