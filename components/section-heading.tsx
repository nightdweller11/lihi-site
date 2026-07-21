import { cn } from '@/lib/utils'
import { Squiggle, LeafSprig } from '@/components/decorations'

type SectionHeadingProps = {
  /** Small label above the title. */
  eyebrow?: string
  /** Dark charcoal portion (start of the line) */
  lead?: string
  /** Mauve/plum highlighted portion */
  accent?: string
  className?: string
  align?: 'start' | 'center'
  as?: 'h1' | 'h2' | 'h3'
}

export function SectionHeading({
  eyebrow,
  lead,
  accent,
  className,
  align = 'center',
  as: Tag = 'h2',
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-3',
        align === 'center' ? 'items-center text-center' : 'items-start text-right',
        className,
      )}
    >
      {eyebrow ? (
        <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-1.5 text-sm font-semibold text-secondary-foreground">
          <LeafSprig className="h-4 w-4 text-primary" />
          {eyebrow}
        </span>
      ) : null}

      <Tag className="font-heading text-3xl font-bold leading-tight text-balance md:text-4xl lg:text-[2.75rem]">
        {lead ? <span className="text-foreground">{lead} </span> : null}
        {accent ? <span className="text-primary">{accent}</span> : null}
      </Tag>

      <Squiggle className={cn(align === 'center' ? 'self-center' : 'self-start')} />
    </div>
  )
}
