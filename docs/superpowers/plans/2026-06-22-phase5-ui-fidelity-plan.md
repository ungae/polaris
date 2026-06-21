# Phase 5: UI/UX Fidelity & Missing Features (Stitch Design Implementation)

현재 Polaris MVP는 핵심 투표 기능과 실시간 연동은 완료되었으나, **Stitch 디자인 명세(Cosmic Reputation Framework)** 에 명시된 레이아웃, 네비게이션, 그리고 시각적 디테일(Glassmorphism, 별자리/우주 테마)이 온전히 반영되지 않은 상태입니다.

클로드 코드(Claude Code)는 이 문서를 바탕으로 아래의 누락된 UI/UX 기능들을 순차적으로 구현해야 합니다.

## 1. Global Navigation Bar (GNB) & 로그인 배너 구현
**문제점:** 현재 사용자가 로그인 상태를 확인하거나 로그인/로그아웃을 할 수 있는 상단 헤더(GNB)가 존재하지 않습니다.
**작업 내용:**
- `src/components/layout/Header.tsx` 컴포넌트 생성.
- 좌측: Polaris 로고 및 타이틀.
- 우측: `next-auth`의 `useSession()`을 활용하여 로그인 상태 표시.
  - 비로그인 시: "Sign In" 버튼 (클릭 시 `/auth/signin` 이동 또는 모달 렌더링).
  - 로그인 시: 사용자의 닉네임과 현재 Reputation 점수를 기반으로 한 **Reputation Orb (등급 배지)** 표시.
- 전체 레이아웃(`pages/_app.tsx`) 상단에 Header를 고정(Sticky)하고 Glassmorphism(`backdrop-filter: blur(12px)`, 하단 1px border `rgba(255,255,255,0.08)`) 효과 적용.

## 2. Desktop Grid Layout 및 사이드바 (Star Charts) 추가
**문제점:** 디자인 명세에는 840px 중앙 컬럼(메인 콘텐츠)과 360px 우측 사이드바(리더보드 등)가 명시되어 있으나 현재는 1단 레이아웃입니다.
**작업 내용:**
- `pages/index.tsx` 레이아웃을 `max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6` 형태로 개편.
- **중앙 컬럼 (col-span-8):** 기존 질문 리스트 (Prediction Cards) 렌더링.
- **우측 사이드바 (col-span-4):** 
  - `Star Charts` (Reputation 리더보드) 컴포넌트 구현: 가장 점수가 높은 상위 사용자 3~5명을 보여주는 랭킹 패널.
  - 사용자 본인의 **Streak (연속 투표율) & Progression Bar (다음 등급까지의 진행도)** 컴포넌트 구현. (`tertiary` Comet Teal 색상 활용)

## 3. Glassmorphism 및 Cosmic Design 시각화 보강
**문제점:** Tailwind에 색상은 주입되었으나, 디자인 시스템의 'Orbital Layering' (Level 0~3) 깊이감과 별빛(Glow) 이펙트가 카드 컴포넌트에 부족합니다.
**작업 내용:**
- **Prediction Cards (`pages/index.tsx` 내 카드):**
  - 배경: `rgba(255, 255, 255, 0.03)` + `backdrop-blur-xl`.
  - 테두리: `1px solid rgba(255, 255, 255, 0.08)`.
  - 호버 효과(Stellar Glow): 호버 시 카드 외곽에 `primary` 색상의 부드러운 Glow(`box-shadow`)와 `scale(1.02)` 적용.
- **Reputation Orbs (등급 배지):**
  - 점수 구간에 따라 (예: Comet, Nebula, Supernova, Oracle) 색상과 애니메이션이 달라지는 둥근 원형(Pill 또는 Orb) 배지 컴포넌트 구현.
  - 내부 CSS 그라데이션 및 CSS keyframes를 활용한 은은한 `shimmer` 애니메이션 추가.

## 4. 토론(Discussion) 스레드 기능 (옵션 / 확장)
**문제점:** 디자인 시스템에는 예측과 함께 의견을 남기는 "Constellation Threads(별자리 스레드)"가 포함되어 있으나 DB와 UI에 누락되어 있습니다.
**작업 내용:**
- `comments` 테이블(question_id, user_id, content, created_at)을 Supabase에 추가.
- `pages/question/[id].tsx` 하단에 댓글 섹션 추가.
- 댓글 계층을 나타내는 좌측 선(1px dashed, 10% opacity white)을 그어 별자리가 이어지는 듯한 느낌(Constellation Map) 연출.

---

## 클로드 코드를 위한 실행 가이드
1. 위 태스크 중 **1번(GNB/로그인)과 2번(레이아웃 개편)**을 최우선으로 진행할 것.
2. 컴포넌트 스타일링 시 기존 `tailwind.config.js`에 세팅된 `primary`, `secondary`, `tertiary`, `surface-container` 계열의 색상들을 적극 활용할 것.
3. 투명도(Opacity) 헥스 코드 대신 Tailwind의 `/opacity` 문법(예: `bg-white/5`, `border-white/10`)을 사용하여 투명한 유리 질감(Glassmorphism)을 구현할 것.
