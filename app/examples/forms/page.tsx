'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Switch } from '@/components/ui/switch'
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { CodeBlock } from '@/components/examples/CodeBlock'

// 로그인 폼 스키마
const loginSchema = z.object({
  email: z.string().email('올바른 이메일을 입력하세요'),
  password: z.string().min(8, '비밀번호는 최소 8자 이상이어야 합니다'),
})

type LoginFormData = z.infer<typeof loginSchema>

// 회원가입 폼 스키마
const signupSchema = z.object({
  name: z.string().min(2, '이름은 최소 2자 이상이어야 합니다'),
  email: z.string().email('올바른 이메일을 입력하세요'),
  country: z.string().min(1, '국가를 선택하세요'),
  bio: z.string().optional(),
  terms: z.boolean().refine((val) => val === true, {
    message: '약관에 동의해야 합니다',
  }),
  gender: z.enum(['male', 'female', 'other']),
  newsletter: z.boolean(),
})

type SignupFormData = z.infer<typeof signupSchema>

// 로그인 폼 컴포넌트
function LoginFormExample() {
  const form = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  })

  function onSubmit(values: LoginFormData) {
    console.log('로그인 데이터:', values)
    alert(`로그인 시도: ${values.email}`)
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        {/* 이메일 필드 */}
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>이메일</FormLabel>
              <FormControl>
                <Input placeholder="example@email.com" type="email" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* 비밀번호 필드 */}
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>비밀번호</FormLabel>
              <FormControl>
                <Input placeholder="최소 8자" type="password" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" className="w-full">
          로그인
        </Button>
      </form>
    </Form>
  )
}

// 회원가입 폼 컴포넌트
function SignupFormExample() {
  const form = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      name: '',
      email: '',
      country: '',
      bio: '',
      terms: false,
      gender: 'other',
      newsletter: false,
    },
  })

  function onSubmit(values: SignupFormData) {
    console.log('회원가입 데이터:', values)
    alert(`회원가입 시도: ${values.name} (${values.email})`)
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        {/* 이름 필드 */}
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>이름</FormLabel>
              <FormControl>
                <Input placeholder="홍길동" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* 이메일 필드 */}
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>이메일</FormLabel>
              <FormControl>
                <Input placeholder="example@email.com" type="email" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* 국가 선택 필드 */}
        <FormField
          control={form.control}
          name="country"
          render={({ field }) => (
            <FormItem>
              <FormLabel>국가</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="국가를 선택하세요" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="kr">대한민국</SelectItem>
                  <SelectItem value="us">미국</SelectItem>
                  <SelectItem value="jp">일본</SelectItem>
                  <SelectItem value="cn">중국</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* 자기소개 필드 */}
        <FormField
          control={form.control}
          name="bio"
          render={({ field }) => (
            <FormItem>
              <FormLabel>자기소개</FormLabel>
              <FormControl>
                <Textarea placeholder="자신을 소개해주세요 (선택사항)" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* 성별 라디오 버튼 */}
        <FormField
          control={form.control}
          name="gender"
          render={({ field }) => (
            <FormItem>
              <FormLabel>성별</FormLabel>
              <FormControl>
                <RadioGroup onValueChange={field.onChange} defaultValue={field.value}>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="male" id="male" />
                    <Label htmlFor="male" className="font-normal cursor-pointer">
                      남성
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="female" id="female" />
                    <Label htmlFor="female" className="font-normal cursor-pointer">
                      여성
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="other" id="other" />
                    <Label htmlFor="other" className="font-normal cursor-pointer">
                      기타
                    </Label>
                  </div>
                </RadioGroup>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* 약관 동의 체크박스 */}
        <FormField
          control={form.control}
          name="terms"
          render={({ field }) => (
            <FormItem className="flex flex-row items-center space-x-3 space-y-0">
              <FormControl>
                <Checkbox checked={field.value} onCheckedChange={field.onChange} />
              </FormControl>
              <div className="space-y-1 leading-none">
                <FormLabel className="cursor-pointer font-normal">
                  서비스 약관에 동의합니다
                </FormLabel>
              </div>
            </FormItem>
          )}
        />

        {/* 뉴스레터 구독 스위치 */}
        <FormField
          control={form.control}
          name="newsletter"
          render={({ field }) => (
            <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
              <div className="space-y-0.5">
                <FormLabel className="font-normal">뉴스레터 구독</FormLabel>
                <FormDescription>
                  주간 뉴스레터를 받을 수 있습니다.
                </FormDescription>
              </div>
              <FormControl>
                <Switch checked={field.value} onCheckedChange={field.onChange} />
              </FormControl>
            </FormItem>
          )}
        />

        <Button type="submit" className="w-full">
          회원가입
        </Button>
      </form>
    </Form>
  )
}

const loginFormCode = `import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

// Zod 스키마 정의
const loginSchema = z.object({
  email: z.string().email('올바른 이메일을 입력하세요'),
  password: z.string().min(8, '비밀번호는 최소 8자 이상이어야 합니다'),
})

type LoginFormData = z.infer<typeof loginSchema>

export function LoginForm() {
  // React Hook Form 초기화
  const form = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  })

  // 폼 제출 핸들러
  function onSubmit(values: LoginFormData) {
    console.log('제출된 데이터:', values)
    // API 호출 등의 로직 추가
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>이메일</FormLabel>
              <FormControl>
                <Input type="email" placeholder="example@email.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>비밀번호</FormLabel>
              <FormControl>
                <Input type="password" placeholder="최소 8자" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit">로그인</Button>
      </form>
    </Form>
  )
}`

export default function FormsPage() {
  return (
    <main className="min-h-screen">
      {/* 헤더 섹션 */}
      <section className="py-12 md:py-16 border-b border-border/40">
        <div className="container px-4 md:px-6">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-bold tracking-tight mb-4">폼 예제</h1>
            <p className="text-lg text-muted-foreground">
              React Hook Form과 Zod를 활용한 폼 검증 및 제출 처리
            </p>
          </div>
        </div>
      </section>

      {/* 콘텐츠 섹션 */}
      <section className="py-12 md:py-16">
        <div className="container px-4 md:px-6">
          {/* 로그인 폼 예제 */}
          <div className="mb-16">
            <h2 className="text-2xl font-bold mb-8">예제 1: 기본 로그인 폼</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* 폼 데모 */}
              <div className="border border-border rounded-lg p-6 h-fit">
                <h3 className="font-semibold mb-6">실시간 데모</h3>
                <LoginFormExample />
              </div>

              {/* 코드 */}
              <div className="space-y-4">
                <h3 className="font-semibold">코드 예제</h3>
                <CodeBlock code={loginFormCode} language="typescript" />
              </div>
            </div>
          </div>

          {/* 구분선 */}
          <div className="border-t border-border/40 my-16" />

          {/* 회원가입 폼 예제 */}
          <div>
            <h2 className="text-2xl font-bold mb-8">예제 2: 종합 회원가입 폼</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* 폼 데모 */}
              <div className="border border-border rounded-lg p-6 h-fit">
                <h3 className="font-semibold mb-6">실시간 데모</h3>
                <SignupFormExample />
              </div>

              {/* 설명 */}
              <div className="space-y-4">
                <h3 className="font-semibold">포함된 기능</h3>
                <ul className="space-y-3">
                  <li className="flex gap-3">
                    <span className="text-primary font-semibold">✓</span>
                    <span className="text-sm">텍스트 입력 (이름, 이메일)</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-primary font-semibold">✓</span>
                    <span className="text-sm">선택 필드 (국가 선택)</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-primary font-semibold">✓</span>
                    <span className="text-sm">긴 텍스트 입력 (자기소개)</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-primary font-semibold">✓</span>
                    <span className="text-sm">라디오 버튼 (성별 선택)</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-primary font-semibold">✓</span>
                    <span className="text-sm">체크박스 (약관 동의)</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-primary font-semibold">✓</span>
                    <span className="text-sm">스위치 (뉴스레터 구독)</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-primary font-semibold">✓</span>
                    <span className="text-sm">복합 검증 (모든 필드 검증)</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* 팁 섹션 */}
          <div className="mt-16 p-6 bg-muted rounded-lg space-y-4">
            <h3 className="font-semibold">💡 팁: React Hook Form 사용하기</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                • <span className="font-medium">useForm</span>으로 폼 상태 관리: 불필요한 re-render 최소화
              </li>
              <li>
                • <span className="font-medium">zodResolver</span>로 검증: Zod 스키마로 타입 안전성 확보
              </li>
              <li>
                • <span className="font-medium">FormField</span> 컴포넌트: 일관된 폼 구조 유지
              </li>
              <li>
                • <span className="font-medium">FormMessage</span>로 에러 표시: 사용자 경험 개선
              </li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  )
}
