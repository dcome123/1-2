import { useCallback, useEffect, useState } from 'react';
import { getLog } from '../lib/logsApi';

// 상세 조회 흐름: 라우트 파라미터 id 가 바뀔 때마다 다시 요청합니다. (의존성 배열에 id)
// log 가 null 이고 error 도 없으면 "해당 id 의 일지가 없음" 입니다.
export function useLogDetail(id) {
  const isValidId = /^\d+$/.test(String(id)); // bigint 컬럼에 숫자가 아닌 값을 보내 DB 오류가 나는 것을 막습니다.
  const [log, setLog] = useState(null);
  const [loading, setLoading] = useState(isValidId);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    if (!isValidId) {
      setLog(null);
      setError('');
      setLoading(false);
      return undefined;
    }

    let cancelled = false;
    setLog(null);
    setLoading(true);
    setError('');

    getLog(id)
      .then((data) => {
        if (!cancelled) setLog(data ?? null);
      })
      .catch((e) => {
        if (!cancelled) setError(e?.message || '요청에 실패했습니다. 다시 시도하세요.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [id, isValidId, reloadKey]);

  const reload = useCallback(() => setReloadKey((k) => k + 1), []);

  return { log, loading, error, reload };
}
