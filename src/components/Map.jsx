import { site } from '../data/site'

export default function Map() {
  const query = encodeURIComponent(site.address)

  return (
    <section id="lokasi" className="section-y bg-paper">
      <div className="shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="flex flex-col">
          <p className="text-[0.72rem] font-semibold tracking-[0.2em] text-muted uppercase">
            Visit our location
          </p>
          <h2 className="mt-4">Kunjungi outlet kami</h2>
          <p className="mt-6 font-serif text-[1.2rem] leading-[1.5]">{site.address}</p>
          <a
            className="btn btn-primary mt-8 self-start"
            href={`https://www.google.com/maps/dir/?api=1&destination=${query}`}
            target="_blank"
            rel="noreferrer"
          >
            Petunjuk arah
          </a>
        </div>

        <div className="aspect-[4/3] w-full overflow-hidden border border-ink/12 lg:aspect-auto lg:min-h-[420px]">
          <iframe
            title={`Peta lokasi ${site.name}`}
            src={site.mapEmbed}
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="h-full w-full border-0"
          />
        </div>
      </div>
    </section>
  )
}
