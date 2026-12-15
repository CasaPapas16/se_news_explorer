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
            Hello my name is Adrian. I am a full stack engieneer that knows JavaScript, node,
            and MongoDB. I have been studying for a year and developing my skills to create tools to help others.
          </p>
          <p className="about__text">
            I have taken the software engieneer course are TripleTen which has helped me gain the knowledge to build this app.
            I have started with not knowing any programming to building websites with JavaScript and learning backend with node through TripleTen.
            In doing so, I hope to pass down the knowledge I have learn to create more apps and tools that can be useful for others.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
