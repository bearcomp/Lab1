import { useState } from 'react';
import { getAdminData, saveAdminData } from '../api';

export default function Admin() {
  const [token, setToken] = useState('');
  const [blob, setBlob] = useState('');
  const [msg, setMsg] = useState('');

  const load = async () => {
    const data = await getAdminData(token);
    setBlob(JSON.stringify(data, null, 2));
  };

  const save = async () => {
    try {
      const parsed = JSON.parse(blob);
      await saveAdminData(token, parsed);
      setMsg('Сохранено');
    } catch {
      setMsg('Ошибка JSON/авторизации');
    }
  };

  return (
    <section className="card">
      <h1>Админ-панель данных</h1>
      <p>Редактируйте цены, наличие, отзывы, контакты, офферы и правила квиза. Все изменения сразу влияют на сайт.</p>
      <input placeholder="ADMIN_TOKEN" value={token} onChange={(e) => setToken(e.target.value)} />
      <div className="cta-row"><button className="btn" onClick={load}>Загрузить</button><button className="btn" onClick={save}>Сохранить</button></div>
      <textarea rows="24" value={blob} onChange={(e) => setBlob(e.target.value)} />
      <p>{msg}</p>
      <ul>
        <li>Чеклист: добавьте сборку в массив builds.</li>
        <li>Обновите updatedAt у изменённых цен и наличия.</li>
        <li>Проверьте quizRules и calculatorProfiles после акции.</li>
      </ul>
    </section>
  );
}
