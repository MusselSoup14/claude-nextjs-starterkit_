import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

export function Hero() {
  return (
    <section className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center overflow-hidden bg-background">
      {/* 배경 그라디언트 효과 */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-blue-50 via-transparent to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),rgba(139,92,246,0.1))] dark:bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.05),rgba(139,92,246,0.05))]" />

      <div className="container px-4 md:px-6 py-12 md:py-24 text-center space-y-8">
        {/* 메인 헤드라인 */}
        <div className="space-y-4">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter">
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              현대적인 웹의 시작
            </span>
          </h1>

          {/* 서브 텍스트 */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Next.js 15, React 19, TypeScript, Tailwind CSS로 구성된 모던 스타터킷.
            빠르게 시작하고 쉽게 커스터마이징할 수 있습니다.
          </p>
        </div>

        {/* CTA 버튼 */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          <Button size="lg" className="group">
            시작하기
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
          <Button size="lg" variant="outline">
            문의하기
          </Button>
        </div>

        {/* 통계 또는 배지 */}
        <div className="flex flex-col md:flex-row justify-center gap-8 pt-8 text-sm text-muted-foreground">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 rounded-full bg-blue-600" />
            <span>TypeScript 지원</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 rounded-full bg-purple-600" />
            <span>반응형 디자인</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 rounded-full bg-pink-600" />
            <span>다크모드 지원</span>
          </div>
        </div>
      </div>
    </section>
  )
}
