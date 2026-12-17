import { Link } from 'react-router-dom';
import { formatDate } from '../lib/constants';
import CategoryBadge from './CategoryBadge';

// 목록의 카드 한 장. index 로 등장 시점을 조금씩 늦춰 "스르륵" 차례로 나타나게 합니다.
export default function LogCard({ log, index = 0 }) {
  return (
    <Link
      to={`/logs/${log.id}`}
      className="card card--interactive log-card"
      style={{ '--i': Math.min(index, 8) }}
    >
      <div className="log-card__top">
        <CategoryBadge category={log.category} />
        <time className="muted" dateTime={log.created_at}>
          {formatDate(log.created_at)}
        </time>
      </div>
      <h3 className="log-card__title">{log.title}</h3>
      <p className="log-card__excerpt">{log.content}</p>
    </Link>
  );
}
