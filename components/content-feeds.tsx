import { Music2, Play, Headphones, ArrowLeft } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { Reveal } from '@/components/reveal'

const feeds = [
  {
    icon: Headphones,
    title: 'פודקאסט ״להתקרב ללב״',
    description: 'שיחות מעמיקות על זוגיות, מובחנות וריפוי הקשר – להאזנה בכל מקום ובכל זמן.',
    cta: 'להאזנה לפרקים',
    href: '#contact',
    tone: 'plum',
    badge: 'הפודקאסט שלי',
  },
  {
    icon: Music2,
    title: 'טיק-טוק',
    description: 'טיפים קצרים, תובנות מהקליניקה וכלים מעשיים לזוגיות בריאה יותר – במנות קטנות.',
    cta: 'למעבר לטיק-טוק',
    href: '#contact',
    tone: 'teal',
    badge: '@lihi.jacob',
  },
  {
    icon: Play,
    title: 'ערוץ היוטיוב',
    description: 'סרטונים מלאים, הרצאות ותכנים מעמיקים על הדרך לזוגיות מתוך בחירה.',
    cta: 'למעבר ליוטיוב',
    href: '#contact',
    tone: 'coral',
    badge: 'ערוץ היוטיוב',
  },
] as const

const toneStyles = {
  plum: {
    band: 'bg-primary',
    bandText: 'text-primary-foreground',
    icon: 'bg-primary/12 text-primary',
    cta: 'text-primary hover:text-plum',
  },
  teal: {
    band: 'bg-accent',
    bandText: 'text-accent-foreground',
    icon: 'bg-accent/15 text-accent',
    cta: 'text-accent hover:opacity-80',
  },
  coral: {
    band: 'bg-coral',
    bandText: 'text-foreground',
    icon: 'bg-coral/20 text-coral',
    cta: 'text-coral hover:opacity-80',
  },
} as const

export function ContentFeeds() {
  return (
    <section id="content" className="relative overflow-hidden py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mx-auto max-w-2xl">
          <SectionHeading eyebrow="עקבו אחריי" lead="תכנים" accent="שאני משתפת" />
          <p className="mt-4 text-center text-base leading-relaxed text-muted-foreground md:text-lg text-pretty">
            הישארו מחוברים לתכנים שיעזרו לכם לחזק את הזוגיות ואת עצמכם – בפודקאסט, בטיק-טוק
            וביוטיוב.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {feeds.map((feed, i) => {
            const t = toneStyles[feed.tone]
            return (
              <Reveal key={feed.title} delay={i * 120}>
                <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border/60 bg-card shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-soft-lg">
                  <div className={`flex items-center justify-between px-6 py-3 ${t.band} ${t.bandText}`}>
                    <span className="text-sm font-semibold">{feed.badge}</span>
                    <feed.icon className="h-5 w-5" fill={feed.tone === 'coral' ? 'currentColor' : 'none'} />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <span className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl ${t.icon}`}>
                      <feed.icon className="h-7 w-7" />
                    </span>
                    <h3 className="mt-5 font-heading text-xl font-bold text-foreground">
                      {feed.title}
                    </h3>
                    <p className="mt-2 flex-1 text-base leading-relaxed text-muted-foreground text-pretty">
                      {feed.description}
                    </p>
                    <a
                      href={feed.href}
                      className={`mt-5 inline-flex items-center gap-1.5 text-sm font-semibold transition-colors ${t.cta}`}
                    >
                      {feed.cta}
                      <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                    </a>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
