export default function SectionHead({ label, title, text, center = false, id, as: Heading = "h2" }) {
  return (
    <div className={`section-head reveal ${center ? "section-head--center" : ""}`}>
      {label && <p className="eyebrow">{label}</p>}
      <Heading id={id}>{title}</Heading>
      {text && <p>{text}</p>}
    </div>
  );
}
