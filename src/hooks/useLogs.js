import { useCallback, useEffect, useState } from 'react';
import { listLogs } from '../lib/logsApi';

// 목록 조회 흐름: 마운트 → 요청 → loading/error/logs 상태 갱신.
// reload() 를 부르면 reloadKey 가 바뀌어 useEffect 가 다시 실행됩니다.
export function useLogs() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let cancelled = false; // 화면을 떠난 뒤 늦게 도착한 응답으로 상태를 바꾸지 않기 위한 표시
    setLoading(true);
    setError('');

    listLogs()
      .then((data) => {
        if (!cancelled) setLogs(data ?? []);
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
  }, [reloadKey]);

  const reload = useCallback(() => setReloadKey((k) => k + 1), []);

  return { logs, loading, error, reload };
}
