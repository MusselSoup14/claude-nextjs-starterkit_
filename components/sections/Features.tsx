import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Zap, Palette, Shield, Code } from 'lucide-react'
import type { Feature } from '@/types'

const features: Feature[] = [
  {
    title: '빠른 성능',
    description: 'Next.js 15의 최신 최적화로 번개 같은 성능을 제공합니다.',
    icon: Zap,
  },
  {
    title: '아름다운 디자인',
    description: 'shadcn/ui와 Tailwind CSS로 만든 세련된 UI.',
    icon: Palette,
  },
  {
    title: '타입 안전성',
    description: 'TypeScript로 개발 중 버그를 사전에 방지합니다.',
    icon: Shield,
  },
  {
    title: '개발자 친화적',
    description: '깔끔한 코드 구조로 빠르게 커스터마이징할 수 있습니다.',
    icon: Code,
  },
]

export function Features() {
  return (
    <section className="py-12 md:py-24 bg-muted/50">
      <div className="container px-4 md:px-6 space-y-12">
        {/* 섹션 헤더 */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tighter">
            주요 기능
          </h2>
          <p className="text-muted-foreground text-lg">
            스타터킷에 포함된 핵심 기능들을 만나보세요.
          </p>
        </div>

        {/* 기능 카드 그리드 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <Card
                key={feature.title}
                className="group border-none bg-background hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <CardHeader className="space-y-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center group-hover:shadow-lg transition-shadow">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                  <CardDescription className="text-base">
                    {feature.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
