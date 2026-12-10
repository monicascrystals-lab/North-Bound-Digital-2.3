
import EchoHeading from "./EchoHeading.jsx";

function AboutSection() {
  return (
    <section
      className="about-section section-pad"
      id="about"
      aria-labelledby="about-title"
    >
      <div className="content-width">
        <div className="about-layout section-heading">
          <p className="section-kicker about-kicker">Design with direction</p>

          <h2 id="about-title" className="about-title">
            <EchoHeading text="North is the direction of your business" />
          </h2>
          
          <p className="section-description">
            Professional websites built to move your business forward, strengthen your online
            presence, and turn visitors into customers.
          </p>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
