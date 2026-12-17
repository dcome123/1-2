// 폼 검증: 값 객체를 받아 { 필드명: 오류문구 } 를 돌려줍니다. 비어 있으면 통과입니다.
export function validateLog({ title, content, category }) {
  const errors = {};
  if (!title.trim()) {
    errors.title = '제목을 입력해 주세요.';
  } else if (title.trim().length > 100) {
    errors.title = '제목은 100자 이하로 입력해 주세요.';
  }
  if (!content.trim()) {
    errors.content = '내용을 입력해 주세요.';
  }
  if (!category) {
    errors.category = '분류를 선택해 주세요.';
  }
  return errors;
}

export function validateAuth({ email, password }) {
  const errors = {};
  if (!email.trim()) {
    errors.email = '이메일을 입력해 주세요.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    errors.email = '이메일 형식이 올바르지 않습니다.';
  }
  if (!password) {
    errors.password = '비밀번호를 입력해 주세요.';
  } else if (password.length < 6) {
    errors.password = '비밀번호는 6자 이상이어야 합니다.';
  }
  return errors;
}
