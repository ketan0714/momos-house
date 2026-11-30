import PageHero from "../components/PageHero.jsx";
import "../styles/about.css";
import ourStoryMomo from "../asset/menu/our_story_img.png"
export default function About() {
  return (
    <>
      <PageHero
        tag="THE STORY BEHIND THE BITE"
        title={
          <>
            A little love in
            <br />
            <em>every fold.</em>
          </>
        }
        desc="A good momo is more than a snack. It's a reason to pause, gather and enjoy the moment."
      />
      <section className="section">
        <div className="wrap split aboutsplit">
          <img
            src={ourStoryMomo}
            alt="Momos served fresh"
          />
          <div>
            <small className="eyebrow">HELLO, MOMO LOVERS</small>
            <h2>
              Made for sharing.
              <br />
              <em>Remembered for flavour.</em>
            </h2>
            <p>
              Momos House is presented here as a welcoming food destination for
              momo lovers. This website concept celebrates fresh food, familiar
              flavours and moments shared with friends and family.
            </p>
            <p>
              The official brand history and founding story can be added once
              confirmed with the Momos House team.
            </p>
          </div>
        </div>
      </section>
      <section className="values">
        <div className="wrap">
          <div className="center">
            <small className="eyebrow">WHAT MATTERS TO US</small>
            <h2>
              Simple things.
              <br />
              <em>Good feelings.</em>
            </h2>
          </div>
          <div className="valuegrid">
            {[
              [
                "♡",
                "Made with care",
                "Thoughtful food moments, from the first fold to the final serving.",
              ],
              [
                "♧",
                "Made to share",
                "A table feels better when everyone has something delicious.",
              ],
              [
                "✦",
                "Made for cravings",
                "Comforting bites and bold flavours for your everyday food mood.",
              ],
            ].map((x) => (
              <article key={x[1]}>
                <b>{x[0]}</b>
                <h3>{x[1]}</h3>
                <p>{x[2]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
