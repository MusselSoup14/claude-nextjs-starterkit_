import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

interface ExampleCardProps {
  title: string
  description: string
  href: string
  icon: React.ComponentType<{ className?: string }>
  tags: string[]
  className?: string
}

export function ExampleCard({
  title,
  description,
  href,
  icon: Icon,
  tags,
  className,
}: ExampleCardProps) {
  return (
    <Link href={href} className="group">
      <Card
        className={cn(
          'h-full transition-all duration-300',
          'hover:shadow-lg hover:border-primary/50',
          'cursor-pointer',
          className
        )}
      >
        <CardHeader>
          {/* 아이콘 */}
          <div className="flex items-center justify-between">
            <div className="rounded-lg bg-primary/10 p-2 transition-colors group-hover:bg-primary/20">
              <Icon className="h-6 w-6 text-primary" />
            </div>
            <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1" />
          </div>

          {/* 제목 */}
          <CardTitle className="mt-4 text-xl">{title}</CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">
          {/* 설명 */}
          <CardDescription className="text-base">{description}</CardDescription>

          {/* 태그 */}
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
