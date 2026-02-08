// 네비게이션 메뉴 아이템 타입
export interface NavItem {
  label: string
  href: string
}

// 기능 카드 타입
export interface Feature {
  title: string
  description: string
  icon: React.ComponentType<{ className?: string }>
}

// 소셜 링크 타입
export interface SocialLink {
  name: string
  href: string
  icon: React.ComponentType<{ className?: string }>
}
