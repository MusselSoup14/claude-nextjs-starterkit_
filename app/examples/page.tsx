import { FileText, Palette } from 'lucide-react'
import { ExampleCard } from '@/components/examples/ExampleCard'

const examples = [
  {
    title: '폼 예제',
    description: 'React Hook Form과 Zod를 사용한 폼 검증 및 제출 처리',
    href: '/examples/forms',
    icon: FileText,
    tags: ['React Hook Form', 'Zod', 'Validation'],
  },
  {
    title: 'UI 컴포넌트',
    description: 'shadcn/ui 컴포넌트 쇼케이스 및 사용 예제',
    href: '/examples/components',
    icon: Palette,
    tags: ['shadcn/ui', 'Design System'],
  },
]

export default function ExamplesPage() {
  return (
    <main className="min-h-screen">
      {/* Hero 섹션 */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-background to-background/80">
        <div className="container px-4 md:px-6">
          <div className="max-w-2xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
              예제 둘러보기
            </h1>
            <p className="text-lg text-muted-foreground">
              실전에서 바로 사용할 수 있는 예제 모음입니다.
              <br />
              코드를 복사하여 프로젝트에 바로 적용하세요.
            </p>
          </div>
        </div>
      </section>

      {/* 예제 카드 그리드 */}
      <section className="py-12 md:py-16">
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {examples.map((example) => (
              <ExampleCard key={example.href} {...example} />
            ))}
          </div>
        </div>
      </section>

      {/* 추가 정보 섹션 */}
      <section className="py-12 md:py-16 bg-muted/50">
        <div className="container px-4 md:px-6">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold mb-6">이 예제들을 선택한 이유</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h3 className="font-semibold text-lg">실용성</h3>
                <p className="text-sm text-muted-foreground">
                  실제 프로젝트에서 자주 사용되는 패턴들을 담았습니다.
                </p>
              </div>
              <div className="space-y-3">
                <h3 className="font-semibold text-lg">학습 친화적</h3>
                <p className="text-sm text-muted-foreground">
                  단계별 설명과 코드 스니펫으로 쉽게 학습할 수 있습니다.
                </p>
              </div>
              <div className="space-y-3">
                <h3 className="font-semibold text-lg">복사 가능</h3>
                <p className="text-sm text-muted-foreground">
                  모든 코드를 한 번의 클릭으로 복사할 수 있습니다.
                </p>
              </div>
              <div className="space-y-3">
                <h3 className="font-semibold text-lg">확장 가능</h3>
                <p className="text-sm text-muted-foreground">
                  예제를 바탕으로 자신의 프로젝트에 맞게 확장할 수 있습니다.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
