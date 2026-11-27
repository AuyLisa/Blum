import { Link } from "react-router-dom";
import marryFlowers from "../data/marryFlowers.json";
import "./WeddingPage.css";

export default function WeddingPage() {
  return (
    <section className="wedding section" id="wedding">
      <h2 className="section__name">Свадебные букеты</h2>
      <div className="wedding__gallery__grid">
        {marryFlowers.map((flower) => (
          <div className="weddingCard" key={flower.id}>
            <img
              src={`/${flower.image}`}
              alt={flower.name}
              className="marryFlower"
            />
            <Link to={`/flower/${flower.id}`} className="cost-button">
              {flower.price.toLocaleString("ru-RU")} ₽
            </Link>
          </div>
        ))}
      </div>
      <Link to="/#services" className="black-button">
        ← Назад к услугам
      </Link>
    </section>
  );
}
