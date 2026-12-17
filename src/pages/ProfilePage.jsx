import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import Alert from '../components/Alert';
import AsyncView from '../components/AsyncView';
import Button from '../components/Button';
import Card from '../components/Card';
import LinkButton from '../components/LinkButton';
import LogList from '../components/LogList';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useAsyncAction } from '../hooks/useAsyncAction';
import { useLogs } from '../hooks/useLogs';
import { formatDate } from '../lib/constants';

export default function ProfilePage() {
  const { user, signOut } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const { logs, loading, error, reload } = useLogs();
  const logout = useAsyncAction(signOut);

  const myLogs = useMemo(() => logs.filter((log) => log.user_id === user?.id), [logs, user]);

  async function handleLogout() {
    const result = await logout.run();
    if (result.ok) {
      showToast('로그아웃했습니다.');
      navigate('/');
    }
  }

  return (
    <div>
      <div className="page-head">
        <h1 className="page-title">프로필</h1>
      </div>

      <Card className="profile">
        <div>
          <p className="muted">이메일</p>
          <p className="profile__email">{user?.email}</p>
          <p className="muted">가입일 {formatDate(user?.created_at)}</p>
        </div>
        <Button variant="secondary" loading={logout.pending} onClick={handleLogout}>
          로그아웃
        </Button>
      </Card>
      {logout.error && <Alert type="error">{logout.error}</Alert>}

      <h2 className="section-title">내가 쓴 일지 {!loading && !error && `(${myLogs.length})`}</h2>
      <AsyncView
        loading={loading}
        error={error}
        isEmpty={myLogs.length === 0}
        onRetry={reload}
        emptyMessage="아직 쓴 일지가 없습니다."
        emptyAction={<LinkButton to="/logs/new">첫 일지 쓰기</LinkButton>}
      >
        <LogList logs={myLogs} />
      </AsyncView>
    </div>
  );
}
