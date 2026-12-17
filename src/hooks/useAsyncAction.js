import { useCallback, useState } from 'react';

// 저장/삭제처럼 "버튼을 눌렀을 때 실행되는 비동기 작업"의 pending / error 상태를 한곳에서 관리합니다.
// run() 은 { ok, data } 를 돌려주므로, 호출하는 쪽은 성공했을 때만 이동/알림을 처리하면 됩니다.
export function useAsyncAction(action) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');

  const run = useCallback(
    async (...args) => {
      setPending(true);
      setError('');
      try {
        const data = await action(...args);
        return { ok: true, data };
      } catch (e) {
        setError(e?.message || '요청에 실패했습니다. 다시 시도하세요.');
        return { ok: false, data: null };
      } finally {
        setPending(false);
      }
    },
    [action]
  );

  const clearError = useCallback(() => setError(''), []);

  return { run, pending, error, clearError };
}
