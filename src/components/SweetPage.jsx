import { useParams, Link } from "react-router-dom";
import sweets from "../data/sweets.json";
import "./FlowerPage.css";

export default function SweetPage() {
  const { id } = useParams(); // берём id из URL: /flower/101 → id = "101"

  // Ищем букет во всех трёх базах
  const allSweets = [...sweets];
  const sweet = allSweets.find((f) => f.id === id);

  // Если букет не найден — показываем сообщение
  if (!sweet) {
    return (
      <div className="flower-page">
        <h2>Сладость не найдена</h2>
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
          src={`/${sweet.image}`}
          alt={sweet.name}
          className="flowers__picture"
        />
        <div className="byketInfo">
          <h3 className="byketInfo__name">{sweet.name}</h3>

          <div className="byketInfo__DopInfo">
            <span
              className={`stock-status ${
                sweet.inStock ? "stock-status--in" : "stock-status--out"
              }`}
            >
              {sweet.inStock ? "✓ В наличии" : "✕ Нет в наличии"}
            </span>
            <h3 className="byketInfo__id">ID:{sweet.id}</h3>
          </div>

          <p className="byketInfo__composition"> {sweet.composition}</p>
          <p className="byketInfo__sweetPrice">
            {sweet.price.toLocaleString("ru-RU")} ₽
          </p>

          <Link to="/#catalog" className="black-button">
            ← Назад в каталог
          </Link>
        </div>
      </div>
    </div>
  );
}
