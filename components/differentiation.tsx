import { Check, Video } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { Blob } from '@/components/decorations'

const learnings = [
  'לבנות ערך עצמי איתן: להפסיק לינוק אישור חיצוני ולהתחיל להעריך את עצמך מבפנים.',
  'לשחרר דפוסים מעכבים: להפסיק לרצות, להצטמצם או לנהל את המציאות מתוך פחד.',
  'תקשורת בוגרת ואסרטיבית: להביע את הצרכים והגבולות שלך בנחת, בלי דרמות ובלי אשמה.',
  'יציבות רגשית: היכולת לא ״להישאב״ למצבי הרוח של הצד השני ולשמור על השקט שלך.',
]

export function Differentiation() {
  return (
    <section className="relative overflow-hidden py-16 md:py-24">
      <Blob className="right-[-8%] top-10 h-80 w-80 text-lavender" />

      <div className="relative mx-auto max-w-5xl px-4 md:px-6">
        <SectionHeading
          eyebrow="על התהליך האישי"
          lead="גישת המובחנות:"
          accent="לבנות את הבית הפנימי שלך"
          className="mb-12"
        />

        <div className="rounded-[2.5rem] border border-border/60 bg-card p-7 shadow-soft-lg md:p-12">
          <div className="space-y-4 text-base leading-relaxed text-foreground/85 md:text-lg">
            <p className="text-pretty">
              האם את מרגישה שהשקט הנפשי שלך תלוי במישהו אחר? רבות מאיתנו חוות את הזוגיות כרכבת
              הרים רגשית: כשהוא מרוצה – אנחנו בעננים, וכשהוא מרוחק או ביקורתי – עולמנו חרב עלינו.
              זה לא חייב להיות ככה.
            </p>
            <p className="text-pretty">
              גישת המובחנות (Differentiation) מלמדת אותנו שהמפתח לזוגיות מאושרת לא נמצא בשינוי של
              בן הזוג, אלא בבניית החוסן הפנימי שלך. מובחנות היא היכולת המופלאה להיות ״נפרדת
              ומחוברת״ בו זמנית – לפתח עמוד שדרה פנימי יציב שמאפשר לך להישאר רגועה ובטוחה בעצמך,
              גם כשיש סערה בחוץ.
            </p>
          </div>

          <div className="mt-8 rounded-3xl bg-lavender p-6 md:p-8">
            <h3 className="font-heading text-lg font-bold text-foreground">
              בתהליך האישי איתי תלמדי:
            </h3>
            <ul className="mt-5 grid gap-4 md:grid-cols-2">
              {learnings.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-soft">
                    <Check className="h-4 w-4" />
                  </span>
                  <span className="text-base leading-relaxed text-foreground/85 text-pretty">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex items-start gap-4 rounded-2xl border-r-4 border-accent bg-accent/8 p-5">
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent">
              <Video className="h-6 w-6" strokeWidth={1.7} />
            </span>
            <p className="text-base leading-relaxed text-foreground/85 md:text-lg text-pretty">
              <span className="font-semibold text-foreground">איך זה עובד? </span>
              הליווי הוא תהליך עומק ממוקד, שבו אנחנו מפרקות את המנגנונים שמנהלים אותך היום ובונות
              במקומם יציבות חדשה. התהליך מתקיים במפגשי וידאו (זום), שמאפשרים לך לעבור אותו מהמרחב
              הפרטי והנוח שלך. השינוי בזוגיות שלך מתחיל ביום שתהפכי להיות הבית של עצמך.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
