export default function PageHero({ tag, title, desc }) {
  return (
    <section className="pagehero">
      <div className="wrap">
        <small className="eyebrow">{tag}</small>
        <h1>{title}</h1>
        <p>{desc}</p>
      </div>
    </section>
  );
}
