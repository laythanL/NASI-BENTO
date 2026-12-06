import { waDefault } from '../data/site'

export default function CtaBanner() {
  return (
    <section className="bg-cream py-16 md:py-20">
      <div className="shell">
        <div className="bg-crimson px-7 py-10 text-white md:px-12 md:py-11">
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto] lg:gap-14">
            <div>
              <p className="text-[0.72rem] font-semibold tracking-[0.2em] text-white/70 uppercase">
                Order your bento
              </p>
              <h2 className="mt-3 text-[clamp(1.4rem,2.6vw,1.9rem)]">
                Pesan sekarang, kami antar hangat.
              </h2>
              <p className="mt-3 max-w-[56ch] text-[0.95rem] leading-[1.65] text-white/80">
                Bento Ayam Katsu Rp 12.000 per kotak. Pesan lewat WhatsApp, lalu
                kami konfirmasi pengiriman.
              </p>
            </div>
            <a
              className="btn btn-light max-lg:w-full"
              href={waDefault}
              target="_blank"
              rel="noreferrer"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
                <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.86 9.86 0 0 0 12.04 2Zm5.8 14.13c-.24.68-1.42 1.3-1.95 1.35-.53.05-1.02.24-3.44-.72-2.9-1.15-4.72-4.11-4.86-4.3-.14-.19-1.15-1.53-1.15-2.92s.73-2.07.99-2.35c.26-.29.56-.36.75-.36l.54.01c.17 0 .41-.06.63.48.24.58.81 2 .88 2.15.07.14.12.31.02.5-.1.19-.36.5-.53.72-.17.22-.29.28-.14.53.14.24.65 1.06 1.39 1.72.95.85 1.76 1.11 2 .1.24-.14.53-.55.72-.74.19-.19.36-.14.6-.05.24.09 1.53.72 1.79.85.26.14.44.19.5.29.07.1.07.58-.17 1.26Z" />
              </svg>
              Pesan via WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
