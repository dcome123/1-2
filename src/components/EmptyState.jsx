// 데이터가 0건일 때. action 에 버튼/링크를 넘기면 다음 행동을 안내할 수 있습니다.
export default function EmptyState({ message = '표시할 데이터가 없습니다.', action }) {
  return (
    <div className="state">
      <div className="state__icon" aria-hidden="true">
        🗒️
      </div>
      <p className="state__text">{message}</p>
      {action}
    </div>
  );
}
