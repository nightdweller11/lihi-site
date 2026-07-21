import Image from 'next/image'
import { Phone, Play } from 'lucide-react'
import { Blob, LeafSprig, Squiggle } from '@/components/decorations'

const tags = ['טיפול זוגי', 'גישת המובחנות', 'עו״ד ומגשרת', 'קורסים דיגיטליים']

const stats = [
  { value: '15+', label: 'שנות ניסיון' },
  { value: '1,000+', label: 'זוגות ונשים' },
  { value: '3', label: 'קורסים דיגיטליים' },
]

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* ambient decorations */}
      <LeafSprig className="pointer-events-none absolute right-4 top-10 hidden w-12 rotate-12 text-primary/25 md:block" />
      <LeafSprig className="pointer-events-none absolute left-6 bottom-16 hidden w-16 -rotate-[20deg] text-accent/30 lg:block" />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-14 md:px-6 md:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
        {/* Text */}
        <div className="order-2 text-center lg:order-1 lg:text-right">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-card/70 px-4 py-1.5 text-sm font-semibold text-primary shadow-soft backdrop-blur">
            <LeafSprig className="h-4 w-4" />
            ליהי ארנון יעקב
          </span>

          <h1 className="mt-5 font-heading text-4xl font-bold leading-[1.15] text-balance text-foreground md:text-5xl lg:text-6xl">
            טיפול זוגי לשיקום
            <br />
            <span className="relative inline-block text-primary">
              וחיבור מחדש
              <Squiggle className="absolute -bottom-2 right-0 h-3 w-full" />
            </span>
          </h1>

          <p className="mt-7 text-lg leading-relaxed text-foreground/75 text-pretty md:text-xl">
            מטפלת זוגית בגישת המובחנות. אני מלווה זוגות ונשים למסע של שינוי עמוק – מתלות
            רגשית לזוגיות בוגרת שנבנית מתוך בחירה, לא מתוך חוסר.
          </p>

          <ul className="mt-6 flex flex-wrap justify-center gap-2 lg:justify-start">
            {tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full bg-secondary px-3.5 py-1.5 text-sm font-medium text-secondary-foreground"
              >
                {tag}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <a
              href="#contact"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-8 py-3.5 text-base font-semibold text-primary-foreground shadow-soft transition-all hover:bg-plum hover:shadow-soft-lg"
            >
              <Phone className="h-5 w-5" />
              לתיאום פגישת ייעוץ
            </a>
            <a
              href="#content"
              className="group inline-flex min-h-12 items-center gap-3 rounded-full border border-accent/40 bg-card px-5 py-2.5 font-heading text-base font-bold text-accent shadow-soft transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-accent text-accent-foreground transition-transform group-hover:scale-110">
                <Play className="h-4 w-4 translate-x-px" fill="currentColor" />
              </span>
              פודקאסט ״להתקרב ללב״
            </a>
          </div>

          {/* trust stats */}
          <dl className="mt-10 flex items-center justify-center gap-6 lg:justify-start">
            {stats.map((s, i) => (
              <div key={s.label} className="flex items-center gap-6">
                <div className="text-center lg:text-right">
                  <dt className="font-heading text-2xl font-bold text-primary md:text-3xl">
                    {s.value}
                  </dt>
                  <dd className="mt-0.5 text-xs text-muted-foreground md:text-sm">{s.label}</dd>
                </div>
                {i < stats.length - 1 ? (
                  <span className="h-10 w-px bg-border" aria-hidden="true" />
                ) : null}
              </div>
            ))}
          </dl>
        </div>

        {/* Image */}
        <div className="relative order-1 lg:order-2">
          <Blob className="left-1/2 top-1/2 h-[115%] w-[115%] -translate-x-1/2 -translate-y-1/2 text-lavender" />
          <div className="relative mx-auto max-w-md">
            <div className="overflow-hidden rounded-[2.5rem] border-4 border-card shadow-soft-lg">
              <Image
                src="/images/hero-bg.png"
                alt="ליהי ארנון יעקב, מטפלת זוגית, יושבת בקליניקה"
                width={1023}
                height={1537}
                className="h-full w-full object-cover"
                priority
              />
            </div>

            {/* floating credential badge */}
            <div className="animate-float absolute -bottom-5 right-2 flex items-center gap-3 rounded-2xl border border-border/60 bg-card/95 px-4 py-3 shadow-soft-lg backdrop-blur md:-right-6">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent/15 text-accent">
                <LeafSprig className="h-5 w-5" />
              </span>
              <div className="text-right">
                <p className="font-heading text-sm font-bold text-foreground">גישת המובחנות</p>
                <p className="text-xs text-muted-foreground">טיפול זוגי מבוסס גבולות בריאים</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
