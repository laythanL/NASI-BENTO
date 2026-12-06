import { waDefault } from '../data/site'
import FoodImage from './FoodImage'

const CONTENTS = [
  'Nasi hangat',
  'Ayam katsu dengan saus katsu',
  'Sayur',
  'Acar',
]

export default function Product() {
  return (
    <section id="produk" className="section-y bg-paper">
      <div className="shell grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <figure className="m-0 aspect-[4/5] overflow-hidden bg-cream-deep p-6 lg:aspect-[5/4]">
          <FoodImage
            src="/images/hero-bento.png"
            alt="Bento Ayam Katsu dalam kotak"
            width={375}
            height={666}
            fit="contain"
          />
        </figure>

        <div>
          <p className="font-serif text-[0.95rem] italic text-muted">Menu kami</p>
          <h2 className="mt-4 text-[clamp(2rem,4vw,2.8rem)]">Bento Ayam Katsu</h2>
          <p className="mt-4 font-serif text-[1.6rem] font-bold text-crimson">Rp 12.000</p>

          <p className="mt-6 max-w-[46ch] text-[1rem] leading-[1.7] text-muted">
            Satu kotak lengkap: nasi hangat dengan ayam katsu bersaus katsu, ditemani sayur dan acar.
          </p>

          <h3 className="mt-9 text-[0.8rem] font-bold tracking-[0.18em] text-muted uppercase">
            Isi bento
          </h3>
          <ol className="mt-4 grid list-none gap-3 p-0 sm:grid-cols-2">
            {CONTENTS.map((item, i) => (
              <li key={item} className="flex items-baseline gap-3 border-t border-ink/12 pt-3">
                <span className="font-serif text-[0.95rem] text-crimson">0{i + 1}</span>
                <span className="text-[0.95rem]">{item}</span>
              </li>
            ))}
          </ol>

          <a className="btn btn-primary mt-10" href={waDefault} target="_blank" rel="noreferrer">
            Pesan Bento Ayam Katsu
          </a>
        </div>
      </div>
    </section>
  )
}
