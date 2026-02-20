export const getBudgetRecommendation = (profiles, budget, task) => {
  const profile = profiles.find((item) => budget >= item.min && budget <= item.max && item.task === task);
  if (!profile) {
    return {
      status: 'estimate',
      message: 'Точного профиля под запрос нет. Менеджер подготовит персональную смету.',
      updatedAt: new Date().toISOString()
    };
  }
  return {
    status: 'actual',
    ...profile.result,
    total: profile.result.base,
    updatedAt: new Date().toISOString()
  };
};

export const getComponentRecommendation = ({ cpuPrice = 0, gpuPrice = 0, ramPrice = 0, ssdPrice = 0, buildService = 5000, delivery = 0, discount = 0 }) => {
  const subtotal = cpuPrice + gpuPrice + ramPrice + ssdPrice;
  const total = subtotal + buildService + delivery - discount;
  return {
    subtotal,
    buildService,
    delivery,
    discount,
    total,
    compatibility: 'Совместимость не выявила критических конфликтов. Рекомендуем финальную проверку инженером.',
    status: 'estimate',
    updatedAt: new Date().toISOString()
  };
};

export const matchQuiz = (rules, builds, answers) => {
  const matched = rules
    .filter((rule) => Object.entries(rule.conditions).every(([key, value]) => answers[key] === value))
    .flatMap((rule) => {
      const options = builds.filter((build) => rule.buildIds.includes(build.id)).slice(0, 3);
      return options.map((option) => ({
        ...option,
        reason: rule.reason
      }));
    })
    .slice(0, 3);

  if (!matched.length) {
    return {
      status: 'estimate',
      message: 'Точных совпадений пока нет, подготовим конфиг вручную за 10 минут.',
      updatedAt: new Date().toISOString(),
      recommendations: []
    };
  }

  return {
    status: 'actual',
    updatedAt: new Date().toISOString(),
    recommendations: matched
  };
};
