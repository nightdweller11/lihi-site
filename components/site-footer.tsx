import { Phone, MapPin } from 'lucide-react'
import { Logo } from '@/components/logo'
import { LeafSprig } from '@/components/decorations'

const navLinks = [
  { label: 'אודות', href: '#about' },
  { label: 'תכנים', href: '#content' },
  { label: 'השירותים שלי', href: '#services' },
  { label: 'קורסים וסדנאות', href: '#courses' },
  { label: 'המלצות', href: '#testimonials' },
  { label: 'צור קשר', href: '#contact' },
]

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-border/60 bg-secondary/40">
      <LeafSprig className="pointer-events-none absolute left-6 top-10 hidden w-20 -rotate-12 text-primary/15 md:block" />

      <div className="mx-auto max-w-6xl px-4 py-14 md:px-6">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs text-base leading-relaxed text-muted-foreground text-pretty">
              מטפלת זוגית בגישת המובחנות, עו״ד ומגשרת. מלווה זוגות ונשים לזוגיות שנבנית מתוך
              בחירה, בגרות ואהבה.
            </p>
          </div>

          <nav aria-label="ניווט תחתון">
            <h2 className="font-heading text-base font-bold text-foreground">ניווט מהיר</h2>
            <ul className="mt-4 grid grid-cols-2 gap-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-heading text-base font-bold text-foreground">יצירת קשר</h2>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li>
                <a
                  href="tel:0546670262"
                  className="inline-flex items-center gap-2 font-semibold text-primary"
                  dir="ltr"
                >
                  <Phone className="h-4 w-4" />
                  054-6670262
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" />
                קליניקה ברמת גן · טיפול אונליין
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border/60 pt-6 text-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} ליהי ארנון יעקב. כל הזכויות שמורות.
          </p>
        </div>
      </div>
    </footer>
  )
}
