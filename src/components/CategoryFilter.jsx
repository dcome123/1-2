import { CATEGORIES } from '../lib/constants';

export const ALL = '전체';

// 칩 형태 필터. 선택값(value)은 부모가 쥐고 있고, 클릭하면 onChange 로 올려 보냅니다. (상태 끌어올리기)
export default function CategoryFilter({ value, onChange, categories = CATEGORIES }) {
  return (
    <div className="chips" role="group" aria-label="분류 필터">
      {[ALL, ...categories].map((category) => (
        <button
          key={category}
          type="button"
          className={category === value ? 'chip is-active' : 'chip'}
          aria-pressed={category === value}
          onClick={() => onChange(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
