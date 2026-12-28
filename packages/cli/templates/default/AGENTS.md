# AI Agent Instructions for Mandu Project

이 프로젝트는 **Mandu Framework**로 구축되었습니다. AI 에이전트가 이 프로젝트를 다룰 때 아래 지침을 따라주세요.

## 패키지 매니저: Bun (필수)

**⚠️ 중요: 이 프로젝트는 Bun만 사용합니다. npm/yarn/pnpm을 사용하지 마세요.**

```bash
# ✅ 올바른 명령어
bun install              # 의존성 설치
bun add <package>        # 패키지 추가
bun remove <package>     # 패키지 제거
bun run dev              # 개발 서버 시작
bun run build            # 프로덕션 빌드
bun test                 # 테스트 실행

# ❌ 사용 금지
npm install / yarn install / pnpm install
```

## 에이전트 작업 방법

1. 설치된 Mandu 스킬 중 작업에 맞는 것을 사용한다. 공식 스킬은 `mandu-agent-workflow`, `mandu-fs-routes`, `mandu-contract`, `mandu-hydration`, `mandu-guard`, `mandu-testing`이다.
2. MCP가 연결돼 있으면 `mandu.agent.context`로 구조를 확인한다. 문서는 `mandu.docs.search`와 `mandu.docs.get`으로 조회한다.
3. 변경 계획은 `mandu.agent.plan`으로 만든다. `mandu.agent.apply`는 기본적으로 미리보기이며 실제 쓰기에는 명시적인 작업 목록과 실행 옵션이 필요하다.
4. `mandu.agent.verify`로 검증하고 문제가 있으면 `mandu.agent.repair`로 원인과 조치 방법을 확인한다. 에이전트 설정 동기화에는 `mandu.agent.sync`를 쓴다.
5. MCP가 없으면 `mandu agent <단계>`와 소스 편집을 사용한다. 필요한 도구가 없으면 사용한 대체 경로와 검증 결과를 알린다.

간단한 API는 `app/api/<이름>/route.ts`에서 시작한다. 별도 로더나 계약이 필요하면 경로 ID에 맞춰 `spec/slots/<id>.slot.ts`와 `spec/contracts/<id>.contract.ts`를 연결한다. `bun run check`로 경로와 계약을 확인하고 변경한 기능의 테스트를 실행한다.

## 프로젝트 구조

```
├── app/                  # FS 기반 라우팅 (페이지, API)
│   ├── page.tsx         # / 라우트
│   ├── layout.tsx       # 루트 레이아웃
│   ├── globals.css      # Tailwind CSS (v4)
│   └── api/             # API 라우트
├── src/
│   ├── client/          # 클라이언트 코드 (FSD 구조)
│   │   ├── shared/      # 공용 UI, 유틸리티
│   │   ├── entities/    # 엔티티 컴포넌트
│   │   ├── features/    # 기능 컴포넌트
│   │   └── widgets/     # 위젯/Island 컴포넌트
│   ├── server/          # 서버 코드 (Clean Architecture)
│   │   ├── domain/      # 도메인 모델
│   │   ├── application/ # 비즈니스 로직
│   │   └── infra/       # 인프라/DB
│   └── shared/          # 클라이언트-서버 공유 코드
│       ├── contracts/   # API 계약 타입
│       └── types/       # 공용 타입
└── mandu.config.ts      # Mandu 설정 (선택)
```

## 주요 규칙

### 1. Layout 컴포넌트
`html/head/body` 태그는 Mandu SSR이 자동으로 생성합니다. Layout은 body 내부 래퍼만 정의합니다:
```tsx
// app/layout.tsx
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background font-sans antialiased">
      {children}
    </div>
  );
}
```

### 2. Island 컴포넌트
클라이언트 상호작용이 필요한 컴포넌트는 `*.island.tsx`로 명명:
```tsx
// src/client/widgets/counter/Counter.island.tsx
"use client";
export function CounterIsland() { ... }
```

### 3. API 라우트
`app/api/` 폴더에 `route.ts` 파일로 정의:
```typescript
// app/api/users/route.ts
import { Mandu } from "@mandujs/core";
export default Mandu.filling()
  .get((ctx) => ctx.ok({ users: [] }))
  .post(async (ctx) => { ... });
```

### 4. Tailwind CSS v4
CSS-first 설정 사용 (`tailwind.config.ts` 없음):
```css
/* app/globals.css */
@import "tailwindcss";
@theme {
  --color-primary: hsl(222.2 47.4% 11.2%);
}
```

### 5. Import Alias
`@/` = `src/` 경로:
```typescript
import { Button } from "@/client/shared/ui/button";
```

## 실행 방법

```bash
bun install     # 최초 설치
bun run dev     # 개발 서버 (http://localhost:3333)
bun run build   # 프로덕션 빌드
bun run check   # 경로, 아키텍처, 계약 검증
```

## 기술 스택

- **Runtime**: Bun 1.5.0
- **Framework**: Mandu (React 19 + Bun native)
- **Styling**: Tailwind CSS v4
- **Language**: TypeScript 5.x
