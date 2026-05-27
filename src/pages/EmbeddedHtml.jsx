import MeetupBack from '../components/MeetupBack';
import './EmbeddedHtml.css';

/**
 * Встраивает исходные HTML-тренажёры без изменений (iframe),
 * чтобы сохранить намеренные особенности поведения для митапа.
 */
export default function EmbeddedHtml({ src, title }) {
  return (
    <div className="embed-root">
      <header className="embed-header">
        <MeetupBack />
      </header>
      <iframe className="embed-frame" title={title} src={src} />
    </div>
  );
}
