export const CATEGORIES = ['HTML', 'CSS', 'JavaScript', 'React', '기타'];

export function formatDate(iso) {
  if (!iso) {
    return '';
  }
  const date = new Date(iso);
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}.${m}.${d}`;
}
