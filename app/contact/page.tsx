import { Metadata } from 'next'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Mail, Phone, MapPin } from 'lucide-react'

export const metadata: Metadata = {
  title: '연락처 | 모던 웹 스타터킷',
  description: '문의사항이 있으신가요? 저희에게 연락주세요.',
}

export default function Contact() {
  return (
    <>
      <Header />
      <main className="flex flex-col">
        {/* 페이지 헤더 */}
        <section className="py-12 md:py-24 border-b border-border/40">
          <div className="container px-4 md:px-6 space-y-6">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tighter">
              연락하기
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              궁금한 점이 있으신가요? 자유롭게 문의하세요.
              가능한 빨리 답변 드리겠습니다.
            </p>
          </div>
        </section>

        {/* 연락처 정보 및 폼 */}
        <section className="py-12 md:py-24 bg-muted/50">
          <div className="container px-4 md:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-4xl mx-auto">
              {/* 연락처 정보 */}
              <div className="space-y-8">
                <div className="space-y-4">
                  <h2 className="text-2xl font-bold">연락처 정보</h2>
                  <p className="text-muted-foreground">
                    다음 방법으로 저희에게 연락할 수 있습니다.
                  </p>
                </div>

                <div className="space-y-4">
                  {/* 이메일 */}
                  <Card className="border-none bg-background">
                    <CardHeader className="flex flex-row items-start space-y-0 gap-4">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center flex-shrink-0">
                        <Mail className="w-5 h-5 text-white" />
                      </div>
                      <div className="space-y-2 flex-1">
                        <CardTitle className="text-base">이메일</CardTitle>
                        <CardDescription>
                          <a
                            href="mailto:contact@example.com"
                            className="text-foreground hover:underline"
                          >
                            contact@example.com
                          </a>
                        </CardDescription>
                      </div>
                    </CardHeader>
                  </Card>

                  {/* 전화 */}
                  <Card className="border-none bg-background">
                    <CardHeader className="flex flex-row items-start space-y-0 gap-4">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center flex-shrink-0">
                        <Phone className="w-5 h-5 text-white" />
                      </div>
                      <div className="space-y-2 flex-1">
                        <CardTitle className="text-base">전화</CardTitle>
                        <CardDescription>
                          <a
                            href="tel:+82-10-1234-5678"
                            className="text-foreground hover:underline"
                          >
                            +82-10-1234-5678
                          </a>
                        </CardDescription>
                      </div>
                    </CardHeader>
                  </Card>

                  {/* 주소 */}
                  <Card className="border-none bg-background">
                    <CardHeader className="flex flex-row items-start space-y-0 gap-4">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-5 h-5 text-white" />
                      </div>
                      <div className="space-y-2 flex-1">
                        <CardTitle className="text-base">주소</CardTitle>
                        <CardDescription className="text-foreground">
                          서울시 강남구 테헤란로 123<br />
                          스타터킷 빌딩 5층
                        </CardDescription>
                      </div>
                    </CardHeader>
                  </Card>
                </div>
              </div>

              {/* 문의 폼 */}
              <div className="space-y-6">
                <div className="space-y-2">
                  <h2 className="text-2xl font-bold">메시지 보내기</h2>
                  <p className="text-muted-foreground">
                    아래 폼을 작성하여 메시지를 보내주세요.
                  </p>
                </div>

                <form className="space-y-4">
                  {/* 이름 */}
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium">
                      이름
                    </label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="이름을 입력하세요"
                      required
                    />
                  </div>

                  {/* 이메일 */}
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium">
                      이메일
                    </label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="이메일을 입력하세요"
                      required
                    />
                  </div>

                  {/* 제목 */}
                  <div className="space-y-2">
                    <label htmlFor="subject" className="text-sm font-medium">
                      제목
                    </label>
                    <Input
                      id="subject"
                      type="text"
                      placeholder="제목을 입력하세요"
                      required
                    />
                  </div>

                  {/* 메시지 */}
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium">
                      메시지
                    </label>
                    <textarea
                      id="message"
                      placeholder="메시지를 입력하세요"
                      rows={5}
                      className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      required
                    />
                  </div>

                  {/* 제출 버튼 */}
                  <Button type="submit" size="lg" className="w-full">
                    메시지 보내기
                  </Button>
                </form>

                <p className="text-xs text-muted-foreground">
                  이 폼은 데모 용도입니다. 실제 제출 기능은 백엔드 구현이 필요합니다.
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
