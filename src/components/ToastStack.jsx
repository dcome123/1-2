// 화면 아래에 잠깐 떴다 사라지는 알림 목록. 상태는 ToastContext 가 쥐고 있고, 여기서는 그리기만 합니다.
export default function ToastStack({ toasts, onDismiss }) {
  return (
    <div className="toast-stack" aria-live="polite">
      {toasts.map((toast) => (
        <button
          key={toast.id}
          type="button"
          className={`toast toast--${toast.type}`}
          onClick={() => onDismiss(toast.id)}
        >
          {toast.message}
        </button>
      ))}
    </div>
  );
}
