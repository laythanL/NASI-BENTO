import { testimonials } from '../data/menu'

function Stars({ count }) {
  return (
    <span
      className="inline-flex gap-1 text-gold"
      aria-label={`${count} dari 5 bintang`}
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="h-3.5 w-3.5"
          fill={i < count ? 'currentColor' : 'none'}
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z" />
        </svg>
      ))}
    </span>
  )
}

export default function Testimonials() {
  return (
    <section
      id="testimoni"
      className="border-t border-white/10 bg-ink py-20 text-cream md:py-24"
    >
      <div className="shell grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
        <div className="lg:border-r lg:border-white/12 lg:pr-16">
          <p className="text-[0.72rem] font-semibold tracking-[0.2em] text-cream/50 uppercase">
            Testimoni
          </p>
          <h2 className="mt-5 text-[clamp(1.8rem,3.2vw,2.4rem)]">
            Kata pelanggan kami
          </h2>
          <p className="mt-5 max-w-[34ch] text-[0.98rem] leading-[1.7] text-cream/65">
            Cerita dari yang sudah mencoba bento kami.
          </p>
        </div>

        {testimonials.map((t) => (
          <figure key={t.name} className="relative m-0 pt-10">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-0 font-serif text-[4.5rem] leading-none text-crimson/70 select-none sm:-top-2 sm:-left-2 sm:text-[7rem]"
            >
              &ldquo;
            </span>
            <blockquote className="relative m-0 font-serif text-[clamp(1.4rem,2.6vw,2rem)] leading-[1.35] text-cream">
              {t.quote}
            </blockquote>
            <figcaption className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-white/12 pt-5">
              <span className="text-[0.85rem] font-semibold tracking-[0.1em] text-cream uppercase">
                {t.name}
              </span>
              <span className="text-[0.9rem] text-cream/65">{t.role}</span>
              <Stars count={t.rating} />
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
