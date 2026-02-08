# 모던 웹 스타터킷

Next.js 15, React 19, TypeScript, Tailwind CSS로 구성된 현대적인 웹 개발 스타터킷입니다.

## ✨ 주요 기능

### 다크모드 지원
- `next-themes`를 이용한 완벽한 다크모드 구현
- 시스템 테마 자동 감지
- 토글 버튼으로 수동 전환 가능

### 반응형 네비게이션
- **Header**: 고정 네비게이션 바, 현재 페이지 활성 표시
- 모바일에서 햄버거 메뉴 자동 활성화
- **Footer**: 3열 그리드 레이아웃, 소셜 미디어 링크

### 랜딩페이지 섹션
1. **Hero** - 그라디언트 텍스트, CTA 버튼
2. **Features** - 4개 기능 카드 (성능, 디자인, 타입안전성, 개발자친화적)
3. **CTA** - 행동 유도 섹션

### UI 컴포넌트
- shadcn/ui 기반 컴포넌트 (Button, Card, Input, Label)
- lucide-react 아이콘
- Tailwind CSS 스타일링

## 📁 프로젝트 구조

```
├── app/
│   ├── layout.tsx           # ThemeProvider 통합
│   ├── page.tsx             # 홈페이지
│   ├── about/
│   │   └── page.tsx         # 소개 페이지
│   └── contact/
│       └── page.tsx         # 연락처 페이지
├── components/
│   ├── theme/
│   │   ├── ThemeProvider.tsx  # next-themes 래퍼
│   │   └── ThemeToggle.tsx    # 다크모드 토글 버튼
│   ├── layout/
│   │   ├── Header.tsx         # 네비게이션 헤더
│   │   └── Footer.tsx         # 푸터
│   ├── sections/
│   │   ├── Hero.tsx           # 히어로 섹션
│   │   ├── Features.tsx        # 기능 섹션
│   │   └── CTA.tsx            # CTA 섹션
│   └── ui/
│       ├── button.tsx         # shadcn Button
│       ├── card.tsx           # shadcn Card
│       ├── input.tsx          # shadcn Input
│       └── label.tsx          # shadcn Label
├── types/
│   └── index.ts              # 재사용 가능한 타입 정의
├── lib/
│   └── utils.ts              # 유틸리티 함수 (cn)
└── globals.css               # 전역 스타일, 다크모드 CSS 변수
```

## 🚀 시작하기

### 1. 의존성 설치
```bash
npm install
```

### 2. 개발 서버 실행
```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어주세요.

### 3. 프로덕션 빌드
```bash
npm run build
npm start
```

## 🛠️ 기술 스택

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4
- **UI Components**: shadcn/ui
- **Icons**: lucide-react
- **Theme**: next-themes
- **Font**: Geist Sans/Mono (Google Fonts)

## 📱 반응형 디자인

모든 컴포넌트는 완벽한 반응형 디자인을 지원합니다:

- **모바일** (< 768px): 1열 레이아웃, 햄버거 메뉴
- **태블릿** (768px - 1024px): 2열 레이아웃
- **데스크톱** (> 1024px): 최적화된 다열 레이아웃

## 🎨 다크모드 구현

다크모드는 다음과 같이 작동합니다:

1. **시스템 테마 감지**: `enableSystem={true}` 설정으로 사용자의 OS 테마 자동 반영
2. **수동 전환**: Header의 ThemeToggle 버튼으로 light/dark 모드 전환
3. **상태 유지**: localStorage에 사용자의 선택사항 저장
4. **하이드레이션 안전**: SSR 하이드레이션 문제 방지를 위해 mounted 상태 체크

## 📝 코드 스타일 가이드

- **언어**: 한국어 주석 및 문서화
- **들여쓰기**: 2칸 (공백)
- **네이밍**: camelCase (함수/변수), PascalCase (컴포넌트)
- **타입**: TypeScript 사용, `any` 타입 금지
- **컴포넌트**: 재사용성을 고려한 설계

## 🔧 커스터마이징

### 색상 테마 변경
`globals.css`에서 CSS 변수 수정

### 폰트 변경
`layout.tsx`에서 Geist 폰트 대신 다른 폰트 import

### 네비게이션 메뉴 추가
`components/layout/Header.tsx`의 `navItems` 배열에 항목 추가

## 📈 향후 확장 가능성

이 스타터킷은 다음과 같이 확장할 수 있습니다:

- **폼 관리**: React Hook Form + Zod 추가
- **상태관리**: Zustand 추가
- **인증**: NextAuth.js 통합
- **블로그**: MDX 기반 블로그 섹션
- **애니메이션**: Framer Motion 추가
- **다국어**: next-intl 통합
- **CMS 연동**: Sanity, Strapi 등

## ✅ 테스트 결과

모든 기능이 정상 작동합니다:

- ✅ 다크모드 토글 정상
- ✅ 모바일 네비게이션 메뉴 정상
- ✅ 페이지 라우팅 정상
- ✅ TypeScript 컴파일 성공
- ✅ 프로덕션 빌드 성공
- ✅ 반응형 디자인 검증 완료
