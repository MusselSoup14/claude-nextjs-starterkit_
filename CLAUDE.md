# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 개발 환경

- **OS**: macOS
- **언어**: TypeScript
- **프레임워크**: Next.js 16, React 19
- **스타일링**: Tailwind CSS 4

## 언어 및 커뮤니케이션 규칙

- **기본 응답 언어**: 한국어
- **코드 주석**: 한국어로 작성
- **커밋 메시지**: 한국어로 작성
- **문서화**: 한국어로 작성
- **변수명/함수명**: 영어 (코드 표준)

## 코딩 스타일

- **들여쓰기**: 2칸 (공백)
- **네이밍**: camelCase (변수/함수), PascalCase (컴포넌트)
- **타입 안정성**: TypeScript strict mode 활성화, `any` 타입 금지
- **컴포넌트 분리**: 재사용성을 고려한 설계, 단일 책임 원칙

## 기술 스택

- **프레임워크**: Next.js 16 (App Router)
- **UI Components**: shadcn/ui (Radix UI 기반)
- **아이콘**: lucide-react
- **테마**: next-themes (다크모드)
- **폼 관리**: React Hook Form + Zod (설치됨, 예제 페이지에서 사용)
- **상태관리**: Zustand (선택사항, 확장 가능)
- **CSS**: Tailwind CSS 4 (@tailwindcss/postcss)

## 프로젝트 구조

```
├── app/                          # Next.js App Router
│   ├── layout.tsx               # Root layout (ThemeProvider, Header, Footer)
│   ├── page.tsx                 # 홈페이지 (Hero, Features, CTA 섹션)
│   ├── about/page.tsx           # 소개 페이지
│   ├── contact/page.tsx         # 연락처 페이지
│   └── examples/                # 컴포넌트 예제 페이지
│       ├── page.tsx             # 예제 페이지 메인
│       ├── forms/page.tsx       # React Hook Form 예제
│       └── components/page.tsx  # UI 컴포넌트 쇼케이스
├── components/
│   ├── theme/                   # 테마 관련 컴포넌트
│   │   ├── ThemeProvider.tsx   # next-themes 래퍼 (클라이언트 컴포넌트)
│   │   └── ThemeToggle.tsx     # 다크모드 토글 버튼
│   ├── layout/                  # 레이아웃 컴포넌트
│   │   ├── Header.tsx          # 네비게이션 헤더 (반응형, 모바일 메뉴)
│   │   └── Footer.tsx          # 푸터 (3열 그리드)
│   ├── sections/                # 홈페이지 섹션 컴포넌트
│   │   ├── Hero.tsx            # 히어로 섹션 (그라디언트, CTA)
│   │   ├── Features.tsx        # 기능 카드 (4개)
│   │   └── CTA.tsx             # 행동 유도 섹션
│   ├── ui/                      # shadcn/ui 컴포넌트
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   ├── label.tsx
│   │   ├── form.tsx            # React Hook Form 통합
│   │   ├── select.tsx, textarea.tsx, checkbox.tsx, radio-group.tsx
│   │   ├── switch.tsx, badge.tsx, alert.tsx, dialog.tsx
│   │   ├── sheet.tsx, tabs.tsx, separator.tsx, skeleton.tsx, progress.tsx
│   └── examples/                # 예제 컴포넌트
│       ├── ExampleCard.tsx     # 예제 카드 컨테이너
│       └── CodeBlock.tsx       # 코드 하이라이팅 (react-syntax-highlighter)
├── types/
│   └── index.ts                 # 재사용 가능한 타입 정의 (NavItem 등)
├── lib/
│   └── utils.ts                 # cn() 유틸리티 (tailwind-merge + clsx)
├── globals.css                  # 전역 스타일, CSS 변수 (다크모드 지원)
├── tailwind.config.ts          # Tailwind CSS 설정 (생성되지 않음, 기본값 사용)
├── tsconfig.json               # TypeScript 설정 (paths alias @/*)
├── next.config.ts              # Next.js 설정
├── postcss.config.mjs          # PostCSS 설정 (@tailwindcss/postcss)
└── eslint.config.mjs           # ESLint 설정 (ESLint 9, Next.js 규칙)
```

## 공통 개발 명령어

```bash
# 의존성 설치
npm install

# 개발 서버 실행 (http://localhost:3000)
npm run dev

# 프로덕션 빌드
npm run build

# 프로덕션 서버 실행
npm start

# 린트 검사
npm run lint
```

## 아키텍처 개요

### 레이아웃 시스템

- **Root Layout** (`app/layout.tsx`): ThemeProvider와 Header, Footer를 모든 페이지에 포함
- **Header** (`components/layout/Header.tsx`):
  - 고정 네비게이션 바 (sticky)
  - 데스크톱: 가로 네비게이션
  - 모바일 (< md): 햄버거 메뉴
  - 현재 경로 활성 상태 표시 (`usePathname`)
  - ThemeToggle 통합
- **Footer** (`components/layout/Footer.tsx`): 반응형 3열 그리드

### 테마 시스템

- **ThemeProvider**: `next-themes` 래퍼 (클라이언트 컴포넌트)
  - `attribute="class"`: HTML `class` 속성으로 테마 전환
  - `defaultTheme="system"`: 시스템 테마 기본값
  - `enableSystem={true}`: OS 테마 자동 감지
  - localStorage에 사용자 선택사항 저장
- **ThemeToggle**: 다크/라이트 모드 전환 버튼
- **CSS 변수**: `globals.css`에서 `--background`, `--foreground`, `--border` 등 정의

### UI 컴포넌트 패턴

- **shadcn/ui**: Radix UI 기반 기본 컴포넌트
  - Tailwind CSS로 스타일링
  - `cn()` 유틸리티로 클래스 병합 (tailwind-merge + clsx)
  - 재사용 가능한 프롭스 인터페이스
- **Example Components**: 예제 페이지에서 각 컴포넌트 사용 예시
- **Form Integration**: React Hook Form + Zod 패턴 구현 (`components/ui/form.tsx`)

### 상태 관리

- **현재**: 로컬 상태 (Header의 모바일 메뉴)
- **확장 가능**: Zustand 패키지 설치됨, 전역 상태 필요시 추가

### 반응형 디자인

- **Breakpoints**: Tailwind 기본값 사용 (md: 768px)
- **패턴**:
  - `hidden md:flex`: 모바일에서 숨김, 768px 이상에서 표시
  - `md:hidden`: 768px 이상에서 숨김
  - Responsive grid layouts (grid-cols-1, md:grid-cols-2, lg:grid-cols-4 등)

## 새 페이지 추가

1. `app/[route]/page.tsx` 파일 생성
2. Header와 Footer는 Root Layout에서 자동 포함
3. 타입 안정성을 위해 `types/index.ts`에 필요한 타입 정의
4. 예제가 필요하면 `app/examples/[category]/page.tsx`에 추가

## 새 UI 컴포넌트 추가

shadcn/ui 명령어로 추가:
```bash
npx shadcn-ui@latest add [component-name]
```

또는 수동으로 `components/ui/`에 생성 후 `cn()` 유틸리티 사용.

## 폼 구현 패턴

React Hook Form + Zod 조합:
1. Zod schema 정의
2. `useForm` 훅 사용
3. `components/ui/form.tsx`의 `Form`, `FormField`, `FormItem` 컴포넌트 사용
4. 예제는 `app/examples/forms/page.tsx` 참고

## TypeScript 경로 별칭

`@/*`는 프로젝트 루트로 매핑됨 (`tsconfig.json`):
```typescript
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import type { NavItem } from '@/types'
```

## 성능 최적화 팁

- **클라이언트 컴포넌트**: `'use client'` 필요한 경우만 사용 (이벤트, hooks 필요할 때)
- **Image 최적화**: Next.js `<Image>` 컴포넌트 사용
- **CSS-in-JS 방지**: Tailwind CSS 클래스만 사용
- **번들 크기**: 필요한 라이브러리만 import

## 검증 및 테스트

프로덕션 빌드 성공 확인:
```bash
npm run build
npm start
```

린트 검사:
```bash
npm run lint
```

브라우저에서 수동 테스트:
- 데스크톱/모바일 반응형 확인
- 다크모드 토글 확인
- 네비게이션 링크 및 활성 상태 확인
- 모든 예제 페이지 접근 가능 확인
