import EmptyState from './EmptyState';
import ErrorState from './ErrorState';
import Loading from './Loading';

// 로딩 → 에러 → 빈 상태 → 정상 순서로 화면을 고르는 공통 틀.
// 모든 페이지가 같은 순서·같은 모양으로 상태를 보여 주도록 이 컴포넌트만 거칩니다.
export default function AsyncView({
  loading,
  error,
  isEmpty = false,
  onRetry,
  emptyMessage,
  emptyAction,
  children
}) {
  if (loading) return <Loading />;
  if (error) return <ErrorState message={error} onRetry={onRetry} />;
  if (isEmpty) return <EmptyState message={emptyMessage} action={emptyAction} />;
  return children;
}
