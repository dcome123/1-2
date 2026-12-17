import { useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import AsyncView from '../components/AsyncView';
import LinkButton from '../components/LinkButton';
import LogForm from '../components/LogForm';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useAsyncAction } from '../hooks/useAsyncAction';
import { useLogDetail } from '../hooks/useLogDetail';
import { updateLog } from '../lib/logsApi';

export default function LogEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { showToast } = useToast();
  const { log, loading, error, reload } = useLogDetail(id);

  // updateLog 는 (id, values) 를 받으므로, 이 페이지의 id 를 미리 묶어 둡니다.
  const update = useAsyncAction(useCallback((values) => updateLog(id, values), [id]));

  const isOwner = Boolean(user && log && user.id === log.user_id);

  async function handleSubmit(values) {
    const result = await update.run(values);
    if (result.ok) {
      showToast('일지를 수정했습니다.');
      navigate(`/logs/${id}`);
    }
  }

  return (
    <div>
      <div className="page-head">
        <h1 className="page-title">일지 수정</h1>
      </div>

      <AsyncView
        loading={loading}
        error={error}
        isEmpty={!log || !isOwner}
        onRetry={reload}
        emptyMessage={log && !isOwner ? '본인이 쓴 일지만 수정할 수 있습니다.' : '해당 일지를 찾을 수 없습니다.'}
        emptyAction={<LinkButton to="/logs">목록으로</LinkButton>}
      >
        {log && (
          <LogForm
            initialValues={{ title: log.title, content: log.content, category: log.category }}
            onSubmit={handleSubmit}
            submitLabel="수정 저장"
            submitting={update.pending}
            submitError={update.error}
          />
        )}
      </AsyncView>
    </div>
  );
}
