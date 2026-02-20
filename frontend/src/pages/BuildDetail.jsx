import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchBuild } from '../api';

export default function BuildDetail() {
  const { id } = useParams();
  const [build, setBuild] = useState(null);

  useEffect(() => {
    fetchBuild(id).then(setBuild);
  }, [id]);

  if (!build) return <p>Загрузка...</p>;

  return (
    <section className="card">
      <img src={build.image} alt={build.name} />
      <h1>{build.name}</h1>
      <p>{build.price ? `${build.price.toLocaleString('ru-RU')} ₽` : 'Оценка, цена предварительная'} · {build.availability}</p>
      <p>{build.cpu} / {build.gpu} / {build.ram} / {build.ssd}</p>
      <p>Тесты: {build.fpsInfo}</p>
      <h3>Опции апгрейда</h3>
      <ul>{build.upgrades.map((u) => <li key={u}>{u}</li>)}</ul>
      <p>Гарантия: 12 месяцев + расширенная. Доставка по РФ.</p>
      <p>FAQ: можно изменить бюджет и компоненты — инженер подготовит новый конфиг.</p>
      <button className="btn">Модифицировать под мой бюджет</button>
      <small>Обновлено: {new Date(build.updatedAt).toLocaleString('ru-RU')}</small>
    </section>
  );
}
