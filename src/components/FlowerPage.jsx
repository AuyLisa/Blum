import { useParams, Link } from "react-router-dom";
import lightFlowers from "../data/lightFlowers.json";
import brightFlowers from "../data/brightFlowers.json";
import unusealFlowers from "../data/unusealFlowers.json";
import marryFlowers from "../data/marryFlowers.json";
import "./FlowerPage.css";

export default function FlowerPage() {
  const { id } = useParams(); // берём id из URL: /flower/101 → id = "101"

  // Ищем букет во всех трёх базах
  const allFlowers = [
    ...lightFlowers,
    ...brightFlowers,
    ...unusealFlowers,
    ...marryFlowers,
  ];
  const flower = allFlowers.find((f) => f.id === id);

  // Если букет не найден — показываем сообщение
  if (!flower) {
    return (
      <div className="flower-page">
        <h2>Букет не найден</h2>
        <Link to="/" className="back-button">
          ← На главную
        </Link>
      </div>
    );
  }

  return (
    <div className="flower-page">
      <div className="flowers__card">
        <img
          src={`/${flower.image}`}
          alt={flower.name}
          className="flowers__picture"
        />
        <div className="byketInfo">
          <h3 className="byketInfo__name">{flower.name}</h3>

          <div className="byketInfo__DopInfo">
            <span
              className={`stock-status ${
                flower.inStock ? "stock-status--in" : "stock-status--out"
              }`}
            >
              {flower.inStock ? "✓ В наличии" : "✕ Нет в наличии"}
            </span>
            <h3 className="byketInfo__id">ID:{flower.id}</h3>
          </div>

          <p className="byketInfo__composition">Состав: {flower.composition}</p>
          <p className="byketInfo__price">
            {flower.price.toLocaleString("ru-RU")} ₽
          </p>
          {flower.description && (
            <p className="byketInfo__description">{flower.description}</p>
          )}

          <p>Упаковка на выбор</p>
          <div class="packing">
            <div class="packing__section">
              <img
                src="/images/packing/lenta.jpg"
                alt="Букет с лентой"
                className="packing__photo"
              />
              <p>лента</p>
              <p>0 ₽</p>
            </div>
            <div class="packing__section">
              <img
                src="/images/packing/plenka.jpg"
                alt="Букет в пленке"
                className="packing__photo"
              />
              <p>пленка</p>
              <p>+199 ₽</p>
            </div>
            <div class="packing__section">
              <img
                src="/images/packing/craft.jpg"
                alt="Букет в крафтовой упаковке"
                className="packing__photo"
              />
              <p>крафт</p>
              <p>+299 ₽</p>
            </div>
          </div>
          <Link to="/#catalog" className="black-button">
            ← Назад в каталог
          </Link>
        </div>
      </div>
    </div>
  );
}
