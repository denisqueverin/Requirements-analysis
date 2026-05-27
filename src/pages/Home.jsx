import { Link } from 'react-router-dom';
import './Home.css';

const SECTIONS = [
  {
    title: 'Попарное тестирование',
    description: 'Тренажёр ручного попарного тестирования и проверки покрытия пар.',
    to: '/pairwise',
    emoji: '🧩',
  },
  {
    title: 'Таблица принятия решений',
    description: 'Расчёт скидки по правилам — заполните таблицу решений.',
    to: '/decision-table',
    emoji: '🧠',
  },
  {
    title: 'ЭК иГР значения',
    description: 'Классы эквивалентности и граничные значения на примере поля «Возраст».',
    to: '/equivalence',
    emoji: '🎯',
  },
  {
    title: 'Анализ требований',
    description: 'Найдите серые зоны в формулировках бонусной программы.',
    to: '/requirements',
    emoji: '🔍',
  },
];

export default function Home() {
  return (
    <div className="home-root">
      <div className="home-shell">
        <header className="home-header">
          <h1 className="home-title">Куда вы хотите перейти в рамках митапа?</h1>
        </header>

        <div className="home-intro">
          Выберите раздел — откроется интерактивный тренажёр из материалов встречи.
        </div>

        <div className="home-grid">
          {SECTIONS.map((s) => (
            <Link key={s.to} to={s.to} className="home-card">
              <span className="home-card-emoji" aria-hidden>
                {s.emoji}
              </span>
              <h2 className="home-card-title">{s.title}</h2>
              <p className="home-card-desc">{s.description}</p>
              <span className="home-card-cta">Перейти к тренажёру</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
