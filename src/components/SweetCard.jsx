import { Link } from "react-router-dom";

export default function SweetCard({ sweet }) {
  return (
    <div className="lightCard">
      <img
        src={`/${sweet.image}`}
        alt={sweet.name}
        className="catalog__light-picture"
      />
      <Link to={`/sweet/${sweet.id}`} className="cost-button">
        {sweet.price.toLocaleString("ru-RU")} ₽
      </Link>
    </div>
  );
}
