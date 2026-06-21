# Polaris 프로젝트 핸드오프 문서

## 프로젝트 개요

`c:\polaris` — Next.js 14 + Supabase 기반 **예측 투표 플랫폼**

- 사용자가 질문에 YES/NO로 예측을 제출하고, 마감 후 결과에 따라 reputation 점수를 얻는 서비스
- Supabase Realtime으로 잠금(lock) 및 투표수 실시간 반영
- 닉네임만으로 참여 가능한 게스트 로그인 (next-auth v4 Credentials)

---

## ✅ Antigravity가 완료한 작업 (Phase 1 ~ 3)

### Phase 1 — 기반 설정 및 의존성 복구
- **의존성 복구**: `next@14.2.35`, `next-auth@4.24.7`, `@supabase/supabase-js`, `tailwindcss` 등 설치 완료
- **설정 파일 구성**: `.env.local`, `next.config.js`, `tsconfig.json`, `postcss.config.js` 구성 완료
- **Auth 구조 리팩토링**: `src/lib/authOptions.ts`를 단일 진실 소스로 분리하여 순환 참조 해결. `/auth/signin` 게스트 로그인 페이지 추가.
- **SQL 및 버그 수정**: `DATABASE_SCHEMA.sql` 문법 오류 수정, API 핸들러들 버그 수정, Jest Babel 연동 오류 해결.

### Phase 2 — 데이터 연결
- **DB 스키마 적용**: `users`, `questions`, `predictions`, `user_predictions` 테이블 및 트리거 반영.
- **초기 데이터 삽입**: 테스트용 질문 3개 INSERT 완료.
- **홈 페이지 구현**: `pages/index.tsx`에서 전체 질문 리스트를 불러와 카드 UI로 렌더링하고 각 상세 페이지 라우팅 적용 완료.

### Phase 3 — UX 개선
- **Optimistic UI**: `pages/question/[id].tsx`에서 투표 제출 시 `window.location.reload()` 대신 React 상태를 즉시 업데이트하도록 개선.
- **Toast 알림**: `src/components/common/Toast.tsx`를 생성하고 성공/실패 시 애니메이션 알림 제공.
- **Real-time 데이터 구독**: 투표 시 실시간으로 전체 득표율 및 질문 잠금(Lock) 상태가 업데이트 되도록 `supabase.channel` 연동 완료.
- **Admin 페이지 고도화**: `pages/admin/index.tsx`에 '새 질문 생성 폼' 추가 및 UI 개선 완료.

> **현재 상태:** 로컬 환경(`npm run dev`)에서 기능 개발이 사실상 MVP 수준으로 모두 완료된 상태입니다. 빌드 테스트(`npm run build`)도 성공했습니다.

---

## 🚀 클로드 코드(Claude Code)가 이어서 해야 할 작업 (Phase 4: 배포 및 CI/CD)

클로드 코드에게 이 문서를 보여주고 다음 작업을 순차적으로 요청하세요.

### 1. Vercel 배포 (프로덕션 환경 구축)
- `npx vercel --prod` 명령어를 통해 프로젝트를 Vercel에 배포합니다.
- Vercel 대시보드(또는 CLI)를 통해 환경 변수를 세팅해야 합니다:
  - `NEXT_PUBLIC_SUPABASE_URL`
  - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
  - `SUPABASE_SERVICE_ROLE_KEY`
  - `NEXTAUTH_SECRET` (강력한 랜덤 문자열로 변경 권장)
  - `NEXTAUTH_URL` (Vercel에서 발급된 프로덕션 URL 기입)

### 2. GitHub Actions CI 설정
- `.github/workflows/ci.yml` 파일을 생성하여 기본 CI 파이프라인을 구축합니다:
  - 트리거: `main` 브랜치에 Push 또는 Pull Request 발생 시
  - 작업 내용: `npm install`, `npm run build`, 코드 린트(Lint) 검증
- 이를 통해 향후 코드 변경 시 빌드 에러를 사전에 차단합니다.

### 3. Lighthouse / 접근성(axe-core) 자동 검증 (옵션)
- CI 워크플로 내에 Lighthouse CI를 통합하여 성능 및 접근성 점수를 자동 측정합니다.

### 4. 에러 트래킹 연동 (옵션)
- Sentry 또는 Vercel Analytics/Logs를 설정하여 런타임 환경에서 발생하는 에러를 모니터링합니다.

---

## 현재 파일 구조 요약

```
c:\polaris\
├── pages/
│   ├── _app.tsx                  (SessionProvider)
│   ├── api/                      (auth, predict, lockPrediction, updateReputation)
│   ├── auth/signin.tsx           (로그인 페이지)
│   ├── admin/index.tsx           (질문 생성 및 관리 어드민 - 고도화 완료)
│   ├── index.tsx                 (질문 리스트 홈 페이지 - 구현 완료)
│   └── question/[id].tsx         (상세 페이지 - Optimistic UI, Realtime, Toast 적용)
├── src/
│   ├── components/               (Toast, Hero, ActionBox 등)
│   ├── lib/                      (authOptions, supabase)
│   └── styles/globals.css
├── package.json
└── DATABASE_SCHEMA.sql           (DB 스키마)
```
