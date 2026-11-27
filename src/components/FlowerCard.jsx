import { Link } from "react-router-dom";

export default function FlowerCard({ flower }) {
  return (
    <div className="lightCard">
      <img
        src={`/${flower.image}`}
        alt={flower.name}
        className="catalog__light-picture"
      />
      <Link to={`/flower/${flower.id}`} className="cost-button">
        {flower.price.toLocaleString("ru-RU")} ₽
      </Link>
    </div>
  );
}
