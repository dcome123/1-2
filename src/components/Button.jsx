// variant 에 따라 모양이 달라지고, loading 이면 스피너를 보여 주며 클릭을 막습니다.
export default function Button({
  variant = 'primary',
  loading = false,
  disabled = false,
  type = 'button',
  children,
  ...rest
}) {
  return (
    <button
      type={type}
      className={`btn btn--${variant}`}
      disabled={disabled || loading}
      aria-busy={loading}
      {...rest}
    >
      {loading && <span className="spinner spinner--sm" aria-hidden="true" />}
      <span>{children}</span>
    </button>
  );
}
