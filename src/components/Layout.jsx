import { isConfigured } from '../lib/supabase';
import Alert from './Alert';
import Header from './Header';

// 모든 페이지에 공통으로 붙는 헤더/푸터. 페이지가 바뀌어도 이 틀은 그대로 남고 가운데(children)만 전환됩니다.
export default function Layout({ children }) {
  return (
    <div className="app">
      <Header />
      <main className="container">
        {!isConfigured && (
          <Alert type="warning">
            Supabase 환경변수(VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY)가 설정되지 않아 데이터를 불러올 수 없습니다.
            배포 환경이라면 Vercel/Netlify 대시보드의 Environment Variables 를 확인해 주세요.
          </Alert>
        )}
        {children}
      </main>
      <footer className="footer">React · React Router · Supabase 로 만든 학습 일지</footer>
    </div>
  );
}
