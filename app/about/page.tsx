import { Metadata } from 'next'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export const metadata: Metadata = {
  title: '소개 | 모던 웹 스타터킷',
  description: '모던 웹 스타터킷 프로젝트에 대해 알아보세요.',
}

const highlights = [
  {
    title: 'Next.js 15',
    description: '최신 React 서버 컴포넌트와 성능 최적화 기능을 포함합니다.',
  },
  {
    title: 'TypeScript',
    description: '완벽한 타입 안전성으로 개발 중 버그를 사전에 방지합니다.',
  },
  {
    title: 'Tailwind CSS',
    description: '유틸리티 기반 CSS로 빠르고 일관된 디자인을 구현합니다.',
  },
  {
    title: 'shadcn/ui',
    description: '고품질 UI 컴포넌트로 빠른 개발을 지원합니다.',
  },
]

export default function About() {
  return (
    <>
      <Header />
      <main className="flex flex-col">
        {/* 페이지 헤더 */}
        <section className="py-12 md:py-24 border-b border-border/40">
          <div className="container px-4 md:px-6 space-y-6">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tighter">
              이 프로젝트에 대해
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              모던 웹 스타터킷은 Next.js, React, TypeScript, Tailwind CSS를 기반으로 한
              완벽한 시작점입니다. 빠르게 웹사이트를 구축하고 싶은 개발자들을 위해 설계되었습니다.
            </p>
          </div>
        </section>

        {/* 기술 스택 */}
        <section className="py-12 md:py-24 bg-muted/50">
          <div className="container px-4 md:px-6 space-y-12">
            <div className="text-center space-y-4 max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-5xl font-bold tracking-tighter">
                기술 스택
              </h2>
              <p className="text-muted-foreground text-lg">
                최신 기술과 모범 사례로 구성되었습니다.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {highlights.map((highlight) => (
                <Card key={highlight.title} className="border-none bg-background">
                  <CardHeader className="space-y-4">
                    <CardTitle>{highlight.title}</CardTitle>
                    <CardDescription className="text-base">
                      {highlight.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* 특징 섹션 */}
        <section className="py-12 md:py-24">
          <div className="container px-4 md:px-6 space-y-8 max-w-2xl mx-auto">
            <div className="text-center space-y-4">
              <h2 className="text-3xl md:text-5xl font-bold tracking-tighter">
                왜 이 스타터킷을 사용할까요?
              </h2>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <h3 className="text-xl font-semibold">빠른 시작</h3>
                <p className="text-muted-foreground">
                  보일러플레이트 코드 없이 바로 개발을 시작할 수 있습니다.
                  필요한 모든 구성이 사전에 완료되어 있습니다.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-xl font-semibold">깔끔한 구조</h3>
                <p className="text-muted-foreground">
                  일관된 폴더 구조와 명확한 네이밍 컨벤션으로 코드를 쉽게 유지보수할 수 있습니다.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-xl font-semibold">확장 가능</h3>
                <p className="text-muted-foreground">
                  React Hook Form, Zustand, NextAuth 등 필요한 라이브러리를 쉽게 추가할 수 있습니다.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-xl font-semibold">다크모드 지원</h3>
                <p className="text-muted-foreground">
                  next-themes를 통한 완벽한 다크모드 구현으로 사용자 경험을 향상합니다.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
