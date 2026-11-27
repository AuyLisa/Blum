import { useParams, Link } from "react-router-dom";
import cards from "../data/cards.json";
import "./FlowerPage.css";

export default function SweetPage() {
  const { id } = useParams(); // берём id из URL: /flower/101 → id = "101"

  // Ищем букет во всех трёх базах
  const allCards = [...cards];
  const card = allCards.find((f) => f.id === id);

  // Если букет не найден — показываем сообщение
  if (!card) {
    return (
      <div className="flower-page">
        <h2>Открытка не найдена</h2>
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
          src={`/${card.image}`}
          alt={card.name}
          className="flowers__picture"
        />
        <div className="byketInfo">
          <h3 className="byketInfo__name">{card.name}</h3>

          <div className="byketInfo__DopInfo">
            <span
              className={`stock-status ${
                card.inStock ? "stock-status--in" : "stock-status--out"
              }`}
            >
              {card.inStock ? "✓ В наличии" : "✕ Нет в наличии"}
            </span>
            <h3 className="byketInfo__id">ID:{card.id}</h3>
          </div>

          <p className="byketInfo__price">
            {card.price.toLocaleString("ru-RU")} ₽
          </p>

          <Link to="/#catalog" className="black-button">
            ← Назад в каталог
          </Link>
        </div>
      </div>
    </div>
  );
}
