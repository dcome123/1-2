// 라벨 + 입력 + 오류 문구를 묶는 공통 틀. TextField / TextArea / SelectField 가 함께 사용합니다.
export default function FormField({ label, htmlFor, error, hint, children }) {
  return (
    <div className={error ? 'field field--error' : 'field'}>
      <label className="field__label" htmlFor={htmlFor}>
        {label}
      </label>
      {children}
      {hint && !error && <p className="field__hint">{hint}</p>}
      {error && (
        <p className="field__error" id={`${htmlFor}-error`} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
