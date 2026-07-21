'use client'

import { useState, type FormEvent } from 'react'
import { Phone, CheckCircle2, MapPin, Video } from 'lucide-react'
import { LeafSprig } from '@/components/decorations'

export function Contact() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" className="relative overflow-hidden bg-secondary/50 py-16 md:py-24">
      <LeafSprig className="pointer-events-none absolute right-8 top-14 hidden w-16 rotate-12 text-primary/20 lg:block" />

      <div className="mx-auto max-w-4xl px-4 md:px-6">
        <div className="overflow-hidden rounded-[2.5rem] border border-border/60 bg-card shadow-soft-lg">
          <div className="grid md:grid-cols-2">
            {/* Info */}
            <div className="relative flex flex-col justify-center overflow-hidden bg-primary p-8 text-primary-foreground md:p-10">
              <LeafSprig className="pointer-events-none absolute -left-4 -bottom-4 w-28 rotate-12 text-primary-foreground/10" />
              <p className="font-script text-3xl text-primary-foreground/90">בואו נדבר</p>
              <h2 className="mt-2 font-heading text-2xl font-bold text-balance md:text-3xl">
                לתיאום פגישת ייעוץ ראשונית
              </h2>
              <p className="mt-3 text-base leading-relaxed text-primary-foreground/90 text-pretty">
                אפשר למלא את הפרטים ואחזור אליכם בהקדם האפשרי, או להתקשר ישירות. הצעד הראשון הוא
                תמיד הכי משמעותי.
              </p>
              <a
                href="tel:0546670262"
                className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-primary-foreground px-5 py-3 text-base font-semibold text-primary transition-opacity hover:opacity-90"
                dir="ltr"
              >
                <Phone className="h-5 w-5" />
                054-6670262
              </a>

              <ul className="mt-7 space-y-2.5 text-sm text-primary-foreground/90">
                <li className="flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 shrink-0" />
                  קליניקה ברמת גן
                </li>
                <li className="flex items-center gap-2.5">
                  <Video className="h-4 w-4 shrink-0" />
                  אפשרות לטיפול אונליין
                </li>
              </ul>
            </div>

            {/* Form */}
            <div className="p-8 md:p-10">
              {submitted ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <CheckCircle2 className="h-14 w-14 text-accent" aria-hidden="true" />
                  <p className="mt-4 font-heading text-xl font-bold text-foreground">תודה רבה!</p>
                  <p className="mt-2 text-base leading-relaxed text-muted-foreground text-pretty">
                    הפרטים התקבלו ואחזור אליכם בהקדם האפשרי.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-foreground">
                      שם מלא
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      className="w-full rounded-xl border border-input bg-background px-4 py-3 text-base text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-foreground">
                      מספר טלפון
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      className="w-full rounded-xl border border-input bg-background px-4 py-3 text-base text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-foreground">
                      איך אפשר לעזור? (לא חובה)
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={3}
                      className="w-full resize-none rounded-xl border border-input bg-background px-4 py-3 text-base text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center rounded-full bg-primary px-6 py-3.5 text-base font-semibold text-primary-foreground shadow-soft transition-all hover:bg-plum hover:shadow-soft-lg"
                  >
                    שליחה
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
