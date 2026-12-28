# Mandu Project Guide

## Overview

Mandu는 **Bun** 기반의 모던 풀스택 프레임워크입니다.

## Package Manager

- **Bun** 사용 (`bun install`, `bun run`, `bun test`)
- pnpm/npm 아님

## Project Structure

```
packages/
├── core/       # @mandujs/core - 핵심 프레임워크
├── cli/        # @mandujs/cli - CLI 도구
└── mcp/        # @mandujs/mcp - MCP 서버
demo/           # 데모 앱들
```

## 에이전트 작업 방법

1. 설치된 Mandu 스킬 중 작업에 맞는 것을 사용한다. 공식 스킬은 `mandu-agent-workflow`, `mandu-fs-routes`, `mandu-contract`, `mandu-hydration`, `mandu-guard`, `mandu-testing`이다.
2. MCP가 연결돼 있으면 `mandu.agent.context`로 구조를 확인한다. 문서는 `mandu.docs.search`와 `mandu.docs.get`으로 조회한다.
3. 변경 계획은 `mandu.agent.plan`으로 만든다. `mandu.agent.apply`는 기본적으로 미리보기이며 실제 쓰기에는 명시적인 작업 목록과 실행 옵션이 필요하다.
4. `mandu.agent.verify`로 검증하고 문제가 있으면 `mandu.agent.repair`로 원인과 조치 방법을 확인한다. 에이전트 설정 동기화에는 `mandu.agent.sync`를 쓴다.
5. MCP가 없으면 `mandu agent <단계>`와 소스 편집을 사용한다. 필요한 도구가 없으면 사용한 대체 경로와 검증 결과를 알린다.

저장소에서는 `bun run mandu`로 CLI를 실행한다. 패키지 변경은 `bun run test:product`, 하이드레이션 변경은 `bun run check:hydration`, 제품 배포 전에는 `bun run check:product-release`로 검증한다.

상세 프로토콜: `docs/guides/07_agent_workflow.md`

## License

- **MPL-2.0** (Mozilla Public License 2.0) 전체 적용
- 수정한 파일은 공개 필수, import해서 만든 앱은 자유

## 배포 (Release)

이 프로젝트는 **Changesets**를 사용합니다.

### 변경사항 기록

```bash
bun changeset
# → 변경된 패키지 선택
# → major/minor/patch 선택
# → 변경 내용 설명
```

### 버전 업데이트 & 배포

```bash
bun run version   # 버전 업데이트 + CHANGELOG 생성
bun run publish   # npm 배포
# 또는
bun run release   # 위 두 명령을 한번에
```

### 주의사항

- `workspace:*` 의존성은 `bun run version` 시 실제 버전으로 자동 변환됨
- demo/* 패키지는 배포 대상에서 제외됨 (.changeset/config.json)

## Git

- 커밋 메시지에 Co-Authored-By 라인을 포함하지 마라.

## Scripts

| 명령어 | 설명 |
|--------|------|
| `bun test` | 테스트 실행 |
| `bun run mandu` | CLI 실행 |
| `bun changeset` | 변경사항 기록 |
| `bun run version` | 버전 업데이트 |
| `bun run publish` | npm 배포 |
| `bun run release` | version + publish |
