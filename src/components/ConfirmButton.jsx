import { useEffect, useState } from 'react';
import Button from './Button';

// 한 번 누르면 "정말 삭제할까요?" 로 바뀌고, 한 번 더 눌러야 실제로 실행됩니다. (4초 뒤 자동 취소)
export default function ConfirmButton({
  label = '삭제',
  confirmLabel = '정말 삭제할까요?',
  onConfirm,
  loading = false
}) {
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    if (!armed || loading) return undefined;
    const timer = setTimeout(() => setArmed(false), 4000);
    return () => clearTimeout(timer);
  }, [armed, loading]);

  if (!armed) {
    return (
      <Button variant="ghost-danger" onClick={() => setArmed(true)}>
        {label}
      </Button>
    );
  }

  return (
    <span className="confirm-group">
      <Button variant="danger" loading={loading} onClick={onConfirm}>
        {confirmLabel}
      </Button>
      <Button variant="ghost" disabled={loading} onClick={() => setArmed(false)}>
        취소
      </Button>
    </span>
  );
}
