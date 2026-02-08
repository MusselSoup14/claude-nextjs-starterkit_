import Link from 'next/link'
import { Github, Twitter, Mail } from 'lucide-react'
import type { NavItem, SocialLink } from '@/types'

const navItems: NavItem[] = [
  { label: '홈', href: '/' },
  { label: '소개', href: '/about' },
  { label: '연락처', href: '/contact' },
]

const socialLinks: SocialLink[] = [
  {
    name: 'GitHub',
    href: 'https://github.com',
    icon: Github,
  },
  {
    name: 'Twitter',
    href: 'https://twitter.com',
    icon: Twitter,
  },
  {
    name: '이메일',
    href: 'mailto:contact@example.com',
    icon: Mail,
  },
]

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-background/95 py-12">
      <div className="container px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* 컬럼 1: 로고 및 설명 */}
          <div className="space-y-4">
            <div className="font-bold text-lg bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              스타터킷
            </div>
            <p className="text-sm text-muted-foreground">
              Next.js 15와 TypeScript로 만든 모던 웹 스타터킷. 빠르게 시작할 수 있는 기초를 제공합니다.
            </p>
          </div>

          {/* 컬럼 2: 빠른 링크 */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">빠른 링크</h3>
            <nav className="flex flex-col space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* 컬럼 3: 소셜 미디어 */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">연결하기</h3>
            <div className="flex space-x-4">
              {socialLinks.map((link) => {
                const Icon = link.icon
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-foreground transition-colors"
                    aria-label={link.name}
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                )
              })}
            </div>
          </div>
        </div>

        {/* 구분선 및 저작권 */}
        <div className="border-t border-border/40 pt-8">
          <p className="text-xs text-muted-foreground text-center">
            © 2025 모던 웹 스타터킷. 모든 권리 보유.
          </p>
        </div>
      </div>
    </footer>
  )
}
