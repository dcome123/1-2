import EmptyState from '../components/EmptyState';
import LinkButton from '../components/LinkButton';

export default function NotFoundPage() {
  return (
    <EmptyState
      message="404 - 페이지를 찾을 수 없습니다."
      action={<LinkButton to="/">홈으로 돌아가기</LinkButton>}
    />
  );
}
