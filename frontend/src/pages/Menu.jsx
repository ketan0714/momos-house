
import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { getMenuItems } from "../services/menuService.js";
import PageHero from "../components/PageHero.jsx";
import FoodCard from "../components/FoodCard.jsx";
import "../styles/menu.css";

const categories = ["All", "Steamed", "Fried", "Tandoori", "Specials"];

export default function MenuPage() {
  const [items, setItems] = useState([]);
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadMenu = async () => {
      try {
        const menuItems = await getMenuItems();
        setItems(menuItems);
      } catch (err) {
        console.error("Error loading menu:", err);
        setError("Unable to load menu. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    loadMenu();
  }, []);

  const shown = items.filter(
    (x) =>
      (cat === "All" || x.category === cat) &&
      x.name.toLowerCase().includes(q.toLowerCase()),
  );

  return (
    <>
      <PageHero
        tag="MADE FOR YOUR CRAVINGS"
        title={
          <>
            A menu full of
            <br />
            <em>happy bites.</em>
          </>
        }
        desc="From comforting classics to crispy favourites, find the momo that feels just right."
      />

      <section className="section">
        <div className="wrap">
          <div className="toolbar">
            <div className="filters">
              {categories.map((c) => (
                <button
                  className={cat === c ? "active" : ""}
                  onClick={() => setCat(c)}
                  key={c}
                >
                  {c}
                </button>
              ))}
            </div>

            <label className="search">
              <Search />
              <input
                placeholder="Search the menu"
                value={q}
                onChange={(e) => setQ(e.target.value)}
              />
            </label>
          </div>

          <div className="foodgrid">
            {loading ? (
              <p>Loading menu...</p>
            ) : error ? (
              <p>{error}</p>
            ) : (
              shown.map((x) => <FoodCard item={x} key={x.id} />)
            )}
          </div>

          {!loading && !error && !shown.length && (
            <p>No menu items found. Try another search.</p>
          )}

          <p className="note">
            Menu items and prices are illustrative placeholders. Confirm
            official menu and pricing before publishing.
          </p>
        </div>
      </section>
    </>
  );
}
