import { useNavigate, useParams } from 'react-router-dom';
import Alert from '../components/Alert';
import AsyncView from '../components/AsyncView';
import CategoryBadge from '../components/CategoryBadge';
import Card from '../components/Card';
import ConfirmButton from '../components/ConfirmButton';
import LinkButton from '../components/LinkButton';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useAsyncAction } from '../hooks/useAsyncAction';
import { useLogDetail } from '../hooks/useLogDetail';
import { formatDate } from '../lib/constants';
import { deleteLog } from '../lib/logsApi';

export default function LogDetailPage() {
  const { id } = useParams(); // 주소의 :id 부분
  const navigate = useNavigate();
  const { user } = useAuth();
  const { showToast } = useToast();
  const { log, loading, error, reload } = useLogDetail(id);
  const remove = useAsyncAction(deleteLog);

  const isOwner = Boolean(user && log && user.id === log.user_id);

  async function handleDelete() {
    const result = await remove.run(log.id);
    if (result.ok) {
      showToast('일지를 삭제했습니다.');
      navigate('/logs');
    }
  }

  return (
    <div>
      <div className="page-head">
        <LinkButton to="/logs" variant="ghost">
          ← 목록으로
        </LinkButton>
      </div>

      <AsyncView
        loading={loading}
        error={error}
        isEmpty={!log}
        onRetry={reload}
        emptyMessage="해당 일지를 찾을 수 없습니다."
        emptyAction={<LinkButton to="/logs">목록으로</LinkButton>}
      >
        {log && (
          <Card as="article" className="detail">
            <div className="log-card__top">
              <CategoryBadge category={log.category} />
              <time className="muted" dateTime={log.created_at}>
                {formatDate(log.created_at)}
              </time>
            </div>
            <h1 className="detail__title">{log.title}</h1>
            <p className="detail__content">{log.content}</p>

            {remove.error && <Alert type="error">{remove.error}</Alert>}

            {isOwner && (
              <div className="detail__actions">
                <LinkButton to={`/logs/${log.id}/edit`} variant="secondary">
                  수정
                </LinkButton>
                <ConfirmButton onConfirm={handleDelete} loading={remove.pending} />
              </div>
            )}
          </Card>
        )}
      </AsyncView>
    </div>
  );
}
