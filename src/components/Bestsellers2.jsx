import { Link } from "react-router-dom";
import "./Bestsellers1.css";
import bestsellers from "../data/bestsellers.json";

export default function Bestsellers2() {
  const flower = bestsellers[1];
  return (
    <section className="bestsellers section" id="bestsellers">
      <h2 className="section__name">Бестселлеры</h2>

      <div className="bestseller__card">
        <img
          src={flower.image}
          alt={flower.name}
          className="bestseller__picture"
        />
        <div className="bestsellerInfo">
          <h3 className="bestsellerInfo__name">{flower.name}</h3>
          <h3 className="bestsellerInfo__id"> ID: {flower.id}</h3>
          <p className="bestsellerInfo__composition">
            Состав: {flower.composition}
          </p>
          <p className="bestsellerInfo__price">
            {flower.price.toLocaleString("ru-RU")} ₽
          </p>
          <p className="bestsellerInfo__description">{flower.description}</p>
        </div>
        <Link to="/bestsellers/3" className="black-button showMore">
          показать ещё
        </Link>
      </div>
    </section>
  );
}
