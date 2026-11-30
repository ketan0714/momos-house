import { Link } from "react-router-dom";
import { ArrowUpRight, Instagram, MapPin, Phone } from "lucide-react";
import "../styles/footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footgrid">
        <div>
          <Link to="/" className="brand footbrand">
            <b>M</b>
            <span>
              MOMOS<span className="red">HOUSE</span>
              <small>GOOD FOOD. GOOD MOOD.</small>
            </span>
          </Link>
          <p>Little pockets of happiness, made to bring people together.</p>
        </div>
        <div>
          <h4>EXPLORE</h4>
          <Link to="/menu">Our menu</Link>
          <Link to="/about">Our story</Link>
          <Link to="/outlets">Find an outlet</Link>
        </div>
        <div>
          <h4>GET IN TOUCH</h4>
          <span>
            <MapPin /> Pune, Maharashtra
          </span>
          <span>
            <Phone /> Contact details to be confirmed
          </span>
          <span>
            <Instagram /> Social profile to be added
          </span>
        </div>
        <div className="footcall">
          <small>GOOD FOOD, SHARED MOMENTS.</small>
          <h3>Find your new favourite momo.</h3>
          <Link to="/menu">
            Explore the menu <ArrowUpRight />
          </Link>
        </div>
      </div>
      <div className="wrap footbottom">
        © {new Date().getFullYear()} Momos House · Website concept{" "}
        <span>Business details and menu prices are sample placeholders.</span>
      </div>
    </footer>
  );
}
