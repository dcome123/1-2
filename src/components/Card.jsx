// 흰 바탕 카드. as 로 태그를 바꾸고, 필요하면 className 으로 확장합니다.
export default function Card({ as: Tag = 'div', className = '', children, ...rest }) {
  return (
    <Tag className={`card ${className}`.trim()} {...rest}>
      {children}
    </Tag>
  );
}
