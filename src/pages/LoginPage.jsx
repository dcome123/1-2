import { useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import Alert from '../components/Alert';
import Button from '../components/Button';
import Card from '../components/Card';
import TextField from '../components/TextField';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useAsyncAction } from '../hooks/useAsyncAction';
import { validateAuth } from '../lib/validate';

export default function LoginPage() {
  const { user, signIn, signUp } = useAuth();
  const { showToast } = useToast();
  const location = useLocation();
  const from = location.state?.from || '/logs';

  const [mode, setMode] = useState('login'); // 'login' | 'signup'
  const [values, setValues] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});

  const login = useAsyncAction(signIn);
  const signup = useAsyncAction(signUp);
  const action = mode === 'login' ? login : signup;

  // 로그인 상태(전역)가 되면 원래 가려던 화면으로 보냅니다.
  if (user) return <Navigate to={from} replace />;

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  function switchMode() {
    setMode((prev) => (prev === 'login' ? 'signup' : 'login'));
    setErrors({});
    login.clearError();
    signup.clearError();
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validateAuth(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const email = values.email.trim();
    const result = await action.run(email, values.password);
    if (!result.ok) return;

    if (mode === 'login') {
      showToast('로그인했습니다.');
    } else if (result.data?.session) {
      showToast('가입했습니다. 환영해요!');
    } else {
      // 이메일 확인이 켜져 있는 프로젝트: 메일의 링크를 눌러야 로그인할 수 있습니다.
      showToast('확인 메일을 보냈습니다. 메일의 링크를 누른 뒤 로그인해 주세요.', 'info');
      setMode('login');
    }
  }

  return (
    <div className="narrow">
      <Card>
        <h1 className="page-title">{mode === 'login' ? '로그인' : '회원가입'}</h1>
        <p className="muted">일지를 쓰고 고치려면 로그인이 필요해요.</p>

        <form className="stack" onSubmit={handleSubmit} noValidate>
          {action.error && <Alert type="error">{action.error}</Alert>}
          <TextField
            label="이메일"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={handleChange}
            error={errors.email}
            disabled={action.pending}
          />
          <TextField
            label="비밀번호"
            name="password"
            type="password"
            autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
            value={values.password}
            onChange={handleChange}
            error={errors.password}
            disabled={action.pending}
          />
          <Button type="submit" loading={action.pending}>
            {mode === 'login' ? '로그인' : '가입하기'}
          </Button>
        </form>

        <p className="switch-mode muted">
          {mode === 'login' ? '아직 계정이 없나요?' : '이미 계정이 있나요?'}{' '}
          <button type="button" className="link-button" onClick={switchMode} disabled={action.pending}>
            {mode === 'login' ? '회원가입' : '로그인'}
          </button>
        </p>
      </Card>
    </div>
  );
}
