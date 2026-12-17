# 학습 일지 (study-log-app)

배운 것을 기록하고 돌아보는 React SPA입니다. 버튼이나 링크를 누르면 화면이 스르륵 사라졌다가 새 화면이 스르륵 나타납니다.
백엔드는 Supabase(Postgres + Auth)를 최소 범위로 사용합니다.

## 기술 스택

- React 18, React Router 6 (BrowserRouter)
- Vite
- Supabase (`@supabase/supabase-js`) — DB(CRUD) + Auth(이메일/비밀번호)
- 순수 CSS (JavaScript, TypeScript 미사용)
- 배포: Vercel (`vercel.json`에 SPA 리라이트 포함)

## 실행 방법 (로컬)

```bash
npm install
cp .env.example .env     # Windows: copy .env.example .env  → 값을 채웁니다
npm run dev              # http://localhost:5173
```

빌드 확인: `npm run build` → `npm run preview`

## Supabase 준비

1. [supabase.com](https://supabase.com)에서 프로젝트를 만듭니다.
2. **SQL Editor**에 `supabase/schema.sql` 내용을 붙여 넣고 Run 합니다. (테이블 + RLS 정책 생성)
3. **Project Settings > API**의 `Project URL`과 `anon public` 키를 `.env`에 넣습니다.
   - `service_role` 키는 절대 넣지 않습니다.
4. (선택) **Authentication > Providers > Email**에서 "Confirm email"을 끄면 가입 즉시 로그인됩니다. 켜 두면 확인 메일의 링크를 누른 뒤 로그인합니다.

> `.env`는 `.gitignore`에 포함되어 있어 GitHub에 올라가지 않습니다.

## 배포 (Vercel)

1. GitHub에 푸시 → Vercel에서 레포지토리를 Import
2. **Settings > Environment Variables**에 아래 두 값을 등록 (Production/Preview 모두)
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
3. 환경변수를 추가한 뒤에는 **Redeploy** 해야 반영됩니다. (Vite는 빌드 시점에 값을 넣습니다)
4. 환경변수가 빠져 있으면 화면 상단에 노란 안내 띠가 나타납니다.

## 라우트

| 경로 | 화면 | 로그인 |
| --- | --- | --- |
| `/` | 홈 | 불필요 |
| `/login` | 로그인 / 회원가입 | 불필요 |
| `/logs` | 일지 목록 (분류 필터) | 불필요 |
| `/logs/:id` | 일지 상세 (본인 글이면 수정/삭제) | 불필요 |
| `/logs/new` | 일지 등록 | 필요 |
| `/logs/:id/edit` | 일지 수정 | 필요 |
| `/profile` | 프로필, 내가 쓴 일지 | 필요 |
| `*` | Not Found | - |

## 폴더 구조

```
src/
├─ pages/         라우트 단위 화면 (데이터 연결·이동·알림을 담당)
├─ components/    재사용 UI 컴포넌트 (props 로만 동작)
├─ hooks/         useLogs, useLogDetail, useAsyncAction
├─ context/       AuthContext(로그인 사용자), ToastContext(알림)  ← 전역 상태
├─ lib/           supabase 클라이언트, API 함수, 검증, 상수
└─ styles/        index.css (디자인 토큰, 전환 애니메이션)
```

## 화면 전환("스르륵")이 동작하는 방법

`components/PageTransition.jsx` + `styles/index.css`

1. 링크/버튼으로 주소가 바뀌면, 보여 주던 화면은 그대로 두고 `stage`를 `out`으로 바꿉니다. → CSS가 페이드아웃·블러 재생
2. 애니메이션이 끝나면(`onAnimationEnd`) 그려 줄 주소(`displayLocation`)를 새 주소로 교체하고 `stage`를 `in`으로 바꿉니다.
3. 새 화면이 마운트되며 페이드인·위로 떠오르는 애니메이션이 재생됩니다. 목록 카드는 `--i` 값만큼 시차를 두고 차례로 나타납니다.

- 뒤로 가기/앞으로 가기, 로그인 후 리다이렉트에도 똑같이 적용됩니다.
- 기기 설정이 "동작 줄이기"이면 애니메이션이 즉시 끝납니다. (`prefers-reduced-motion`)

## 컴포넌트 설계 기준

- **페이지**: 라우트 파라미터 읽기, 훅 호출, 성공 시 이동/알림. 화면 모양은 컴포넌트에 맡깁니다.
- **UI 컴포넌트**: 데이터를 직접 가져오지 않고 props 로만 모양과 동작이 달라집니다.
- 로딩/에러/빈 상태는 `AsyncView` → `Loading` / `ErrorState` / `EmptyState` 로 통일했습니다. 모든 목록·상세 화면이 같은 순서(로딩 → 에러 → 빈 상태 → 정상)로 판단합니다.

재사용 컴포넌트: `Button`, `LinkButton`, `TextField`, `TextArea`, `SelectField`, `FormField`, `Card`, `Alert`,
`Loading`, `ErrorState`, `EmptyState`, `AsyncView`, `CategoryBadge`, `CategoryFilter`, `LogCard`, `LogList`, `LogForm`,
`ConfirmButton`, `ToastStack`

## props 와 state, 상태를 둔 위치

| 상태 | 위치 | 이유 |
| --- | --- | --- |
| 폼 입력값/오류 | `LogForm` 의 state | 폼 안에서만 쓰임 (controlled input) |
| 제출 중/실패 | `useAsyncAction` → 페이지 → `LogForm` props | 요청을 보내는 쪽(페이지)이 알고, 폼은 보여 주기만 함 |
| 분류 필터 | `LogsPage` 의 state → `CategoryFilter` 에 props | 필터와 목록 두 곳이 같이 써서 부모로 끌어올림 |
| 목록/상세 데이터, 로딩, 에러 | `useLogs`, `useLogDetail` | 데이터 조회 흐름을 훅으로 분리 |
| 로그인 사용자, 알림 | Context | 여러 페이지에서 공통으로 사용 |

## useEffect 와 데이터 요청

`useLogs` / `useLogDetail` 은 `useEffect` 안에서 요청을 보냅니다.

- 마운트되면 실행, 의존성(`reloadKey`, 상세는 `id`)이 바뀌면 다시 실행
- 정리 함수에서 `cancelled = true` 로 바꿔, 화면을 떠난 뒤 늦게 도착한 응답이 상태를 바꾸지 못하게 함
- 결과는 `loading → (성공 | 실패)` 상태로 반영, 성공했는데 0건이면 빈 상태

## 상태 변경이 화면 변경으로 이어지는 곳

1. 분류 칩 클릭 → `category` 변경 → 목록 필터링
2. 폼 입력 → `values` 변경 → 오른쪽 미리보기와 글자 수 변경
3. 제출 → `pending` → 버튼 스피너·입력 잠금 → 성공 시 알림 + 상세로 이동 / 실패 시 오류 띠
4. 삭제 버튼 → "정말 삭제할까요?" 확인 단계 → 삭제 후 목록으로 이동
5. 로그인/로그아웃 → 전역 `user` 변경 → 헤더 메뉴(로그인 ↔ 프로필) 변경

## 데이터 모델과 권한

`logs(id, title, content, category, user_id, created_at)`

- 읽기는 누구나, 쓰기·수정·삭제는 로그인한 본인 글만 (RLS 정책, `supabase/schema.sql`)
- 화면에서도 본인 글에만 수정/삭제 버튼을 보여 줍니다.
