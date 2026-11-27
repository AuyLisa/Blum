// src/components/Contacts.jsx
export default function Contacts() {
  return (
    <section className="contacts section" id="contacts">
      <h2 className="section__name section__contacts-name">
        Контактные данные
      </h2>
      <img
        src="/images/contacts/map.jpg"
        alt="наш магазин на карте"
        className="contacts__picture"
      />

      <div className="contacts">
        <h3 className="contacts__text place__info">Адрес:</h3>
        <h3 className="contacts__text">Москва, Фиолетовый проспект, дом 2</h3>

        <h3 className="contacts__text place__info">Время работы:</h3>
        <h3 className="contacts__text">Круглосуточно, 24/7</h3>
        <h3 className="contacts__text">Без выходных</h3>

        <h3 className="contacts__text place__info">
          Сделать заказ/Остались вопросы:
        </h3>
        <h3 className="contacts__text">+7 (777) 777-75-57</h3>

        <h3 className="contacts__text place__info">
          Пожелания/Сотрудничество:
        </h3>
        <h3 className="contacts__text">buyflowersBlum@gmail.com</h3>
      </div>
    </section>
  );
}
