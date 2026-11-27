// src/components/Services.jsx
export default function Services() {
  return (
    <section className="dopYslygi section" id="dopYslygi">
      <h2 className="section__name">Дополнительные услуги</h2>

      <div className="yslygi">
        <div className="yslyga">
          <img
            src="/images/dopYslygi/sertificate.jpg"
            alt="Подарочные сертификаты"
          />
          <h3 className="yslyga__name">Подарочные сертификаты</h3>
        </div>

        <div className="yslyga">
          <img src="/images/dopYslygi/byPhoto.jpg" alt="Букет по фото" />
          <h3 className="yslyga__name">Букет по фото</h3>
        </div>

        <div className="yslyga">
          <img src="/images/dopYslygi/merrying.jpg" alt="Свадебные букеты" />
          <a
            href="/wedding"
            className="yslyga__name catalogFlowerName yslyga_wedding"
          >
            Свадебные букеты
          </a>
        </div>

        <div className="yslyga">
          <img src="/images/dopYslygi/predzacaz.jpg" alt="Предзаказ на дату" />
          <h3 className="yslyga__name">Предзаказ на дату</h3>
        </div>
      </div>

      <div className="yslygi__description">
        <p>Все дополнительные услуги уточняются и оформляются по телефону.</p>
        <p>Мы поможем подобрать идеальный вариант!</p>
        <p>
          Звоните: <span className="phone">+7 (777) 777-75-57</span>
        </p>
      </div>
    </section>
  );
}
