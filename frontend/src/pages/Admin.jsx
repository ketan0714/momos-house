  import { useEffect, useState } from "react";
  import {
    LayoutDashboard,
    Plus,
    Search,
    Store,
    Trash2,
    Utensils,
  } from "lucide-react";
  import {
    getAdminMenu,
    getMenuSummary,
    createMenuItem,
    deleteMenuItem,
    updateMenuItem,
  } from "../services/adminService.js";
  import { getOutlets } from "../services/outletService.js";
  import { menuImages } from "../data.js";

  import "../styles/admin.css";

  export default function Admin() {
    
    const [data, setData] = useState([]);
    const [outlets, setOutlets] = useState([]);
    const [summary, setSummary] = useState(null);

    const [q, setQ] = useState("");
    const [show, setShow] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");


    useEffect(() => {
      const loadDashboard = async () => {
        try {
          setLoading(true);
          setError("");

          const [menuItems, outletData, menuStats] = await Promise.all([
            getAdminMenu(),
            getOutlets(),
            getMenuSummary(),
          ]);

          setData(menuItems);
          setOutlets(outletData);
          setSummary(menuStats);
        } catch (err) {
          console.error("Dashboard loading error:", err);
          setError("Unable to load dashboard data.");
        } finally {
          setLoading(false);
        }
      };

      loadDashboard();
    }, []);

    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [description, setDescription] = useState("");
    const [category, setCategory] = useState("Steamed Momos");
    const [imageUrl, setImageUrl] = useState("Chicken_Steamed_Momos.png");
    const [editingId, setEditingId] = useState(null);

    const shown = data.filter((x) =>
    x.name.toLowerCase().includes(q.toLowerCase())
    );

    return (
      <div className="admin">
        <aside>
          <div className="adminlogo">M　Momos House</div>
          <small>WORKSPACE</small>
          <a className="selected">
            <LayoutDashboard /> Overview
          </a>
          <a>
            <Utensils /> Menu management
          </a>
          <a>
            <Store /> Outlets
          </a>
          <p>DEMO ADMIN PANEL</p>
        </aside>
        <main>
          <div className="adminhead">
            <div>
              <small className="eyebrow">MOMOS HOUSE / ADMIN</small>
              <h1>Good day, Admin.</h1>
            </div>
            <b className="avatar">A</b>
          </div>

          <div className="stats">
            <article>
              <small>Total menu items</small>
              <b>{loading ? "..." : summary?.total_items ?? 0}</b>
              <span>Items in database</span>
            </article>

            <article>
              <small>Outlet locations</small>
              <b>{loading ? "..." : outlets.length}</b>
              <span>Registered outlets</span>
            </article>

            <article>
              <small>Available items</small>
              <b>{loading ? "..." : summary?.available_items ?? 0}</b>
              <span>Currently available</span>
            </article>
          </div>

          <section className="adminpanel">
            <div className="secthead">
              <div>
                <h2>Menu management</h2>
                <p>Manage sample items in this browser preview.</p>
              </div>
              <button
                className="btn small"
                onClick={() => {
                  setEditingId(null);
                  setName("");
                  setDescription("");
                  setPrice("");
                  setCategory("Steamed Momos");
                  setImageUrl("Chicken_Steamed_Momos.png");
                  setShow(!show);
                }}
              >
                <Plus /> Add item
              </button>
            </div>
            
            {show && (
              <form
                className="addform"

                onSubmit={async (e) => {
                  e.preventDefault();

                  const item = {
                    name,
                    description,
                    price: Number(price),
                    category,
                    image_url: imageUrl,
                    is_available: true,
                  };

                  try {
                    if (editingId !== null) {
                      await updateMenuItem(editingId, item);
                      alert("Menu item updated successfully!");
                    } else {
                      await createMenuItem(item);
                      alert("Menu item added successfully!");
                    }

                    const updatedMenu = await getAdminMenu();
                    const updatedSummary = await getMenuSummary();

                    setData(updatedMenu);
                    setSummary(updatedSummary);

                    setName("");
                    setDescription("");
                    setPrice("");
                    setCategory("Steamed Momos");
                    setImageUrl("Chicken_Steamed_Momos.png");
                    setEditingId(null);
                    setShow(false);

                  } catch (err) {
                    console.error("Save menu item error:", err);
                    alert(err.message || "Failed to save menu item");
                  }
                }}

              >
                <input
                  required
                  placeholder="Food item name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />

                <textarea
                  required
                  placeholder="Food item description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />

                <input
                  required
                  type="number"
                  min="1"
                  step="0.01"
                  placeholder="Price ₹"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                />

                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="Steamed Momos">Steamed Momos</option>
                  <option value="Fried Momos">Fried Momos</option>
                  <option value="Gravy Momos">Gravy Momos</option>
                  <option value="Special Momos">Special Momos</option>
                </select>

                <select
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                >

                  <img
                    src={menuImages[imageUrl]}
                    alt="Selected menu item"
                    style={{
                      width: "100px",
                      height: "100px",
                      objectFit: "cover",
                      borderRadius: "10px",
                  }}
                  />
                  <option value="Chicken_Steamed_Momos.png">Chicken Steamed</option>
                  <option value="Paneer_Steamed_Momos.png">Paneer Steamed</option>
                  <option value="Chicken_Fried_Momos.png">Chicken Fried</option>
                  <option value="Veg_Fried_Momos.png">Veg Fried</option>
                  <option value="Chicken_Momo-Gravy.png">Chicken Gravy</option>
                  <option value="Veg_Momo_Gravy.png">Veg Gravy</option>
                  <option value="Cheese-Chicken-Momos.png">Cheese Chicken</option>
                  <option value="Peri-Peri-Chicken-Momos.png">Peri Peri Chicken</option>
                  <option value="Tandoori_Chicken_Momos.png">Tandoori Chicken</option>
                  <option value="Tandoori_Paneer_Momos.png">Tandoori Paneer</option>
                </select>

                <button className="btn small" type="submit">
                  {editingId !== null ? "Update item" : "Save item"}
                </button>
              </form>
            )}

            <label className="search">
              <Search />
              <input
                placeholder="Search menu"
                value={q}
                onChange={(e) => setQ(e.target.value)}
              />
            </label>
            <div className="tablewrap">
              <table>
                <thead>
                  <tr>
                    <th>ITEM</th>
                    <th>CATEGORY</th>
                    <th>TYPE</th>
                    <th>PRICE</th>
                    <th>ACTION</th>
                  </tr>
                </thead>
                <tbody>
                  {shown.map((x) => (
                    <tr key={x.id}>
                      <td>{x.name}</td>
                      <td>{x.category}</td>
                      <td>{x.type}</td>
                      <td>₹{x.price}</td>
                      <td>
                        <button
                            onClick={() => {
                              setEditingId(x.id);
                              setName(x.name);
                              setDescription(x.description || "");
                              setPrice(x.price);
                              setCategory(x.category);
                              setImageUrl(x.image_url || "Chicken_Steamed_Momos.png");
                              setShow(true);
                            }}  
                          >
                            Edit
                          </button>
                        
                        <button
                          onClick={async () => {
                            const confirmed = window.confirm(
                              `Are you sure you want to delete ${x.name}?`
                            );

                            if (!confirmed) return;

                            try {
                              await deleteMenuItem(x.id);

                              const updatedMenu = await getAdminMenu();
                              const updatedSummary = await getMenuSummary();

                              setData(updatedMenu);
                              setSummary(updatedSummary);

                              alert("Menu item deleted successfully!");
                            } catch (err) {
                              console.error("Delete menu item error:", err);
                              alert(err.message || "Failed to delete menu item");
                            }
                          }}
                        >
                          <Trash2 size={16} />
                        </button>

                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
          <p className="note">
            Demo only: changes are held in React state and are not saved.
            Authentication, persistent CRUD and outlet editing will be connected
            in the backend phase.
          </p>
        </main>
      </div>
    );
  }
