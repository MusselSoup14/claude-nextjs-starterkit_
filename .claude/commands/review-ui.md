---
description: 'UI/UX 관점에서 컴포넌트와 페이지를 리뷰합니다'
allowed-tools:
  [
    'Read(*)',
    'Glob(*)',
    'Grep(*)',
  ]
---

# Claude 명령어: Review UI

UI/UX 관점에서 컴포넌트, 페이지, 스타일을 리뷰합니다.

## 사용법

```
/review-ui [파일 경로]
```

**예시:**
```
/review-ui components/layout/Header.tsx
/review-ui app/page.tsx
```

## 리뷰 항목

### 1. 접근성 (Accessibility)
- ARIA 레이블 및 속성 사용
- 키보드 네비게이션 지원
- 색상 대비 (WCAG 기준)
- 시맨틱 HTML 사용 (버튼, 링크, 헤더 등)
- 포커스 상태 시각화
- alt 텍스트 (이미지)

### 2. 반응형 디자인 (Responsive)
- 모바일 우선 설계
- Tailwind 반응형 클래스 사용 (md:, lg:, sm:)
- 모바일/태블릿/데스크톱 레이아웃 확인
- 터치 타겟 크기 (최소 44x44px)
- 오버플로우 및 스크롤 처리
- 유연한 그리드/플렉스 레이아웃

### 3. 사용자 경험 (UX)
- 피드백 상태 (로딩, 에러, 성공)
- 명확한 행동 유도 (버튼 레이블)
- 폼 입력 검증 및 에러 메시지
- 일관된 인터랙션 패턴
- 성능 (버벅임 없는 애니메이션)
- 다크모드 지원 확인

### 4. 디자인 일관성 (Design Consistency)
- shadcn/ui 컴포넌트 활용
- 일관된 컬러 사용 (CSS 변수)
- 일관된 타이포그래피 (크기, 웨이트)
- 일관된 공백 (Tailwind 스페이싱)
- 일관된 보더/라운드 (radius)
- 디자인 시스템 준수

### 5. 성능 (Performance)
- 불필요한 리렌더링
- 이미지 최적화 (Next.js Image)
- CSS-in-JS 회피 (Tailwind 사용)
- 번들 크기 (필요한 라이브러리만)
- 애니메이션 최적화 (transform, opacity)

### 6. Tailwind CSS 사용
- 커스텀 클래스 최소화
- 유틸리티 클래스 조합
- 어두운 모드 클래스 (dark:)
- 일관된 간격 (spacing scale)
- 색상 팔레트 일관성

### 7. shadcn/ui 패턴
- 적절한 컴포넌트 선택
- 컴포넌트 Props 올바른 사용
- 커스터마이징 방식 (className 병합)
- 폼 통합 (Form, FormField)
- 접근성 지원 확인

## 체크리스트

- [ ] 모든 대화형 요소가 접근 가능한가?
- [ ] 모바일에서 정상 작동하는가?
- [ ] 다크모드 스타일이 적용되었는가?
- [ ] shadcn/ui 컴포넌트가 올바르게 사용되었는가?
- [ ] Tailwind 클래스가 일관적인가?
- [ ] 색상 대비가 충분한가?
- [ ] 터치 타겟이 충분히 큰가? (44x44px)
- [ ] 로딩/에러 상태가 표시되는가?
- [ ] 이미지가 최적화되었는가?
- [ ] 불필요한 중복 코드가 없는가?

## 피드백 형식

```
✅ 좋은 점:
- [구체적인 칭찬]

⚠️ 개선 사항:
- [개선 항목 1]: [이유/권장사항]
- [개선 항목 2]: [이유/권장사항]

🎨 디자인 제안:
- [시각적 개선 사항]
```

## 참고사항

- CLAUDE.md의 기술 스택 준수: Next.js 15, React 19, Tailwind CSS 4, shadcn/ui
- 반응형 필수 (프로젝트 요구사항)
- 다크모드 지원 필수 (next-themes 사용)
- TypeScript strict mode 준수
