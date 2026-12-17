import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import LinkButton from './LinkButton';

function navClass({ isActive }) {
  return isActive ? 'nav-link is-active' : 'nav-link';
}

export default function Header() {
  const { user } = useAuth();

  return (
    <header className="header">
      <div className="header__inner">
        <Link to="/" className="brand">
          <span aria-hidden="true">📓</span> 학습 일지
        </Link>
        <nav className="nav" aria-label="주요 메뉴">
          <NavLink to="/" end className={navClass}>
            홈
          </NavLink>
          <NavLink to="/logs" end className={navClass}>
            일지
          </NavLink>
          {user ? (
            <NavLink to="/profile" className={navClass}>
              프로필
            </NavLink>
          ) : (
            <NavLink to="/login" className={navClass}>
              로그인
            </NavLink>
          )}
          <LinkButton to="/logs/new">+ 새 일지</LinkButton>
        </nav>
      </div>
    </header>
  );
}
