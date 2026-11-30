import { useState } from "react";
import { ArrowRight } from "lucide-react";
import PageHero from "../components/PageHero.jsx";
import "../styles/contact.css";

export default function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <>
      <PageHero
        tag="WE'D LOVE TO HEAR FROM YOU"
        title={
          <>
            Let's talk
            <br />
            <em>momos.</em>
          </>
        }
        desc="Have a question, suggestion or just want to say hello? Send us a message."
      />
      <section className="section">
        <div className="wrap contactgrid">
          <div>
            <small className="eyebrow">GET IN TOUCH</small>
            <h2>
              Let's make
              <br />
              <em>something delicious.</em>
            </h2>
            <p>
              Official contact details will be added once confirmed by the
              business.
            </p>
            <p>📍　Pune, Maharashtra, India</p>
            <p>✉　Official email to be confirmed</p>
            <p>◎　Official social profile to be added</p>
          </div>
          <form
            className="contactform"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            <h3>Send us a message</h3>
            <label>
              Your name
              <input required placeholder="Enter your name" />
            </label>
            <label>
              Email address
              <input type="email" required placeholder="you@example.com" />
            </label>
            <label>
              Subject
              <input required placeholder="What is this about?" />
            </label>
            <label>
              Message
              <textarea required rows="5" placeholder="Write your message..." />
            </label>
            <button className="btn">
              Send message <ArrowRight />
            </button>
            {sent && (
              <p className="success">
                Demo form submitted locally. It is not connected to an email
                service or backend yet.
              </p>
            )}
          </form>
        </div>
      </section>
    </>
  );
}
