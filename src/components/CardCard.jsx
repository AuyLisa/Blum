import { Link } from "react-router-dom";

export default function CardCard({ card }) {
  return (
    <div className="lightCard">
      <img
        src={`/${card.image}`}
        alt={card.name}
        className="catalog__light-picture"
      />
      <Link to={`/card/${card.id}`} className="cost-button">
        {card.price.toLocaleString("ru-RU")} ₽
      </Link>
    </div>
  );
}
