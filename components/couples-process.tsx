import { MessagesSquare, Target } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { PetalBullet, LeafSprig } from '@/components/decorations'
import { Reveal } from '@/components/reveal'

const benefits = [
  'בניית זוגיות בוגרת ואותנטית המבוססת על קשר אמיתי',
  'הבנת הדפוסים והתרומה של כל צד לדינמיקה החוזרת',
  'שינוי התרומה האישית שיוצר שינוי בכל הזוגיות',
  'תקשורת ישירה ואותנטית שפותחת את הלב',
  'יצירת אינטימיות אמיתית שמעמיקה את הקשר',
]

const pillars = [
  {
    icon: MessagesSquare,
    title: 'התהליך',
    body: 'דרך שאילת שאלות מעמיקות אני עוזרת לזוג להגיע לאמת הפנימית ולהכיר את עצמם ואחד את השנייה לעומק. כולל תרגילי בית וסיכומי פגישה להטמעת השינויים.',
  },
  {
    icon: Target,
    title: 'המטרה',
    body: 'שהזוג יקבל כלים להתמודדות עצמאית ולא יהיה תלוי בטיפול – זוגיות בריאה שממשיכה לצמוח גם אחרי סיום הליווי.',
  },
]

export function CouplesProcess() {
  return (
    <section className="relative overflow-hidden py-16 md:py-24">
      <LeafSprig className="pointer-events-none absolute left-6 top-16 hidden w-14 -rotate-12 text-accent/25 lg:block" />

      <div className="mx-auto max-w-5xl px-4 md:px-6">
        <SectionHeading
          eyebrow="על התהליך הזוגי"
          lead="זוגיות מתוך בחירה,"
          accent="לא מתוך חוסר"
          align="start"
        />

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-start">
          <div className="space-y-4 text-base leading-relaxed text-foreground/85 md:text-lg">
            <p className="text-pretty">
              מטפלת זוגית עם הכשרה מקצועית בטיפול זוגי מבוסס מובחנות. אני מלווה זוגות למסע של שינוי
              עמוק – הן בתוך עצמם והן בזוגיות.
            </p>
            <p className="text-pretty rounded-2xl border-r-4 border-primary bg-secondary/50 p-5">
              <span className="font-semibold text-primary">ההבנה שמנחה אותי: </span>
              הבעיה של זוגות אינה חוסר קרבה, אלא תלות רגשית שמונעת קשר אמיתי. בטיפול אנחנו בונים
              נפרדות בריאה ועצמאות רגשית, כך שהזוגיות נוצרת מתוך בחירה ולא מתוך חוסר.
            </p>
          </div>

          <div className="rounded-3xl border border-border/60 bg-card p-6 shadow-soft md:p-8">
            <h3 className="font-heading text-lg font-bold text-foreground">איך אני עוזרת לזוגות:</h3>
            <ul className="mt-4 space-y-3">
              {benefits.map((item) => (
                <li key={item} className="flex gap-3 text-base leading-relaxed text-foreground/85">
                  <PetalBullet className="mt-1 shrink-0 text-coral" />
                  <span className="text-pretty">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 120}>
              <div className="flex h-full items-start gap-4 rounded-2xl bg-lavender p-6">
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-card text-primary shadow-soft">
                  <p.icon className="h-6 w-6" strokeWidth={1.6} />
                </span>
                <div>
                  <h4 className="font-heading text-base font-bold text-foreground">{p.title}</h4>
                  <p className="mt-2 text-base leading-relaxed text-foreground/80 text-pretty">
                    {p.body}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href="#contact"
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-8 py-3.5 text-base font-semibold text-primary-foreground shadow-soft transition-all hover:bg-plum hover:shadow-soft-lg"
          >
            לקבלת מידע על תהליך זוגי
          </a>
        </div>
      </div>
    </section>
  )
}
