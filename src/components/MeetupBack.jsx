import { Link } from 'react-router-dom';
import './MeetupBack.css';

export default function MeetupBack() {
  return (
    <div className="meetup-back">
      <Link to="/" className="meetup-back-link">
        ← Куда вы хотите перейти в рамках митапа?
      </Link>
    </div>
  );
}
