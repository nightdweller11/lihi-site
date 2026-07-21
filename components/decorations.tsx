import { cn } from '@/lib/utils'

/** Soft organic blob used behind images and cards for layered depth. */
export function Blob({ className }: { className?: string }) {
  return (
    <svg
      className={cn('absolute -z-10', className)}
      viewBox="0 0 480 480"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M411 118c39 55 47 138 20 205s-89 118-159 133-153-6-208-53S-8 279 8 210 71 82 138 46 262 3 322 26s50 37 89 92Z" />
    </svg>
  )
}

/** Delicate two-leaf sprig echoing the brand leaf mark. */
export function LeafSprig({ className }: { className?: string }) {
  return (
    <svg
      className={cn(className)}
      viewBox="0 0 64 96"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M32 92V20" strokeWidth="2.4" />
      <path
        d="M32 40C32 40 14 36 10 18c14-2 22 8 22 22Z"
        fill="currentColor"
        fillOpacity="0.15"
      />
      <path
        d="M32 58C32 58 50 54 54 36c-14-2-22 8-22 22Z"
        fill="currentColor"
        fillOpacity="0.15"
      />
      <path d="M32 30c0-8 5-16 14-22" strokeWidth="2.4" />
    </svg>
  )
}

/** Hand-drawn underline squiggle. */
export function Squiggle({ className }: { className?: string }) {
  return (
    <svg
      className={cn('h-3 w-44 text-squiggle', className)}
      viewBox="0 0 180 12"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M2 7C14 1 26 1 38 7s24 5 36 0 24-5 36 0 24 5 36 0 22-4 32-1"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

/** Small hand-drawn ring/scribble accent for circling words or empty corners. */
export function Sparkle({ className }: { className?: string }) {
  return (
    <svg
      className={cn(className)}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3c.7 4.5 1.8 5.6 6.3 6.3-4.5.7-5.6 1.8-6.3 6.3-.7-4.5-1.8-5.6-6.3-6.3C10.2 8.6 11.3 7.5 12 3Z" />
    </svg>
  )
}

/** Gentle wave divider that sits between two differently colored sections. */
export function WaveDivider({
  className,
  flip = false,
}: {
  className?: string
  flip?: boolean
}) {
  return (
    <svg
      className={cn('block w-full', flip && 'rotate-180', className)}
      viewBox="0 0 1440 60"
      fill="currentColor"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d="M0 32c180-40 360-40 540-14s360 66 540 40 240-52 360-50v52H0Z" />
    </svg>
  )
}

/** A soft petal bullet marker used inside checklists. */
export function PetalBullet({ className }: { className?: string }) {
  return (
    <svg
      className={cn('h-4 w-4', className)}
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M8 1c2.2 2.4 4.6 4.8 7 7-2.4 2.2-4.8 4.6-7 7-2.2-2.4-4.6-4.8-7-7 2.4-2.2 4.8-4.6 7-7Z" />
    </svg>
  )
}
