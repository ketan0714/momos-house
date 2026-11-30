import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Heart,
  MapPin,
  Sparkles,
} from "lucide-react";
import { outlets } from "../data.js";
import { useEffect, useState } from "react";
import { getMenuItems } from "../services/menuService.js";
import FoodCard from "../components/FoodCard.jsx";
import "../styles/home.css";
import cheeseChicken from "../asset/menu/Cheese-Chicken-Momos.png";

export default function Home() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const loadMenu = async () => {
      try {
        const menuItems = await getMenuItems();
        setItems(menuItems);
      } catch (error) {
        console.error("Error loading home menu:", error);
      }
    };

    loadMenu();
  }, []);
  return (
    <>
      <section className="hero">
        <div className="wrap herogrid">
          <div>
            <small className="eyebrow">
              <Sparkles size={14} /> FRESHLY MADE, ALWAYS
            </small>
            <h1>
              Little pockets
              <br />
              <em>of happiness.</em>
            </h1>
            <p>
              From the first bite to the last dip, discover momos made for
              sharing, craving and coming back for.
            </p>
            <div className="actions">
              <Link className="btn" to="/menu">
                Explore our menu <ArrowRight />
              </Link>
              <Link className="plainlink" to="/about">
                Get to know us <ArrowUpRight />
              </Link>
            </div>
            <div className="proof">
              <span>☺　♡　✦</span>
              <div>
                <b>Good food brings us together.</b>
                <small>Find your momo moment at Momos House.</small>
              </div>
            </div>
          </div>
          <div className="heroart">
            <img
              src="https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=1200&q=90"
              alt="Fresh momos"
            />
            <div className="sticker">
              <Heart fill="currentColor" />
              <b>
                MADE WITH
                <br />A LITTLE EXTRA LOVE
              </b>
            </div>
            <label>STEAMED. SAUCY. SO GOOD.</label>
          </div>
        </div>
        <div className="wrap scrollhint">SCROLL TO EXPLORE　 ━━━━━</div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="secthead">
            <div>
              <small className="eyebrow">
                A LITTLE SOMETHING FOR EVERY CRAVING
              </small>
              <h2>
                Meet your new
                <br />
                <em>favourites.</em>
              </h2>
            </div>
            <Link className="plainlink" to="/menu">
              View full menu <ArrowUpRight />
            </Link>
          </div>
          <div className="foodgrid">
            {items.slice(0, 3).map((x) => (
              <FoodCard item={x} key={x.id} />
            ))}
          </div>
        </div>
      </section>
      <section className="storyband">
        <div className="wrap split">
          <img src={cheeseChicken} alt="CHEES CHICKEN MOMOS" />
          <div>
            <small className="eyebrow">MORE THAN JUST MOMOS</small>
            <h2>
              Good food.
              <br />
              <em>Better moments.</em>
            </h2>
            <p>
              We believe the best moments happen around a table. Momos House is
              all about comforting flavours, a welcoming vibe and food that
              makes every catch-up a little more special.
            </p>
            <Link className="btn outline" to="/about">
              Our story <ArrowRight />
            </Link>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap outletpreview">
          <div>
            <small className="eyebrow">YOUR NEXT FOOD STOP</small>
            <h2>
              Happiness is
              <br />
              <em>closer than you think.</em>
            </h2>
            <p>
              Looking for your momo fix? Explore our Pune outlet information and
              plan your next visit.
            </p>
            <Link className="btn" to="/outlets">
              Find an outlet <MapPin />
            </Link>
          </div>
          <div className="outletlist">
            {outlets.map((o) => (
              <div key={o.id}>
                <MapPin />
                <span>
                  <b>{o.area}</b>
                  <small>Outlet details to be confirmed</small>
                </span>
                <ArrowUpRight />
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="closing">
        <small className="eyebrow">YOUR TABLE IS WAITING</small>
        <h2>
          Come hungry.
          <br />
          <em>Leave happy.</em>
        </h2>
        <Link className="btn light" to="/menu">
          Explore the menu <ArrowRight />
        </Link>
      </section>
    </>
  );
}
