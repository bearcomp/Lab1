import { Link } from 'react-router-dom';
import BuildCalculator from '../components/BuildCalculator';
import QuizLead from '../components/QuizLead';

export default function Home({ data }) {
  if (!data) return <p>Загрузка...</p>;
  return (
    <>
      <section className="hero">
        <h1>Премиальные ПК BEAR COMP</h1>
        <p>Собираем производительные системы в Ростове-на-Дону с прозрачной сметой, тестами и официальной гарантией.</p>
        <div className="cta-row">
          <Link className="btn" to="/custom-build">Подобрать сборку</Link>
          <Link className="btn ghost" to="/calculator">Калькулятор сборки</Link>
          <a className="btn ghost" href="#quiz">Получить конфиг за 10 минут</a>
        </div>
      </section>
      <section className="trust grid-5">
        <div><strong>{data.trustMetrics.since}</strong><span>с</span></div>
        <div><strong>{data.trustMetrics.builtPc}</strong><span>ПК</span></div>
        <div><strong>{data.trustMetrics.reviews}</strong><span>отзывов</span></div>
        <div><strong>{data.trustMetrics.warranty}</strong><span>гарантия</span></div>
        <div><strong>{data.trustMetrics.hardware}</strong><span>комплектующие</span></div>
      </section>
      <section>
        <h2>Витрина готовых сборок</h2>
        <div className="cards">
          {data.builds.map((b) => (
            <article key={b.id} className="card">
              <img src={b.image} alt={b.name} />
              <h3>{b.name}</h3>
              <p>{b.price ? `${b.price.toLocaleString('ru-RU')} ₽` : 'Цена уточняется'} · {b.availability}</p>
              <small>Обновлено: {new Date(b.updatedAt).toLocaleString('ru-RU')}</small>
              <p>{b.cpu} · {b.gpu} · {b.ram}</p>
              <Link className="btn" to={`/catalog/${b.id}`}>Подробнее</Link>
            </article>
          ))}
        </div>
      </section>
      <section className="card"><h2>Сборка на заказ</h2><p>1) Бриф → 2) Смета и согласование → 3) Сборка и стресс‑тесты → 4) Фото/видео отчёт и официальные документы.</p></section>
      <BuildCalculator />
      <div id="quiz"><QuizLead /></div>
      <section className="card"><h2>Отзывы</h2>{data.reviews.filter((r) => r.verified).map((r) => <p key={r.id}>⭐{r.rating} {r.name}: {r.text}</p>)}<Link to="/about">Посмотреть все</Link></section>
      <section className="grid-3 card"><div><h3>Доставка</h3><p>По РФ транспортными компаниями и самовывоз в Ростове-на-Дону.</p></div><div><h3>Оплата</h3><p>Наличные, карта, безналичный расчёт для юрлиц.</p></div><div><h3>Гарантия</h3><p>12 месяцев + расширение до 5 лет через магазин.</p></div></section>
      <section className="card"><h2>Контакты</h2><p>{data.contacts.address} · {data.contacts.phone} · {data.contacts.hours}</p><a className="btn" href={`https://t.me/${data.contacts.telegram.replace('@', '')}`}>Связаться в Telegram</a></section>
    </>
  );
}
