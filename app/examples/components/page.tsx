'use client'

import { useState } from 'react'
import { AlertCircle, CheckCircle2, Info, AlertTriangle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Separator } from '@/components/ui/separator'
import { Progress } from '@/components/ui/progress'
import { Skeleton } from '@/components/ui/skeleton'
import { CodeBlock } from '@/components/examples/CodeBlock'

export default function ComponentsPage() {
  const [dialogOpen, setDialogOpen] = useState(false)
  const [sheetOpen, setSheetOpen] = useState(false)
  const [progress, setProgress] = useState(33)

  return (
    <main className="min-h-screen">
      {/* 헤더 섹션 */}
      <section className="py-12 md:py-16 border-b border-border/40">
        <div className="container px-4 md:px-6">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-bold tracking-tight mb-4">UI 컴포넌트 쇼케이스</h1>
            <p className="text-lg text-muted-foreground">
              shadcn/ui 컴포넌트 라이브러리를 활용한 다양한 UI 요소들
            </p>
          </div>
        </div>
      </section>

      {/* 컴포넌트 섹션 */}
      <section className="py-12 md:py-16">
        <div className="container px-4 md:px-6">
          <Tabs defaultValue="basic" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="basic">기본 컴포넌트</TabsTrigger>
              <TabsTrigger value="feedback">피드백</TabsTrigger>
              <TabsTrigger value="layout">레이아웃</TabsTrigger>
            </TabsList>

            {/* 기본 컴포넌트 탭 */}
            <TabsContent value="basic" className="space-y-8">
              {/* Button */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold">Button</h3>
                <div className="border border-border rounded-lg p-6 space-y-4">
                  <div className="flex flex-wrap gap-2">
                    <Button>Default</Button>
                    <Button variant="secondary">Secondary</Button>
                    <Button variant="destructive">Destructive</Button>
                    <Button variant="outline">Outline</Button>
                    <Button variant="ghost">Ghost</Button>
                    <Button variant="link">Link</Button>
                  </div>
                  <Separator />
                  <div className="flex flex-wrap gap-2">
                    <Button size="sm">Small</Button>
                    <Button>Default</Button>
                    <Button size="lg">Large</Button>
                  </div>
                </div>
                <CodeBlock
                  code={`<Button>Default</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="destructive">Destructive</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="link">Link</Button>`}
                  language="jsx"
                />
              </div>

              {/* Badge */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold">Badge</h3>
                <div className="border border-border rounded-lg p-6">
                  <div className="flex flex-wrap gap-2">
                    <Badge>Default</Badge>
                    <Badge variant="secondary">Secondary</Badge>
                    <Badge variant="destructive">Destructive</Badge>
                    <Badge variant="outline">Outline</Badge>
                  </div>
                </div>
                <CodeBlock
                  code={`<Badge>Default</Badge>
<Badge variant="secondary">Secondary</Badge>
<Badge variant="destructive">Destructive</Badge>
<Badge variant="outline">Outline</Badge>`}
                  language="jsx"
                />
              </div>

              {/* Card */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold">Card</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card>
                    <CardHeader>
                      <CardTitle>카드 제목</CardTitle>
                      <CardDescription>카드 설명 텍스트</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">카드의 메인 콘텐츠가 여기에 들어갑니다.</p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>추천 기능</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm">
                        <li>✓ 깔끔한 디자인</li>
                        <li>✓ 반응형 레이아웃</li>
                        <li>✓ 다크모드 지원</li>
                        <li>✓ 타입 안전성</li>
                      </ul>
                    </CardContent>
                  </Card>
                </div>
                <CodeBlock
                  code={`<Card>
  <CardHeader>
    <CardTitle>카드 제목</CardTitle>
    <CardDescription>카드 설명</CardDescription>
  </CardHeader>
  <CardContent>
    <p>카드의 메인 콘텐츠</p>
  </CardContent>
</Card>`}
                  language="jsx"
                />
              </div>

              {/* Input & Label */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold">Input & Label</h3>
                <div className="border border-border rounded-lg p-6 space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="input-example">입력 필드</Label>
                    <Input id="input-example" placeholder="텍스트를 입력하세요" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="input-disabled">비활성화된 입력</Label>
                    <Input id="input-disabled" placeholder="입력 불가" disabled />
                  </div>
                </div>
                <CodeBlock
                  code={`<Label htmlFor="input">라벨 텍스트</Label>
<Input
  id="input"
  placeholder="텍스트를 입력하세요"
  type="email"
/>`}
                  language="jsx"
                />
              </div>
            </TabsContent>

            {/* 피드백 컴포넌트 탭 */}
            <TabsContent value="feedback" className="space-y-8">
              {/* Alert */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold">Alert</h3>
                <div className="space-y-3">
                  <Alert>
                    <Info className="h-4 w-4" />
                    <AlertTitle>정보</AlertTitle>
                    <AlertDescription>이것은 정보 알림입니다. 중요한 정보를 표시할 때 사용합니다.</AlertDescription>
                  </Alert>

                  <Alert className="border-green-500 bg-green-50 dark:bg-green-950">
                    <CheckCircle2 className="h-4 w-4 text-green-600" />
                    <AlertTitle>성공</AlertTitle>
                    <AlertDescription className="text-green-800 dark:text-green-200">
                      작업이 성공적으로 완료되었습니다.
                    </AlertDescription>
                  </Alert>

                  <Alert className="border-yellow-500 bg-yellow-50 dark:bg-yellow-950">
                    <AlertTriangle className="h-4 w-4 text-yellow-600" />
                    <AlertTitle>경고</AlertTitle>
                    <AlertDescription className="text-yellow-800 dark:text-yellow-200">
                      주의가 필요합니다. 이 작업을 다시 확인하세요.
                    </AlertDescription>
                  </Alert>

                  <Alert className="border-red-500 bg-red-50 dark:bg-red-950">
                    <AlertCircle className="h-4 w-4 text-red-600" />
                    <AlertTitle>오류</AlertTitle>
                    <AlertDescription className="text-red-800 dark:text-red-200">
                      오류가 발생했습니다. 다시 시도해주세요.
                    </AlertDescription>
                  </Alert>
                </div>
                <CodeBlock
                  code={`<Alert>
  <Info className="h-4 w-4" />
  <AlertTitle>제목</AlertTitle>
  <AlertDescription>
    알림 내용
  </AlertDescription>
</Alert>`}
                  language="jsx"
                />
              </div>

              {/* Progress */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold">Progress</h3>
                <div className="border border-border rounded-lg p-6 space-y-4">
                  <div>
                    <p className="text-sm font-medium mb-2">진행률: {progress}%</p>
                    <Progress value={progress} className="w-full" />
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setProgress(Math.max(0, progress - 10))}
                    >
                      감소
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setProgress(Math.min(100, progress + 10))}
                    >
                      증가
                    </Button>
                  </div>
                </div>
                <CodeBlock
                  code={`<Progress value={progress} className="w-full" />`}
                  language="jsx"
                />
              </div>

              {/* Skeleton */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold">Skeleton</h3>
                <div className="border border-border rounded-lg p-6 space-y-4">
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                  </div>
                  <Separator />
                  <div className="flex gap-4">
                    <Skeleton className="h-12 w-12 rounded-full" />
                    <div className="space-y-2 flex-1">
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-3/4" />
                    </div>
                  </div>
                </div>
                <CodeBlock
                  code={`<Skeleton className="h-4 w-full" />
<Skeleton className="h-12 w-12 rounded-full" />`}
                  language="jsx"
                />
              </div>
            </TabsContent>

            {/* 레이아웃 컴포넌트 탭 */}
            <TabsContent value="layout" className="space-y-8">
              {/* Dialog */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold">Dialog (모달)</h3>
                <div className="border border-border rounded-lg p-6">
                  <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                    <DialogTrigger asChild>
                      <Button>모달 열기</Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>모달 다이얼로그</DialogTitle>
                        <DialogDescription>
                          모달 대화상자를 표시합니다. 취소 또는 확인을 선택할 수 있습니다.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="py-4">
                        <p className="text-sm text-muted-foreground">
                          이 모달은 사용자의 주의를 끌고 중요한 결정을 요구할 때 사용합니다.
                        </p>
                      </div>
                      <div className="flex justify-end gap-2">
                        <Button variant="outline" onClick={() => setDialogOpen(false)}>
                          취소
                        </Button>
                        <Button onClick={() => setDialogOpen(false)}>
                          확인
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
                <CodeBlock
                  code={`<Dialog>
  <DialogTrigger asChild>
    <Button>모달 열기</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>제목</DialogTitle>
      <DialogDescription>설명</DialogDescription>
    </DialogHeader>
    {/* 콘텐츠 */}
  </DialogContent>
</Dialog>`}
                  language="jsx"
                />
              </div>

              {/* Sheet */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold">Sheet (사이드 패널)</h3>
                <div className="border border-border rounded-lg p-6">
                  <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
                    <SheetTrigger asChild>
                      <Button>패널 열기</Button>
                    </SheetTrigger>
                    <SheetContent>
                      <SheetHeader>
                        <SheetTitle>사이드 패널</SheetTitle>
                        <SheetDescription>
                          화면 측면에서 나타나는 슬라이드 패널입니다.
                        </SheetDescription>
                      </SheetHeader>
                      <div className="py-6">
                        <p className="text-sm text-muted-foreground">
                          네비게이션 메뉴나 추가 옵션을 표시할 때 유용합니다.
                        </p>
                      </div>
                      <div className="flex justify-end gap-2 mt-6">
                        <Button
                          variant="outline"
                          onClick={() => setSheetOpen(false)}
                        >
                          닫기
                        </Button>
                      </div>
                    </SheetContent>
                  </Sheet>
                </div>
                <CodeBlock
                  code={`<Sheet>
  <SheetTrigger asChild>
    <Button>패널 열기</Button>
  </SheetTrigger>
  <SheetContent>
    <SheetHeader>
      <SheetTitle>제목</SheetTitle>
      <SheetDescription>설명</SheetDescription>
    </SheetHeader>
    {/* 콘텐츠 */}
  </SheetContent>
</Sheet>`}
                  language="jsx"
                />
              </div>

              {/* Separator */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold">Separator (구분선)</h3>
                <div className="border border-border rounded-lg p-6 space-y-4">
                  <div>
                    <p className="text-sm font-medium">섹션 1</p>
                    <Separator className="my-4" />
                    <p className="text-sm font-medium">섹션 2</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium">좌측</p>
                    <div className="flex gap-4 items-center">
                      <span>콘텐츠</span>
                      <Separator orientation="vertical" className="h-6" />
                      <span>콘텐츠</span>
                    </div>
                  </div>
                </div>
                <CodeBlock
                  code={`<!-- 수평 구분선 -->
<Separator className="my-4" />

<!-- 수직 구분선 -->
<Separator orientation="vertical" className="h-6" />`}
                  language="jsx"
                />
              </div>

              {/* Tabs */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold">Tabs (탭)</h3>
                <div className="border border-border rounded-lg p-6">
                  <Tabs defaultValue="tab1" className="w-full">
                    <TabsList className="grid w-full grid-cols-3">
                      <TabsTrigger value="tab1">탭 1</TabsTrigger>
                      <TabsTrigger value="tab2">탭 2</TabsTrigger>
                      <TabsTrigger value="tab3">탭 3</TabsTrigger>
                    </TabsList>
                    <TabsContent value="tab1" className="mt-4">
                      <p className="text-sm text-muted-foreground">첫 번째 탭의 콘텐츠입니다.</p>
                    </TabsContent>
                    <TabsContent value="tab2" className="mt-4">
                      <p className="text-sm text-muted-foreground">두 번째 탭의 콘텐츠입니다.</p>
                    </TabsContent>
                    <TabsContent value="tab3" className="mt-4">
                      <p className="text-sm text-muted-foreground">세 번째 탭의 콘텐츠입니다.</p>
                    </TabsContent>
                  </Tabs>
                </div>
                <CodeBlock
                  code={`<Tabs defaultValue="tab1">
  <TabsList>
    <TabsTrigger value="tab1">탭 1</TabsTrigger>
    <TabsTrigger value="tab2">탭 2</TabsTrigger>
  </TabsList>
  <TabsContent value="tab1">내용 1</TabsContent>
  <TabsContent value="tab2">내용 2</TabsContent>
</Tabs>`}
                  language="jsx"
                />
              </div>
            </TabsContent>
          </Tabs>

          {/* 팁 섹션 */}
          <div className="mt-16 p-6 bg-muted rounded-lg space-y-4">
            <h3 className="font-semibold">💡 팁: shadcn/ui 컴포넌트 사용하기</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                • 모든 컴포넌트는 <span className="font-medium">Tailwind CSS</span>로 스타일링되어 있습니다.
              </li>
              <li>
                • 컴포넌트는 <span className="font-medium">완전히 커스터마이징 가능</span>합니다.
              </li>
              <li>
                • <span className="font-medium">어두운 모드</span>를 자동으로 지원합니다.
              </li>
              <li>
                • 컴포넌트 소스 코드를 프로젝트에 복사하므로 <span className="font-medium">의존성이 최소화</span>됩니다.
              </li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  )
}
