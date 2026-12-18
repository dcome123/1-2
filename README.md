# 📘 학습 일지 (study-log-app)

> 배운 것을 기록하고 돌아보는 React SPA. 버튼이나 링크를 누르면 화면이 스르륵 바뀝니다.

---

## 📌 1. 미션 소개

- 🎯 **무엇을 하나요?**
  React와 React Router로 여러 화면(목록·상세·등록·수정·로그인)을 가진 SPA를 만들고, Supabase에 데이터를 저장·조회하는 "학습 일지" 앱을 만듭니다.
- 🧭 **목적**
  라우팅 → 컴포넌트 → 상태 → 이벤트 → 렌더링이 어떻게 이어지는지 직접 만들며 익히고, 공개 URL로 배포까지 마칩니다.
- 💡 **왜 필요한가요?**
  요즘 웹서비스는 대부분 SPA입니다. 화면 나누기, 상태 관리, 서버 연동, 배포를 한 번 끝까지 해 봐야 다른 프로젝트에도 적용할 수 있습니다.

---

## 🎓 2. 과제 목표

이 과제를 마친 후, 학습자는 아래를 스스로 설명할 수 있어야 합니다. 각 항목 아래는 **이 프로젝트에 맞춘 답변**입니다.

### ① 컴포넌트가 왜 필요하고, 어떤 기준으로 쪼갰는가

- 🧩 **왜 필요한가**: 같은 모양(버튼, 입력창, 카드)을 여러 화면에서 반복해 쓰고, 한 곳만 고치면 전체가 바뀌게 하려고 씁니다.
- ✂️ **쪼갠 기준**
  - **페이지**(`pages/`): 라우트 하나에 대응. 주소 파라미터 읽기, 훅 호출, 성공 시 이동·알림만 담당
  - **UI 컴포넌트**(`components/`): 데이터를 직접 가져오지 않고 `props`로만 모양과 동작이 달라짐
  - **2곳 이상에서 쓰이면 분리**: `Button`, `TextField`, `Card`, `AsyncView` 등 19개

### ② `props`와 `state`의 차이, 상태를 둔 위치

| 구분 | `props` | `state` |
| --- | --- | --- |
| 누가 가지나 | 부모가 자식에게 내려 줌 | 컴포넌트 자신이 가짐 |
| 바꿀 수 있나 | 자식은 읽기만 가능 | `setState`로 변경 → 다시 렌더링 |

| 상태 | 둔 위치 | 이유 |
| --- | --- | --- |
| 폼 입력값·오류 | `LogForm`의 state | 폼 안에서만 쓰임 |
| 제출 중·실패 | `useAsyncAction` → 페이지 → `LogForm`에 props | 요청을 보내는 쪽(페이지)이 알고, 폼은 보여 주기만 함 |
| 분류 필터 | `LogsPage`의 state → `CategoryFilter`에 props | 필터와 목록 두 곳이 써서 **부모로 끌어올림(상향)** |
| 로그인 사용자·알림 | Context(전역) | 여러 페이지가 공통으로 사용 |

- ⬇️ **하향**: 데이터는 부모 → 자식으로 `props`를 타고 내려갑니다.
- ⬆️ **상향**: 자식이 바꿔야 할 값은 부모의 state에 두고, 변경 함수(`onChange`)를 props로 내려 줍니다.

### ③ `useEffect`가 언제, 어떤 의존성으로 실행되고, 데이터 요청과 어떤 관계인가

`useLogs`, `useLogDetail`이 `useEffect` 안에서 Supabase 요청을 보냅니다.

- ▶️ **언제**: 화면이 처음 그려진 뒤(마운트) 실행, 의존성이 바뀌면 다시 실행
- 🔗 **의존성**: `useLogs`는 `reloadKey`(다시 시도 버튼), `useLogDetail`은 `id`(주소가 바뀌면 다시 조회)
- 🧹 **정리 함수**: `cancelled = true`로 바꿔, 화면을 떠난 뒤 늦게 도착한 응답이 상태를 바꾸지 못하게 함
- 📡 **왜 effect인가**: 요청은 렌더링 밖의 "부수 효과"라서, 렌더링 중에 직접 호출하지 않고 effect에서 처리

### ④ 로딩 / 성공 / 실패 / 빈 상태를 UI로 어떻게 표현했는가

모든 목록·상세 화면이 `AsyncView` 하나로 **같은 순서**로 판단합니다.

| 순서 | 상태 | 화면 |
| --- | --- | --- |
| 1 | 로딩 | 스피너 + "불러오는 중..." (`Loading`) |
| 2 | 실패 | "요청에 실패했습니다. 다시 시도하세요." + 다시 시도 버튼 (`ErrorState`) |
| 3 | 빈 상태 | "표시할 데이터가 없습니다." (`EmptyState`) |
| 4 | 성공 | 카드 목록 / 상세 |

- 제출할 때는 버튼에 스피너가 돌고 입력이 잠기며(`pending`), 실패하면 오류 띠가 뜹니다.

### ⑤ 하나의 기능에서 라우팅 → 컴포넌트 → 상태 → 이벤트 → 렌더링이 어떻게 연결되는가

예시: **"새 일지 저장"**

```text
① 라우팅    /logs/new 접속 → ProtectedRoute 가 로그인 확인 → LogNewPage 렌더링
② 컴포넌트  LogNewPage 가 LogForm(입력창 TextField, TextArea, SelectField, Button)을 그림
③ 상태      LogForm 의 values 가 입력마다 바뀜 → 오른쪽 미리보기·글자 수 갱신
④ 이벤트    "저장하기" 클릭 → 검증(validateLog) → useAsyncAction 이 createLog 호출 (pending)
⑤ 렌더링    성공: 알림 "일지를 저장했습니다." + /logs/:id 로 이동 (화면 전환 애니메이션)
            실패: 오류 띠 표시, 입력값은 그대로 유지
```

---

## 📦 3. 최종 결과물

> 아래 링크를 누르면 바로 이동합니다.

| 산출물 | 내용 | 바로 가기 |
| --- | --- | --- |
| 🌐 배포 사이트 | Vercel에 배포한 공개 URL | [1-2-khaki.vercel.app](https://1-2-khaki.vercel.app) |
| 💻 소스 코드 | GitHub 레포지토리 | [dcome123/1-2](https://github.com/dcome123/1-2) |

### 🖥️ 결과 미리보기

**① 목록 `/logs` — 로딩 → 카드 리스트**

```text
[ 로딩 ]  ◌ 불러오는 중...
[ 성공 ]  📘 카드 N개 (제목 · 분류 · 날짜)   ← 카드가 차례로 나타남
          분류 칩: 전체 | React | ...         ← 클릭하면 필터링
```

**② 상세 `/logs/:id` — 카드 클릭 시 이동**

```text
/logs/123  →  제목, 분류, 내용, 작성일
              본인 글이면 [수정] [삭제] 버튼 표시 (남의 글이면 숨김)
```

**③ 등록 `/logs/new` — 폼 작성 후 저장**

```text
입력 → [저장하기] → ✅ "일지를 저장했습니다." → 상세 화면으로 이동
빈 칸으로 저장 → ❌ 필드별 오류 문구 표시
```

**④ 빈 데이터**

```text
🗒️ 표시할 데이터가 없습니다.
```

**⑤ 에러**

```text
⚠️ 요청에 실패했습니다. 다시 시도하세요.   [다시 시도]
```

**⑥ 보호 라우트 / 없는 주소**

```text
로그아웃 상태로 /logs/new 접속 → /login 으로 이동 → 로그인 후 원래 화면으로 복귀
/abc 접속 → 404 - 페이지를 찾을 수 없습니다.   [홈으로 돌아가기]
```

---

## 🛠️ 4. 기능 요구 사항

| 요구사항 | 한 일 | 확인할 곳 |
| --- | --- | --- |
| 5개 이상 라우트 | 8개 (홈, 로그인, 목록, 상세, 등록, 수정, 프로필, 404) | `src/App.jsx` |
| CRUD | Supabase 조회·등록·수정·삭제, RLS로 본인 글만 수정·삭제 | `src/lib/logsApi.js`, `supabase/schema.sql` |
| 폼 검증, 로딩, 에러 | `validateLog`, 제출 중 스피너, 실패 시 오류 띠 | `LogForm`, `src/lib/validate.js` |
| 재사용 컴포넌트 8개 이상 | 19개 | `src/components/` |
| 커스텀 훅 | `useLogs`, `useLogDetail`, `useAsyncAction` | `src/hooks/` |
| 로딩/에러/빈 상태 통일 | `AsyncView` 하나로 모든 목록·상세 처리 | `src/components/AsyncView.jsx` |
| 공개 URL 배포 | Vercel, 새로고침 대응(`vercel.json`) | 위 배포 주소 |
| GitHub, README | 본 레포지토리 | - |

### 🗺️ 라우트

| 경로 | 화면 | 로그인 |
| --- | --- | --- |
| `/` | 홈 | 불필요 |
| `/login` | 로그인 / 회원가입 | 불필요 |
| `/logs` | 일지 목록 (분류 필터) | 불필요 |
| `/logs/:id` | 일지 상세 | 불필요 |
| `/logs/new` | 일지 등록 | 필요 |
| `/logs/:id/edit` | 일지 수정 | 필요 |
| `/profile` | 프로필, 내가 쓴 일지 | 필요 |
| `*` | Not Found | - |

---

## ⭐ 5. 보너스 과제 (선택)

**과제 내용**

1. **전역 상태 도입**: 로그인 사용자, 테마, 알림 중 하나를 전역 상태(Context 등)로 관리해 본다.
2. **성능 최적화**: 불필요한 리렌더링을 줄이기 위해 메모이제이션(`useMemo` / `useCallback` / `React.memo`) 중 1개 이상을 적용해 본다.
3. **인증 추가**: Supabase/Firebase Auth로 로그인 흐름을 붙이고, 보호 라우트를 적용해 본다.

**한 일**

| 보너스 | 상태 | 적용 위치 |
| --- | --- | --- |
| 🌍 전역 상태 | ✅ | `AuthContext`(로그인 사용자), `ToastContext`(알림) |
| ⚡ 메모이제이션 | ✅ | `useMemo`(Context 값, 분류 필터 결과), `useCallback`(Context 함수) |
| 🔐 인증 + 보호 라우트 | ✅ | Supabase Auth(이메일/비밀번호), `ProtectedRoute` |
| ✨ 추가: 화면 전환 | ✅ | `PageTransition` + `styles/index.css` |

> 💡 `React.memo`는 쓰지 않고 `useMemo`, `useCallback`만 적용했습니다. (1개 이상이면 충족)

---

## 💻 6. 개발 환경

- ⚛️ React 18, React Router 6 (BrowserRouter)
- ⚡ Vite
- 🗄️ Supabase (`@supabase/supabase-js`): DB + Auth
- 🎨 순수 CSS, JavaScript
- 🚀 배포: Vercel
- 🪟 OS: Windows

### ▶️ 실행 방법

```bash
npm install
copy .env.example .env     # macOS/Linux: cp .env.example .env → 값을 채웁니다
npm run dev                # http://localhost:5173
```

### 🗄️ Supabase 준비

1. [supabase.com](https://supabase.com)에서 프로젝트 생성
2. **SQL Editor**에서 `supabase/schema.sql` 실행 (테이블 + RLS 정책)
3. 권한 SQL도 실행 (없으면 `permission denied for table logs` 오류)

   ```sql
   grant usage on schema public to anon, authenticated;
   grant select on public.logs to anon, authenticated;
   grant insert, update, delete on public.logs to authenticated;
   grant usage, select on all sequences in schema public to authenticated;
   ```

4. **Project Settings > API Keys**의 `Project URL`, `Publishable key`를 `.env`에 입력
5. **Authentication > URL Configuration**에 배포 주소를 Site URL과 Redirect URLs로 등록

### 🚀 Vercel 배포

1. GitHub에 푸시 → Vercel에서 Import
2. 환경변수 `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` 등록 (Production/Preview)
3. 환경변수를 바꾼 뒤에는 **Redeploy** (Vite는 빌드 시점에 값을 넣습니다)

### 📁 폴더 구조

```text
src/
├─ pages/         라우트 단위 화면
├─ components/    재사용 UI 컴포넌트
├─ hooks/         useLogs, useLogDetail, useAsyncAction
├─ context/       AuthContext, ToastContext (전역 상태)
├─ lib/           supabase 클라이언트, API, 검증, 상수
└─ styles/        index.css (디자인 토큰, 전환 애니메이션)
```

---

📝 `.env`와 Secret/service_role 키는 저장소에 포함하지 않았습니다. (`.gitignore` 처리)
