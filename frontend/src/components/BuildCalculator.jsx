import { useState } from 'react';
import { calcBudget, calcComponents } from '../api';

export default function BuildCalculator() {
  const [budgetData, setBudgetData] = useState({ budget: 130000, task: 'gaming' });
  const [compData, setCompData] = useState({ cpuPrice: 25000, gpuPrice: 62000, ramPrice: 12000, ssdPrice: 9000, buildService: 5000, delivery: 1500, discount: 0 });
  const [resultA, setResultA] = useState(null);
  const [resultB, setResultB] = useState(null);

  return (
    <section className="card">
      <h2>Калькулятор сборки</h2>
      <div className="grid-2">
        <div>
          <h3>По бюджету</h3>
          <label>Бюджет<input type="number" value={budgetData.budget} onChange={(e) => setBudgetData({ ...budgetData, budget: e.target.value })} /></label>
          <label>Задача<select value={budgetData.task} onChange={(e) => setBudgetData({ ...budgetData, task: e.target.value })}><option value="gaming">Игры</option><option value="render">Рендер</option></select></label>
          <button className="btn" onClick={async () => setResultA(await calcBudget(budgetData))}>Рассчитать</button>
          {resultA && <p>{resultA.message || `${resultA.cpu} + ${resultA.gpu}, итого ${resultA.total?.toLocaleString('ru-RU')} ₽`}<br />{new Date(resultA.updatedAt).toLocaleString('ru-RU')}</p>}
        </div>
        <div>
          <h3>По компонентам</h3>
          {Object.keys(compData).map((key) => <label key={key}>{key}<input type="number" value={compData[key]} onChange={(e) => setCompData({ ...compData, [key]: Number(e.target.value) })} /></label>)}
          <button className="btn" onClick={async () => setResultB(await calcComponents(compData))}>Проверить совместимость и цену</button>
          {resultB && <p>Итого: {resultB.total.toLocaleString('ru-RU')} ₽ ({resultB.status === 'estimate' ? 'предварительно' : 'актуально'})<br />{resultB.compatibility}<br />{new Date(resultB.updatedAt).toLocaleString('ru-RU')}</p>}
        </div>
      </div>
    </section>
  );
}
