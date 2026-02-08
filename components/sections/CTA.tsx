import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

export function CTA() {
  return (
    <section className="py-12 md:py-24 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
      <div className="container px-4 md:px-6 text-center space-y-8">
        <div className="space-y-4 max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tighter">
            지금 바로 시작하세요
          </h2>
          <p className="text-lg text-blue-50 md:text-xl">
            모던 웹 개발을 위한 모든 것이 준비되어 있습니다.
            이 스타터킷으로 여러분의 프로젝트를 시작해보세요.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          <Button size="lg" variant="secondary" asChild>
            <Link href="/about">더 알아보기</Link>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-white text-white hover:bg-white/20"
            asChild
          >
            <Link href="/contact">
              문의하기
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
