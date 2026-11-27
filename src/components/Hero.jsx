// src/components/Hero.jsx
export default function Hero() {
  const scrollToCatalog = () => {
    const catalog = document.querySelector("#catalog");
    if (catalog) {
      catalog.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="helloPart section" id="helloPart">
      <div className="main__wrapper">
        <img
          src="/images/basic/main-mobile.jpg"
          alt="букет"
          className="main__picture"
        />
        <div className="main__overlay">
          <div className="main__text">
            <h2>Мы верим, что любовь говорит на языке цветов</h2>
            <h2>Дарите эти мгновения себе и тем, кто дорог сердцу</h2>
          </div>
          <button
            className="black-button choose-button"
            onClick={scrollToCatalog}
          >
            Подобрать букет
          </button>
        </div>
      </div>
    </section>
  );
}
