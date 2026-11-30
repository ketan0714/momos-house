// Sample content. Replace with the client's confirmed menu and outlet details.
// Images are placeholder photos; swap them for approved Momos House photography.
import paneerSteamed from "./asset/menu/Paneer_Steamed_Momos.png";
import chickenSteamed from "./asset/menu/Chicken_Steamed_Momos.png";
import vegFried from "./asset/menu/Veg_Fried_Momos.png";
import chickenFried from "./asset/menu/Chicken_Fried_Momos.png";
import tandooriPaneer from "./asset/menu/Tandoori_Paneer_Momos.png";
import tandooriChicken from "./asset/menu/Tandoori_Chicken_Momos.png";
import periPeriChicken from "./asset/menu/Peri-Peri-Chicken-Momos.png";
import cheeseChicken from "./asset/menu/Cheese-Chicken-Momos.png";
import vegGravy from "./asset/menu/Veg_Momo_Gravy.png";
import chickenGravy from "./asset/menu/Chicken_Momo-Gravy.png";

// Map database image filenames to local React assets
export const menuImages = {
  "Chicken_Steamed_Momos.png": chickenSteamed,
  "Paneer_Steamed_Momos.png": paneerSteamed,
  "Chicken_Fried_Momos.png": chickenFried,
  "Veg_Fried_Momos.png": vegFried,
  "Chicken_Momo-Gravy.png": chickenGravy,
  "Veg_Momo_Gravy.png": vegGravy,
  "Cheese-Chicken-Momos.png": cheeseChicken,
  "Peri-Peri-Chicken-Momos.png": periPeriChicken,
  "Tandoori_Chicken_Momos.png": tandooriChicken,
  "Tandoori_Paneer_Momos.png": tandooriPaneer,
};


export const items = [
  {
    id: 1,
    name: "Veg Steamed Momos",
    category: "Steamed",
    type: "Veg",
    tag: "Bestseller",
    price: 99,
    img: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=800&q=85",
    desc: "Cabbage, carrot and spring onion with spicy red chutney.",
  },
  {
    id: 2,
    name: "Paneer Steamed Momos",
    category: "Steamed",
    type: "Veg",
    tag: "Veg Pick",
    price: 119,
    img: paneerSteamed,
    desc: "Spiced cottage cheese in a soft, steamed wrap.",
  },
  {
    id: 3,
    name: "Chicken Steamed Momos",
    category: "Steamed",
    type: "Non-veg",
    tag: "Classic",
    price: 129,
    img: chickenSteamed,
    desc: "Juicy minced chicken with ginger and garlic.",
  },
  {
    id: 4,
    name: "Cheese Chicken Momos",
    category: "Steamed",
    type: "Non-veg",
    tag: "Cheesy",
    price: 149,
    img: cheeseChicken,
    desc: "Chicken with a molten cheese centre.",
  },
  {
    id: 5,
    name: "Veg Fried Momos",
    category: "Fried",
    type: "Veg",
    tag: "Crispy",
    price: 109,
    img: vegFried,
    desc: "Golden and crisp, served with schezwan dip.",
  },
  {
    id: 6,
    name: "Chicken Fried Momos",
    category: "Fried",
    type: "Non-veg",
    tag: "Crispy",
    price: 139,
    img: chickenFried,
    desc: "Crunchy outside, juicy inside.",
  },
  {
    id: 7,
    name: "Peri Peri Chicken Momos",
    category: "Fried",
    type: "Non-veg",
    tag: "Spicy",
    price: 159,
    img: periPeriChicken,
    desc: "Tossed in a tangy peri peri sauce.",
  },
  {
    id: 8,
    name: "Tandoori Paneer Momos",
    category: "Tandoori",
    type: "Veg",
    tag: "Speciality",
    price: 149,
    img: tandooriPaneer,
    desc: "Smoky, tandoor-style paneer momos.",
  },
  {
    id: 9,
    name: "Tandoori Chicken Momos",
    category: "Tandoori",
    type: "Non-veg",
    tag: "Speciality",
    price: 169,
    img: tandooriChicken,
    desc: "Charred, smoky and bold.",
  },
  {
    id: 10,
    name: "Veg Momo Gravy",
    category: "Specials",
    type: "Veg",
    tag: "Chef's Special",
    price: 159,
    img: vegGravy,
    desc: "Steamed momos simmered in a rich tomato gravy.",
  },
  {
    id: 11,
    name: "Chicken Momo Gravy",
    category: "Specials",
    type: "Non-veg",
    tag: "Chef's Special",
    price: 179,
    img: chickenGravy,
    desc: "Steamed momos in a spicy chicken gravy.",
  },
];

// Outlets from the franchise brochure. Addresses, hours and contacts are still to be confirmed.
export const outlets = [
  { id: 1, name: "Spine City Mall", area: "Moshi", main: true },
  { id: 2, name: "Dighi", area: "Dighi" },
  { id: 3, name: "Jadahawadi", area: "Jadahawadi" },
  { id: 4, name: "Hinjawadi", area: "Hinjawadi" },
  { id: 5, name: "Alandi", area: "Alandi" },
  { id: 6, name: "Vishrantwadi", area: "Vishrantwadi" },
  { id: 7, name: "Chikhali", area: "Chikhali" },
  { id: 8, name: "Nigadi", area: "Nigadi" },
];
