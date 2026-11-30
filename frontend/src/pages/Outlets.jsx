
import { useEffect, useState } from "react";
import { Clock3, MapPin, Phone } from "lucide-react";
import { getOutlets } from "../services/outletService.js";
import PageHero from "../components/PageHero.jsx";
import "../styles/outlets.css";

export default function Outlets() {
  const [outlets, setOutlets] =  useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadOutlets = async () => {
      try {
        const outletData = await getOutlets();
        setOutlets(outletData);
      } catch (err) { 
        console.error("Error loading outlets:", err);
        setError("Unable to load outlet information.");
      } finally {
        setLoading(false);
      }
    };

    loadOutlets();
  }, []);

  return (
    <>
      <PageHero
        tag="COME SAY HELLO"
        title={
          <>
            Find your nearest
            <br />
            <em>momo moment.</em>
          </>
        }
        desc="Explore our outlet information and plan a visit. Official addresses and contact details will be added once confirmed."
      />

      <section className="section">
        <div className="wrap">
          <div className="secthead">
            <div>
              <small className="eyebrow">MOMOS HOUSE AROUND PUNE</small>
              <h2>
                Find us in
                <br />
                <em>your neighbourhood.</em>
              </h2>
            </div>
            <p className="subtext">
              The sample areas below must be replaced with verified branch
              details.
            </p>
          </div>

          {loading ? (
            <p>Loading outlets...</p>
          ) : error ? (
            <p>{error}</p>
          ) : (
            <div className="outletcards">
              {outlets.map((o, i) => (
                <article key={o.id}>
                  <div className="outnum">
                    {String(i + 1).padStart(2, "0")}
                    <MapPin />
                  </div>

                  <small className="eyebrow">PUNE, MAHARASHTRA</small>
                  <h3>{o.name}</h3>
                  <p>{o.address || "Verified street address to be added, Pune, Maharashtra."}</p>

                  <div className="details">
                    <span>
                      <Clock3 /> Hours to be confirmed
                    </span>
                    <span>
                      <Phone /> {o.phone || "Contact to be confirmed"}
                    </span>
                  </div>

                  <b className="red">Location link to be added ↗</b>
                </article>
              ))}
            </div>
          )}

          <p className="note">
            Outlet names, areas, addresses, opening hours and contact details
            are placeholders. Verify them with the business.
          </p>
        </div>
      </section>
    </>
  );
}
