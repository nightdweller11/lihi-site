import { HeartHandshake, Users, KeyRound, RefreshCw, Sparkles, ArrowLeft } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { Reveal } from '@/components/reveal'

const services = [
  {
    icon: Users,
    title: 'תהליך אישי',
    body: 'מיועד לנשים המתקשות במימוש עצמי וסובלות מדפוסי התנהגות חוזרים הפוגעים בהן שוב ושוב בתחומי החיים השונים.',
  },
  {
    icon: HeartHandshake,
    title: 'תהליך זוגי',
    body: 'תהליך זוגי לשיקום הזוגיות ויצירת זוגיות מספקת, ממלאת ומאושרת.',
  },
  {
    icon: KeyRound,
    title: 'סדנת ״מפתח הלב״ לנשים',
    body: 'סדנה דיגיטלית ייחודית הנותנת כלים מעשיים לנשים לחיזוק עצמי ולשיפור מערכת היחסים עם בן הזוג דרך תקשורת מטיבה ובונה.',
  },
  {
    icon: RefreshCw,
    title: 'קורס דיגיטלי ״זוגיות מחודשת״',
    body: '9 שיעורים מעשיים לזוגות שרוצים לשקם את הקשר דרך תקשורת מקרבת ועבודה פנימית משתפת, בעלות של פחות מ-2 פגישות טיפול.',
  },
  {
    icon: Sparkles,
    title: 'קורס אונליין ״גשר לקשר״',
    body: 'שיטת ״גשר לקשר״ – ריפוי עצמי באמצעות גישור על חלקי הנפש. ללמוד להיות המטפל/ת של עצמך.',
  },
]

const iconTones = [
  'bg-primary/10 text-primary',
  'bg-coral/20 text-coral',
  'bg-accent/15 text-accent',
  'bg-primary/10 text-primary',
  'bg-coral/20 text-coral',
]

export function Services() {
  return (
    <section id="services" className="bg-lavender py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mx-auto max-w-2xl">
          <SectionHeading eyebrow="איך אפשר לעבוד יחד" lead="השירותים" accent="שלי" />
          <p className="mt-4 text-center text-base leading-relaxed text-muted-foreground md:text-lg text-pretty">
            מגוון תהליכים, קורסים וסדנאות – כל אחד מהם מותאם למקום שבו אתם נמצאים במסע הזוגי
            והאישי שלכם.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={(i % 3) * 100} className="h-full">
              <article className="group flex h-full flex-col rounded-3xl border border-border/60 bg-card p-7 text-center shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-soft-lg">
                <span
                  className={`mx-auto inline-flex h-16 w-16 items-center justify-center rounded-2xl transition-transform group-hover:scale-105 ${iconTones[i]}`}
                >
                  <service.icon className="h-8 w-8" strokeWidth={1.5} />
                </span>
                <h3 className="mt-5 font-heading text-xl font-bold text-primary">
                  {service.title}
                </h3>
                <p className="mt-3 flex-1 text-base leading-relaxed text-muted-foreground text-pretty">
                  {service.body}
                </p>
                <a
                  href="#contact"
                  className="mt-5 inline-flex items-center justify-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-plum"
                >
                  לפרטים נוספים
                  <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
