import { Link } from 'react-router-dom';

// 버튼처럼 보이지만 라우트 이동을 하는 링크. 페이지 전환 애니메이션은 PageTransition 이 맡습니다.
export default function LinkButton({ to, variant = 'primary', children, ...rest }) {
  return (
    <Link to={to} className={`btn btn--${variant}`} {...rest}>
      <span>{children}</span>
    </Link>
  );
}
