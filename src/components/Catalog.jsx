import { useState } from "react";
import FlowerCard from "./FlowerCard";
import SweetCard from "./SweetCard";
import CardCard from "./CardCard";
import ToyCard from "./ToyCard";
import lightFlowers from "../data/lightFlowers.json";
import brightFlowers from "../data/brightFlowers.json";
import unusealFlowers from "../data/unusealFlowers.json";
import sweets from "../data/sweets.json";
import cards from "../data/cards.json";
import toys from "../data/toys.json";

export default function Catalog() {
  const [activeTab, setActiveTab] = useState("bouquets"); // "bouquets" | "sets"

  return (
    <section className="catalog section" id="catalog">
      <h2 className="section__name">Каталог</h2>

      {/* ─── Переключатель ─── */}
      <div className="catalog__tabs">
        <button
          type="button"
          className={`catalog__tab ${
            activeTab === "bouquets" ? "catalog__tab--active" : ""
          }`}
          onClick={() => setActiveTab("bouquets")}
        >
          Букеты
        </button>
        <button
          type="button"
          className={`catalog__tab ${
            activeTab === "sets" ? "catalog__tab--active" : ""
          }`}
          onClick={() => setActiveTab("sets")}
        >
          Подарки
        </button>
      </div>

      {/* ─── Букеты ─── */}
      {activeTab === "bouquets" && (
        <>
          <h3 className="catalogFlowerName">Светлые</h3>
          <div className="light">
            {lightFlowers.map((flower) => (
              <FlowerCard key={flower.id} flower={flower} />
            ))}
          </div>

          <h3 className="catalogFlowerName">Яркие</h3>
          <div className="bright">
            {brightFlowers.map((flower) => (
              <FlowerCard key={flower.id} flower={flower} />
            ))}
          </div>

          <h3 className="catalogFlowerName">Необычные</h3>
          <div className="unuseal">
            {unusealFlowers.map((flower) => (
              <FlowerCard key={flower.id} flower={flower} />
            ))}
          </div>
        </>
      )}

      {/* ─── Подарочные наборы ─── */}
      {activeTab === "sets" && (
        <>
          <h3 className="catalogFlowerName">Сладости</h3>
          <div className="light">
            {sweets.map((sweet) => (
              <SweetCard key={sweet.id} sweet={sweet} />
            ))}
          </div>

          <h3 className="catalogFlowerName">Открытки</h3>
          <div className="light">
            {cards.map((card) => (
              <CardCard key={card.id} card={card} />
            ))}
          </div>

          <h3 className="catalogFlowerName">Мягкие игрушки</h3>
          <div className="light">
            {toys.map((toy) => (
              <ToyCard key={toy.id} toy={toy} />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
