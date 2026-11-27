import { Link } from "react-router-dom";

export default function ToyCard({ toy }) {
  return (
    <div className="lightCard">
      <img
        src={`/${toy.image}`}
        alt={toy.name}
        className="catalog__light-picture"
      />
      <Link to={`/toy/${toy.id}`} className="cost-button">
        {toy.price.toLocaleString("ru-RU")} ₽
      </Link>
    </div>
  );
}
