import { useState } from 'react';
import { sendQuizLead } from '../api';

const baseAnswers = { budget: '120000', task: 'gaming', resolution: '2K', monitor: 'есть', brand: 'nvidia', quiet: 'важно', city: 'Ростов-на-Дону', deadline: '7 дней' };

export default function QuizLead() {
  const [answers, setAnswers] = useState(baseAnswers);
  const [contact, setContact] = useState('');
  const [consent, setConsent] = useState(false);
  const [result, setResult] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    const data = await sendQuizLead({ answers, contact, consent, honeypot: '' });
    setResult(data);
  };

  return (
    <section className="card">
      <h2>Квиз: конфиг за 10 минут</h2>
      <form onSubmit={submit} className="grid-2">
        <label>Бюджет<input value={answers.budget} onChange={(e) => setAnswers({ ...answers, budget: e.target.value })} /></label>
        <label>Задача<select value={answers.task} onChange={(e) => setAnswers({ ...answers, task: e.target.value })}><option value="gaming">Игры</option><option value="render">Рендер</option></select></label>
        <label>Разрешение<select value={answers.resolution} onChange={(e) => setAnswers({ ...answers, resolution: e.target.value })}><option>2K</option><option>4K</option></select></label>
        <label>Монитор<select value={answers.monitor} onChange={(e) => setAnswers({ ...answers, monitor: e.target.value })}><option>есть</option><option>нужен</option></select></label>
        <label>Бренд GPU<select value={answers.brand} onChange={(e) => setAnswers({ ...answers, brand: e.target.value })}><option value="nvidia">NVIDIA</option><option value="amd">AMD</option></select></label>
        <label>Тишина/дизайн<select value={answers.quiet} onChange={(e) => setAnswers({ ...answers, quiet: e.target.value })}><option>важно</option><option>не важно</option></select></label>
        <label>Город<input value={answers.city} onChange={(e) => setAnswers({ ...answers, city: e.target.value })} /></label>
        <label>Срок<input value={answers.deadline} onChange={(e) => setAnswers({ ...answers, deadline: e.target.value })} /></label>
        <label className="full">Контакт (телефон/Telegram)<input required value={contact} onChange={(e) => setContact(e.target.value)} /></label>
        <label className="full checkbox"><input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />Согласен на обработку персональных данных</label>
        <button className="btn">Получить варианты</button>
      </form>
      {result && (
        <div className="result">
          <p>Статус: {result.status === 'actual' ? 'Актуальные рекомендации' : 'Предварительный результат'}</p>
          {result.recommendations?.map((r) => <p key={r.id}>{r.name}: {r.price ? `${r.price.toLocaleString('ru-RU')} ₽` : 'Цена уточняется'} — {r.reason}</p>)}
          {result.message && <p>{result.message}</p>}
          <small>Обновлено: {new Date(result.updatedAt).toLocaleString('ru-RU')}</small>
        </div>
      )}
    </section>
  );
}
