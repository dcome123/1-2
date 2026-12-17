import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Loading from './Loading';

// 로그인한 사용자만 볼 수 있는 화면을 감쌉니다. 로그인하지 않았으면 /login 으로 보내고,
// 로그인 후 원래 가려던 주소로 돌아올 수 있도록 from 을 state 로 넘깁니다.
export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <Loading label="로그인 상태를 확인하는 중..." />;
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  return children;
}
