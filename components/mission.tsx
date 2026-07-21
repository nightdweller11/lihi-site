import { SectionHeading } from '@/components/section-heading'
import { Reveal } from '@/components/reveal'
import { LeafSprig } from '@/components/decorations'

const items = [
  {
    title: 'מניסיון אישי לשליחות',
    body: 'כילדה להורים גרושים, חוויתי מקרוב את הכאב של משפחה מפורקת. המסע האישי הזה הוביל אותי לרצות לעזור לזוגות לשקם את הקשר שלהם.',
  },
  {
    title: 'האמונה שלי',
    body: 'המשברים בזוגיות הם הזדמנות לצמיחה משותפת. לפני שמפרקים את הבית, כדאי לתת צ׳אנס אחרון לשינוי אמיתי.',
  },
  {
    title: 'התוצאות בקליניקה',
    body: 'זוגות רבים שלא האמינו בתהליך בהתחלה, גילו שעם הכלים וההבנות הנכונות יש להם דרך משותפת וחיים יחד מאושרים יותר מתמיד.',
  },
  {
    title: 'השליחות שלי',
    body: 'לעזור לזוגות לתת לזוגיות שלהם צ׳אנס אמיתי, לראות את המתנה הנסתרת של המשבר ומה הוא בא ללמד. רק אחרי העבודה הפנימית הזו הם יכולים לבחור בשלמות – להמשיך יחד או להיפרד בטוב.',
  },
]

export function Mission() {
  return (
    <section className="relative overflow-hidden py-16 md:py-24">
      <LeafSprig className="pointer-events-none absolute right-8 bottom-16 hidden w-16 rotate-12 text-accent/25 lg:block" />

      <div className="mx-auto max-w-5xl px-4 md:px-6">
        <SectionHeading eyebrow="הסיפור שלי" lead="מניסיון אישי" accent="לשליחות" />

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {items.map((item, i) => (
            <Reveal key={item.title} delay={(i % 2) * 120}>
              <div className="group flex h-full gap-5 rounded-3xl border border-border/60 bg-card p-7 shadow-soft transition-all hover:-translate-y-1 hover:shadow-soft-lg">
                <span className="font-heading text-4xl font-bold text-secondary transition-colors group-hover:text-primary/40">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="font-heading text-xl font-bold text-primary">{item.title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-foreground/85 text-pretty">
                    {item.body}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="mx-auto mt-10 max-w-3xl rounded-2xl bg-secondary/40 p-6 text-center text-base leading-relaxed text-foreground/85 text-pretty md:text-lg">
          גם אם בסופו של דבר זוג בוחר להיפרד, חשוב שזה יהיה אחרי שניסו באמת – כך הם יכולים
          להישאר משפחה בקשר מטיב ולא טעון.
        </p>
      </div>
    </section>
  )
}
