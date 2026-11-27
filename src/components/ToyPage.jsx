import { useParams, Link } from "react-router-dom";
import toys from "../data/toys.json";
import "./FlowerPage.css";

export default function SweetPage() {
  const { id } = useParams(); // берём id из URL: /flower/101 → id = "101"

  const allToys = [...toys];
  const toy = allToys.find((f) => f.id === id);

  // Если букет не найден — показываем сообщение
  if (!toy) {
    return (
      <div className="flower-page">
        <h2>Игрушка не найдена</h2>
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
          src={`/${toy.image}`}
          alt={toy.name}
          className="flowers__picture"
        />
        <div className="byketInfo">
          <h3 className="byketInfo__name">{toy.name}</h3>

          <div className="byketInfo__DopInfo">
            <span
              className={`stock-status ${
                toy.inStock ? "stock-status--in" : "stock-status--out"
              }`}
            >
              {toy.inStock ? "✓ В наличии" : "✕ Нет в наличии"}
            </span>
            <h3 className="byketInfo__id">ID:{toy.id}</h3>
          </div>

          <p className="byketInfo__price">
            {toy.price.toLocaleString("ru-RU")} ₽
          </p>

          <Link to="/#catalog" className="black-button">
            ← Назад в каталог
          </Link>
        </div>
      </div>
    </div>
  );
}
