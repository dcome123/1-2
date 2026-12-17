import { useNavigate } from 'react-router-dom';
import LogForm from '../components/LogForm';
import { useToast } from '../context/ToastContext';
import { useAsyncAction } from '../hooks/useAsyncAction';
import { createLog } from '../lib/logsApi';

export default function LogNewPage() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const save = useAsyncAction(createLog);

  // 제출 → (pending) → 성공하면 알림 + 상세 화면으로 이동 / 실패하면 폼 위에 오류 표시
  async function handleSubmit(values) {
    const result = await save.run(values);
    if (result.ok) {
      showToast('일지를 저장했습니다.');
      navigate(`/logs/${result.data.id}`);
    }
  }

  return (
    <div>
      <div className="page-head">
        <h1 className="page-title">새 일지</h1>
      </div>
      <LogForm
        onSubmit={handleSubmit}
        submitLabel="저장하기"
        submitting={save.pending}
        submitError={save.error}
      />
    </div>
  );
}
