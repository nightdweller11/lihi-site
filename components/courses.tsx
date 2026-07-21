import { MonitorPlay, CalendarCheck, MessageCircleHeart, Sparkles } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { PetalBullet } from '@/components/decorations'
import { Reveal } from '@/components/reveal'

const courses = [
  {
    tag: 'קורס לריפוי עצמי',
    title: 'קורס ״גשר לקשר״',
    subtitle: 'למד/י לטפל בעצמך',
    intro:
      'שיטה ייחודית שפיתחתי המאפשרת לכל אדם להפוך להיות המטפל של עצמו. 9 שיעורים מעמיקים שיובילו אתכם ממלחמה פנימית לשלום והרמוניה, ומביקורת עצמית לאהבה עצמית.',
    listTitle: 'מה תקבלו בקורס:',
    items: [
      'כלים להתחבר לחלק הגבוה שבכם',
      'הפיכת הקול הפנימי ממבקר לתומך',
      'בניית ביטחון עצמי שאינו תלוי באחרים',
      'התמודדות בריאה עם רגשות קשות',
      'יצירת עצמאות רגשית בריאה',
      'שאלון מובנה לדיאלוג פנימי יומיומי',
    ],
    meta: [
      { icon: MonitorPlay, text: '9 שיעורים דיגיטליים' },
      { icon: CalendarCheck, text: 'תרגילים שבועיים' },
      { icon: MessageCircleHeart, text: 'אפשרות לליווי אישי' },
    ],
    price: null,
    cta: 'לפרטים על הקורס',
    featured: false,
  },
  {
    tag: 'סדנה דיגיטלית לנשים',
    title: 'סדנת ״מפתח הלב״',
    subtitle: 'כלים לתקשורת זוגית מנצחת',
    intro:
      'סדנה דיגיטלית ייחודית המיועדת לנשים שרוצות לשפר את הזוגיות דרך תקשורת מעמיקה ומטיבה. 8 שיעורים שילמדו אתכן להביא את הנשיות שלכן לזוגיות בצורה בריאה ומחזקת.',
    listTitle: 'מה תלמדו בסדנה:',
    items: [
      'תקשורת בונה שמקרבת במקום מרחיקה',
      'הבעת רגשות וצרכים בצורה שהוא יכול לשמוע',
      'טכניקות האזנה והכלה ליצירת חיבור אמיתי',
      'שחרור דפוסים מזיקים כמו שליטה וריצוי',
      'לבקש במקום לדרוש – האמנות של התקשורת הנשית',
      'הצבת גבולות בצורה יעילה ומכבדת',
    ],
    meta: [
      { icon: MonitorPlay, text: '8 שיעורים דיגיטליים' },
      { icon: CalendarCheck, text: 'חומרי העשרה ותרגילים' },
      { icon: MessageCircleHeart, text: 'אפשרות לייעוץ אישי' },
    ],
    price: null,
    cta: 'לפרטים על הסדנה',
    featured: false,
  },
  {
    tag: 'קורס דיגיטלי מקיף לזוגות',
    title: 'קורס ״זוגיות מחודשת״',
    subtitle: 'שיקום וחיזוק הזוגיות',
    intro:
      'קורס דיגיטלי מקיף המיועד לזוגות שרוצים לשקם את הזוגיות שלהם. כל הכלים והטכניקות שאני מלמדת בטיפולים זוגיים, עכשיו זמינים לכם בעלות של פחות מ-2 פגישות טיפול.',
    listTitle: 'מה תקבלו בקורס:',
    items: [
      'שיקום וחיזוק הזוגיות',
      'כלים לפתרון קונפליקטים',
      'חידוש הרומנטיקה והקרבה',
      'מתאים לזוגות בכל שלב',
    ],
    meta: [{ icon: MonitorPlay, text: '9 שיעורים מעשיים לצפייה עצמאית' }],
    price: '₪1,200',
    cta: 'לרכישת הקורס',
    featured: true,
  },
]

export function Courses() {
  return (
    <section id="courses" className="bg-lavender py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mx-auto max-w-2xl">
          <SectionHeading eyebrow="ללמידה עצמית" lead="קורסים וסדנאות" accent="דיגיטליות" />
          <p className="mt-4 text-center text-base leading-relaxed text-muted-foreground md:text-lg text-pretty">
            תכנים דיגיטליים מעמיקים שתוכלו לעבור בקצב שלכם, מכל מקום – עם כל הכלים שאני מלמדת
            בקליניקה.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {courses.map((course, i) => (
            <Reveal key={course.title} delay={i * 120} className="h-full">
              <article
                className={`relative flex h-full flex-col rounded-3xl border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-soft-lg ${
                  course.featured
                    ? 'border-primary/40 shadow-soft-lg ring-1 ring-primary/20'
                    : 'border-border/60 shadow-soft'
                }`}
              >
                {course.featured ? (
                  <span className="absolute -top-3 right-6 inline-flex items-center gap-1 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground shadow-soft">
                    <Sparkles className="h-3.5 w-3.5" />
                    הכי מבוקש
                  </span>
                ) : null}

                <span className="w-fit rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">
                  {course.tag}
                </span>
                <h3 className="mt-4 font-heading text-2xl font-bold text-foreground">
                  {course.title}
                </h3>
                <p className="mt-1 font-heading text-base font-semibold text-primary">
                  {course.subtitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground text-pretty">
                  {course.intro}
                </p>

                <p className="mt-5 text-sm font-bold text-foreground">{course.listTitle}</p>
                <ul className="mt-2.5 space-y-2">
                  {course.items.map((item) => (
                    <li
                      key={item}
                      className="flex gap-2.5 text-sm leading-relaxed text-foreground/85"
                    >
                      <PetalBullet className="mt-0.5 h-3.5 w-3.5 shrink-0 text-coral" />
                      <span className="text-pretty">{item}</span>
                    </li>
                  ))}
                </ul>

                <ul className="mt-5 space-y-2 rounded-2xl bg-secondary/40 p-4">
                  {course.meta.map((m) => (
                    <li
                      key={m.text}
                      className="flex items-center gap-2.5 text-xs font-medium text-foreground/75"
                    >
                      <m.icon className="h-4 w-4 shrink-0 text-primary" strokeWidth={1.8} />
                      {m.text}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex items-center justify-between gap-3 pt-2">
                  {course.price ? (
                    <div className="leading-none">
                      <span className="font-heading text-2xl font-bold text-foreground">
                        {course.price}
                      </span>
                      <span className="mr-1 text-xs text-muted-foreground">בלבד</span>
                    </div>
                  ) : (
                    <span aria-hidden="true" />
                  )}
                  <a
                    href="#contact"
                    className={`inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                      course.featured
                        ? 'bg-primary text-primary-foreground hover:bg-plum'
                        : 'border border-primary/30 text-primary hover:bg-secondary'
                    }`}
                  >
                    {course.cta}
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
