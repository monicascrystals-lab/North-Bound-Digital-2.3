import EchoHeading from "./EchoHeading.jsx";

function SectionHeading({
  headingId,
  kicker,
  title,
  description,
  centered = false,
  animatedTitle = false,
}) {
  return (
    <div className={`section-heading${centered ? " centered" : ""}`}>
      {kicker && <p className="section-kicker">{kicker}</p>}
      <h2 id={headingId}>
        {animatedTitle ? <EchoHeading text={title} /> : title}
      </h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}

export default SectionHeading;
