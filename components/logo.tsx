import { cn } from '@/lib/utils'

export function Logo({
  className,
  showLeaf = true,
}: {
  className?: string
  showLeaf?: boolean
}) {
  return (
    <span className={cn('inline-flex items-center gap-2', className)}>
      {showLeaf ? (
        <img
          src="/images/logo.svg"
          alt=""
          aria-hidden="true"
          className="h-9 w-auto md:h-10"
        />
      ) : null}
      <span className="font-script leading-[0.85] text-primary">
        <span className="block text-3xl md:text-[2rem]">lihi</span>
        <span className="block text-2xl md:text-3xl">jacob</span>
      </span>
    </span>
  )
}
