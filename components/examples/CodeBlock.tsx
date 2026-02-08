'use client'

import { useState } from 'react'
import dynamic from 'next/dynamic'
import { useTheme } from 'next-themes'
import { Copy, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

// 성능 최적화: 동적 로딩
const SyntaxHighlighter = dynamic(
  () => import('react-syntax-highlighter').then((mod) => mod.Prism),
  {
    ssr: false,
    loading: () => <div className="p-4 bg-muted rounded-lg">코드 로딩 중...</div>,
  }
)

interface CodeBlockProps {
  code: string
  language: string
  className?: string
}

export function CodeBlock({ code, language, className }: CodeBlockProps) {
  const [isCopied, setIsCopied] = useState(false)
  const { theme } = useTheme()

  const handleCopy = () => {
    navigator.clipboard.writeText(code)
    setIsCopied(true)
    setTimeout(() => setIsCopied(false), 2000)
  }

  // 다크모드에 따른 테마 선택
  const isDark = theme === 'dark'
  const syntaxTheme = isDark
    ? require('react-syntax-highlighter/dist/esm/styles/prism/atom-dark')
    : require('react-syntax-highlighter/dist/esm/styles/prism/one-light')

  return (
    <div className={cn('relative rounded-lg overflow-hidden border border-border', className)}>
      {/* 코드 표시 */}
      <SyntaxHighlighter
        language={language}
        style={syntaxTheme.default}
        className="!bg-background !m-0 !p-4"
        customStyle={{
          margin: 0,
          padding: '1rem',
          backgroundColor: 'var(--color-bg-secondary, hsl(var(--background)))',
        }}
      >
        {code}
      </SyntaxHighlighter>

      {/* 복사 버튼 */}
      <Button
        variant="ghost"
        size="sm"
        onClick={handleCopy}
        className="absolute top-2 right-2"
        title={isCopied ? '복사됨!' : '코드 복사'}
      >
        {isCopied ? (
          <Check className="h-4 w-4 text-green-500" />
        ) : (
          <Copy className="h-4 w-4" />
        )}
      </Button>
    </div>
  )
}
