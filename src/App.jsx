import { Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import EmbeddedHtml from './pages/EmbeddedHtml';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route
        path="/pairwise"
        element={
          <EmbeddedHtml
            src="/meetup/pairwise.html"
            title="Попарное тестирование"
          />
        }
      />
      <Route
        path="/decision-table"
        element={
          <EmbeddedHtml
            src="/meetup/decision-table.html"
            title="Таблица принятия решений"
          />
        }
      />
      <Route
        path="/equivalence"
        element={
          <EmbeddedHtml
            src="/meetup/equivalence.html"
            title="ЭК иГР значения"
          />
        }
      />
      <Route
        path="/requirements"
        element={
          <EmbeddedHtml
            src="/meetup/requirements.html"
            title="Анализ требований"
          />
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
