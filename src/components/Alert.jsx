// 폼 상단 오류, 설정 누락 안내 등에 쓰는 띠 형태 메시지. type: error | warning | info
export default function Alert({ type = 'error', children }) {
  return (
    <div className={`alert alert--${type}`} role={type === 'error' ? 'alert' : 'status'}>
      {children}
    </div>
  );
}
