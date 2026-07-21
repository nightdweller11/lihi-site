import { Quote } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { Reveal } from '@/components/reveal'

const testimonials = [
  {
    name: 'סיגלית',
    tone: 'primary',
    body: 'ליהי האהובה, הגעתי אלייך לאחר משבר אמון. כבר מהשיחה הראשונה הצלחת לגרום לי להבין שיש אור בקצה המנהרה, שאני בידיים טובות. תוך כדי התהליך למדתי מהי הקשבה לעצמי, הכלה ומחילה. עזרת לי לצאת מכאב וקיבלתי כלים להתמודד עם הכעס הפנימי ולהחזיר לעצמי את עצמי. תודה על תהליך של צמיחה אישית ורוחנית. ממליצה בחום לכל מי שרוצה לעבור תהליך אצלך.',
  },
  {
    name: 'חנה',
    tone: 'teal',
    body: 'מאז שהתחלנו את סדרת הטיפולים אני ובן זוגי מרגישים מאוחדים, התקשורת בינינו נהייתה טובה ואוהבת יותר, ואני מרגישה שאנחנו בכיוון הנכון בזכות התהליך שלנו יחד. תודה על כל האנרגיה החיובית שאת מעבירה לנו, על השירות, הזמינות והליווי הצמוד.',
  },
  {
    name: 'קרן',
    tone: 'coral',
    body: 'רציתי להגיד לך המון תודה על התהליך שעברנו איתך. ממש חששנו ללכת לטיפול זוגי וכל כך שמחה שבחרנו אותך ללוות אותנו. הזוגיות שלנו וכל האווירה בבית השתנתה, והכל בזכותך! אני לא רואה אותנו מסתדרים בלי הכלים שנתת לנו. תודה רבה ליהי.',
  },
  {
    name: 'אילנה',
    tone: 'teal',
    body: 'אני ממש מעריכה את הקורס ״מפתח הלב״, הוא נתן לי המון. מגיעה כל פעם לתובנות חדשות שעוזרות לי בזוגיות. ישר כוח!',
  },
  {
    name: 'ענת ודויד',
    tone: 'primary',
    body: 'הגענו אלייך בשלב משבר בזוגיות. אחרי שנים רבות ביחד הרגשנו שאיבדנו את הקשר הרגשי והאינטימי. הטיפול עזר לנו מאוד לחדש ולחזק את הקשר – למדנו לתקשר טוב יותר, להביע רגשות וצרכים ולהקשיב אחד לשני בכנות ובאמפתיה. הצלחנו לפתור קונפליקטים ישנים ולהתחבר מחדש כזוג. מודים לך מקרב לב על הליווי המסור, המקצועי והאמפתי.',
  },
  {
    name: 'שירה',
    tone: 'coral',
    body: 'בסדנת ״מפתח הלב״ עברתי תהליך עוצמתי, עמוק ומדויק שנוגע באמת הפנימית. כל שיעור היה מסע שמחזיר אותי הביתה, אל האני הפנימי. למדתי להקשיב באמת למה שאני צריכה, לשים גבולות מתוך אהבה ולבחור בי בלי לפחד. ליהי מביאה חכמה, דיוק, רוך וראייה חודרת. ממליצה מכל הלב לכל מי שמבקש אהבה עמוקה, יציבה ובריאה.',
  },
] as const

const avatarTones: Record<string, string> = {
  primary: 'bg-primary/12 text-primary',
  teal: 'bg-accent/15 text-accent',
  coral: 'bg-coral/20 text-coral',
}

export function Testimonials() {
  return (
    <section id="testimonials" className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mx-auto max-w-2xl">
          <SectionHeading eyebrow="מילים מהלב" lead="זוגות ונשים" accent="מספרים" />
          <p className="mt-4 text-center text-base leading-relaxed text-muted-foreground md:text-lg text-pretty">
            מילים חמות מאנשים שבחרו לתת צ׳אנס אמיתי לזוגיות ולעצמם.
          </p>
        </div>

        <div className="mt-14 columns-1 gap-6 md:columns-2 lg:columns-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={(i % 3) * 100} as="figure" className="mb-6 break-inside-avoid">
              <div className="rounded-3xl border border-border/60 bg-card p-7 shadow-soft transition-shadow hover:shadow-soft-lg">
                <Quote className="h-8 w-8 text-secondary" fill="currentColor" aria-hidden="true" />
                <blockquote className="mt-3 text-base leading-relaxed text-foreground/85 text-pretty">
                  {t.body}
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3 border-t border-border/50 pt-4">
                  <span
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-full font-heading text-lg font-bold ${avatarTones[t.tone]}`}
                    aria-hidden="true"
                  >
                    {t.name.charAt(0)}
                  </span>
                  <span className="font-heading text-base font-bold text-foreground">{t.name}</span>
                </figcaption>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
