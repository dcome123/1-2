import { useMemo, useState } from 'react';
import AsyncView from '../components/AsyncView';
import CategoryFilter, { ALL } from '../components/CategoryFilter';
import LinkButton from '../components/LinkButton';
import LogList from '../components/LogList';
import { useLogs } from '../hooks/useLogs';

export default function LogsPage() {
  const { logs, loading, error, reload } = useLogs();
  const [category, setCategory] = useState(ALL); // 필터 상태: 바뀌면 아래 목록이 다시 그려집니다.

  const filtered = useMemo(
    () => (category === ALL ? logs : logs.filter((log) => log.category === category)),
    [logs, category]
  );

  const emptyMessage =
    logs.length > 0 ? '이 분류에는 아직 일지가 없습니다.' : '표시할 데이터가 없습니다.';

  return (
    <div>
      <div className="page-head">
        <div>
          <h1 className="page-title">일지</h1>
          <p className="muted">모두가 읽을 수 있고, 로그인하면 내 일지를 쓸 수 있어요.</p>
        </div>
        <LinkButton to="/logs/new">+ 새 일지</LinkButton>
      </div>

      <CategoryFilter value={category} onChange={setCategory} />

      <AsyncView
        loading={loading}
        error={error}
        isEmpty={filtered.length === 0}
        onRetry={reload}
        emptyMessage={emptyMessage}
        emptyAction={<LinkButton to="/logs/new">첫 일지 쓰기</LinkButton>}
      >
        {/* key 가 바뀌면 목록이 새로 마운트되어 카드가 다시 차례로 나타납니다. */}
        <LogList key={category} logs={filtered} />
      </AsyncView>
    </div>
  );
}
