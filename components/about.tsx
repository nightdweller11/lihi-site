import Image from 'next/image'
import { Scale, HeartHandshake, GraduationCap } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { Blob, LeafSprig } from '@/components/decorations'

const paragraphs = [
  'נעים להכיר, אני ליהי ארנון יעקב מטפלת זוגית בגישת המובחנות, בעלת רקע וניסיון בעולם הגישור והמשפט.',
  'הדרך המקצועית שלי התחילה בעולם המשפט והגישור. פגשתי אינספור זוגות שהגיעו לשולחן הדיונים כשהכל כבר שבור ומדמם. ראיתי מקרוב שהם לא פירקו את הבית כי נגמרה האהבה, אלא כי לא היו להם הכלים להתמודד עם הדינמיקה הרגשית ביניהם בתוך השגרה.',
  'הניסיון הזה לימד אותי שהפתרון האמיתי למשברים זוגיים חייב להתחיל הרבה לפני שמגיעים להליכים משפטיים – הוא צריך לקרות בתוך מרחב טיפולי בטוח. התובנה הזו הובילה אותי לעולם הטיפול הזוגי ולהתמחות בגישת המובחנות (Differentiation).',
  'בקליניקה שלי אני מביאה ראייה רחבה, יציבה ומבינת עניין של המציאות המשפחתית והכלכלית, לצד כלים טיפוליים עמוקים וממוקדים. אנחנו לא לומדים רק "איך לדבר בנימוס" על פני השטח, אלא צוללים לדינמיקה שמנהלת אתכם, מפרקים דפוסים תלותיים ומנטרלים מניפולציות.',
  'המטרה שלי היא לעזור לכל אחד מכם לפתח חוסן וויסות רגשי, כדי שתוכלו לבחור בקשר ובחברות שלכם בכל יום מחדש – מתוך חופש, ביטחון ועצמאות, ולא מתוך פחד או הרגל.',
  'זוגיות היא מערכת יחסים שצריך לטפח, ואתם לא חייבים להתמודד עם המשבר לבד. הקליניקה שלי ברמת גן היא מרחב דיסקרטי, בטוח ופתוח עבורכם, בגובה העיניים ובלי שיפוטיות. (*אפשרות לטיפול אונליין)',
  'אם אתם מרגישים שהמרחק ביניכם גדל והגיע הזמן להחזיר את השקט הביתה – אני מזמינה אתכם ליצור איתי קשר, ונחשוב יחד על הצעד הראשון שלכם.',
]

const credentials = [
  { icon: HeartHandshake, text: 'מטפלת זוגית בגישת המובחנות' },
  { icon: Scale, text: 'עורכת דין ומגשרת' },
  { icon: GraduationCap, text: 'קליניקה ברמת גן · טיפול אונליין' },
]

export function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-lavender py-16 md:py-24">
      <LeafSprig className="pointer-events-none absolute left-8 top-24 hidden w-16 -rotate-12 text-primary/20 lg:block" />

      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading eyebrow="אודותיי" lead="ליהי" accent="ארנון יעקב" className="mb-14" />

        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Image */}
          <div className="relative order-2 lg:order-1">
            <div className="lg:sticky lg:top-28">
              <Blob className="left-1/2 top-1/2 h-[110%] w-[110%] -translate-x-1/2 -translate-y-1/2 text-secondary" />
              <div className="relative mx-auto max-w-md">
                <div className="overflow-hidden rounded-[2.5rem] border-4 border-card shadow-soft-lg">
                  <Image
                    src="/images/portrait.png"
                    alt="דיוקן של ליהי ארנון יעקב"
                    width={941}
                    height={1672}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              <ul className="mt-6 grid gap-3 sm:grid-cols-3 lg:mt-8">
                {credentials.map((c) => (
                  <li
                    key={c.text}
                    className="flex flex-col items-center gap-2 rounded-2xl border border-border/60 bg-card px-3 py-4 text-center shadow-soft"
                  >
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <c.icon className="h-5 w-5" strokeWidth={1.8} />
                    </span>
                    <span className="text-xs font-semibold leading-snug text-foreground text-pretty">
                      {c.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Text */}
          <div className="order-1 lg:order-2">
            <p className="font-script text-3xl text-primary">נעים להכיר,</p>
            <div className="mt-4 space-y-4 text-base leading-relaxed text-foreground/80 md:text-lg">
              {paragraphs.map((p, i) => (
                <p key={i} className="text-pretty">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
