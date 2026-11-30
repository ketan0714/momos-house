import { ArrowUpRight, Leaf } from "lucide-react";
import "../styles/food.css";

export default function FoodCard({ item }) {
  return (
    <article className="foodcard">
      <div className="foodpic">
        <img src={item.img} alt={item.name} />
        <label>{item.tag}</label>
      </div>
      <div className="foodbody">
        <div className="foodmeta">
          <span>{item.category}</span>
          <span className="green">
            <Leaf size={12} /> {item.type}
          </span>
        </div>
        <h3>{item.name}</h3>
        <p>{item.desc}</p>
        <div className="foodbottom">
          <b>₹{item.price}</b>
          <span>
            <ArrowUpRight />
          </span>
        </div>
      </div>
    </article>
  );
}
