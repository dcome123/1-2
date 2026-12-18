import { Link } from 'react-router-dom';
import Card from '../components/Card';
import LinkButton from '../components/LinkButton';

const FEATURES = [
  { icon: '✍️', title: '기록', to: '/logs/new', text: '오늘 배운 것을 제목·분류·내용으로 남겨요.' },
  { icon: '🔎', title: '돌아보기', to: '/logs', text: '분류별로 모아 보고, 상세 화면에서 다시 읽어요.' },
  { icon: '🛠️', title: '고치기', to: '/profile', text: '틀린 내용은 수정하고, 필요 없으면 삭제해요.' }
];

export default function HomePage() {
  return (
    <div>
      <section className="hero">
        <p className="hero__eyebrow">React 학습 일지</p>
        <h1 className="hero__title">배운 것을 남기면,<br />내일의 내가 편해져요</h1>
        <p className="hero__text">버튼을 눌러 화면을 넘겨 보세요. 화면이 스르륵 바뀝니다.</p>
        <div className="hero__actions">
          <LinkButton to="/logs">일지 보러 가기</LinkButton>
          <LinkButton to="/logs/new" variant="secondary">
            새 일지 쓰기
          </LinkButton>
        </div>
      </section>

      <section className="feature-grid" aria-label="주요 기능">
        {FEATURES.map((feature, index) => (
          <Card
            as={Link}
            to={feature.to}
            key={feature.title}
            className="feature card--interactive"
            style={{ '--i': index + 2 }}
          >
            <div className="feature__icon" aria-hidden="true">
              {feature.icon}
            </div>
            <h2 className="feature__title">{feature.title}</h2>
            <p className="muted">{feature.text}</p>
          </Card>
        ))}
      </section>
    </div>
  );
}
