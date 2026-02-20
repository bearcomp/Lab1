import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchCatalog } from '../api';

export default function Catalog() {
  const [filters, setFilters] = useState({});
  const [data, setData] = useState({ items: [] });

  useEffect(() => {
    fetchCatalog(filters).then(setData);
  }, [filters]);

  return (
    <section>
      <h1>Каталог готовых ПК</h1>
      <div className="filters">
        <select onChange={(e) => setFilters({ ...filters, budget: e.target.value || undefined })}><option value="">Бюджет</option><option value="middle">Средний</option><option value="high">Высокий</option></select>
        <select onChange={(e) => setFilters({ ...filters, task: e.target.value || undefined })}><option value="">Задача</option><option value="gaming">Игры</option><option value="render">Рендер</option></select>
        <select onChange={(e) => setFilters({ ...filters, resolution: e.target.value || undefined })}><option value="">Разрешение</option><option>2K</option><option>4K</option></select>
        <select onChange={(e) => setFilters({ ...filters, gpuBrand: e.target.value || undefined })}><option value="">GPU</option><option>NVIDIA</option><option>AMD</option></select>
      </div>
      <div className="cards">
        {data.items.map((item) => <article key={item.id} className="card"><h3>{item.name}</h3><p>{item.price ? `${item.price.toLocaleString('ru-RU')} ₽` : 'Цена уточняется'}</p><p>{item.leadTime}</p><small>Обновлено: {new Date(item.updatedAt).toLocaleString('ru-RU')}</small><Link className="btn" to={`/catalog/${item.id}`}>Карточка</Link></article>)}
      </div>
    </section>
  );
}
