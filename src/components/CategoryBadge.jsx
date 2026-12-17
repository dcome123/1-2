export default function CategoryBadge({ category }) {
  return <span className="badge">{category || '기타'}</span>;
}
