import Button from './Button';

// 모든 화면의 "요청 실패"를 이 컴포넌트 하나로 보여 줍니다. onRetry 가 있으면 다시 시도 버튼이 나옵니다.
export default function ErrorState({ message, onRetry }) {
  return (
    <div className="state state--error" role="alert">
      <div className="state__icon" aria-hidden="true">
        ⚠️
      </div>
      <p className="state__text">요청에 실패했습니다. 다시 시도하세요.</p>
      {message && <p className="state__detail">{message}</p>}
      {onRetry && (
        <Button variant="secondary" onClick={onRetry}>
          다시 시도
        </Button>
      )}
    </div>
  );
}
