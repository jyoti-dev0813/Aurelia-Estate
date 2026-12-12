import EnquiryForm from "./enquiry-form";

const residences = [
  {
    name: "Villa Solenne",
    place: "Amalfi Coast, Italy",
    price: "€14,500,000",
    specs: "6 bedrooms · 1.2 ha · private cove",
    tone: "from-[#c9a477] via-[#8a6a45] to-[#2b2219]",
  },
  {
    name: "Maison Orée",
    place: "Luberon, France",
    price: "€8,900,000",
    specs: "5 bedrooms · vineyard · stone bastide",
    tone: "from-[#a8b39a] via-[#5b6b52] to-[#1f261d]",
  },
  {
    name: "The Halcyon Penthouse",
    place: "Mayfair, London",
    price: "£22,000,000",
    specs: "4 bedrooms · 640 m² · wraparound terrace",
    tone: "from-[#b9b2a8] via-[#5d5650] to-[#171513]",
  },
  {
    name: "Casa Alba",
    place: "Comporta, Portugal",
    price: "€6,200,000",
    specs: "5 bedrooms · dunes · pine forest",
    tone: "from-[#e3d5bd] via-[#b39a74] to-[#4a3b28]",
  },
];

const services = [
  ["Private acquisition", "Off-market homes, introduced quietly and only to qualified buyers."],
  ["Discreet sales", "Your residence presented to a curated circle — never a public listing."],
  ["Estate stewardship", "Restoration, staffing and care for the homes you keep."],
];

function Arch({ tone, label }: { tone: string; label: string }) {
  return (
    <div className={`grain relative aspect-[4/5] overflow-hidden rounded-t-full bg-gradient-to-b ${tone}`}>
      <svg viewBox="0 0 200 250" className="absolute inset-x-0 bottom-0 w-full opacity-40" aria-hidden>
        <path d="M0 190 Q50 150 100 175 T200 165 V250 H0Z" fill="#000" />
        <path d="M0 215 Q60 190 120 205 T200 200 V250 H0Z" fill="#000" opacity=".6" />
      </svg>
      <span className="absolute bottom-5 left-6 text-[10px] uppercase tracking-[0.35em] text-bone/80">{label}</span>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <header className="absolute inset-x-0 top-0 z-20">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-7 text-bone md:px-10">
          <a href="#" className="font-serif text-2xl tracking-[0.35em]">AURELIA</a>
          <div className="hidden gap-10 text-[11px] uppercase tracking-[0.3em] md:flex">
            <a href="#residences" className="hover:text-gold">Residences</a>
            <a href="#house" className="hover:text-gold">The House</a>
            <a href="#services" className="hover:text-gold">Services</a>
            <a href="#enquire" className="hover:text-gold">Enquire</a>
          </div>
        </nav>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="grain relative flex min-h-[100svh] items-end overflow-hidden bg-gradient-to-b from-[#2a241c] via-[#3d3226] to-ink text-bone">
          <div className="absolute right-[-10%] top-[12%] h-[70vmin] w-[70vmin] rounded-full bg-gradient-to-b from-[#e6c38d] to-[#b08d57]/0 opacity-50 blur-2xl" />
          <svg viewBox="0 0 1440 400" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[45%] w-full" aria-hidden>
            <path d="M0 260 C240 180 420 230 640 200 S1080 120 1440 190 V400 H0Z" fill="#1e1a15" />
            <path d="M0 320 C300 270 520 310 820 285 S1260 250 1440 280 V400 H0Z" fill="#14120f" />
          </svg>
          <div className="relative mx-auto w-full max-w-7xl px-6 pb-20 md:px-10 md:pb-28">
            <p className="rise text-[11px] uppercase tracking-[0.4em] text-gold">Private Residences · Est. 1962</p>
            <h1 className="rise rise-2 mt-6 max-w-4xl font-serif text-6xl font-light leading-[0.95] md:text-8xl">
              Homes for those who <em className="text-gold">collect places</em>.
            </h1>
            <div className="rise rise-3 mt-10 flex flex-col gap-6 sm:flex-row sm:items-center">
              <a href="#residences" className="bg-bone px-9 py-4 text-xs uppercase tracking-[0.3em] text-ink hover:bg-gold">
                View residences
              </a>
              <p className="max-w-sm text-sm leading-relaxed text-bone/70">
                Coastal villas, mountain retreats and city penthouses — offered privately, one introduction at a time.
              </p>
            </div>
          </div>
        </section>

        {/* Residences */}
        <section id="residences" className="mx-auto max-w-7xl px-6 py-28 md:px-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 className="font-serif text-5xl font-light md:text-6xl">Current <em>residences</em></h2>
            <p className="max-w-sm text-sm leading-relaxed text-ink/60">
              A small, rotating collection. Each home is visited, photographed and vetted by the house before it is offered.
            </p>
          </div>
          <div className="mt-16 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-4">
            {residences.map((r, i) => (
              <article key={r.name} className={`group ${i % 2 ? "lg:mt-16" : ""}`}>
                <div className="transition-transform duration-700 group-hover:-translate-y-2">
                  <Arch tone={r.tone} label={`No. 0${i + 1}`} />
                </div>
                <p className="mt-6 text-[10px] uppercase tracking-[0.35em] text-gold">{r.place}</p>
                <h3 className="mt-2 font-serif text-3xl">{r.name}</h3>
                <p className="mt-2 text-sm text-ink/60">{r.specs}</p>
                <p className="mt-4 border-t border-ink/10 pt-4 text-sm tracking-wide">{r.price}</p>
              </article>
            ))}
          </div>
        </section>

        {/* The House */}
        <section id="house" className="bg-sand">
          <div className="mx-auto grid max-w-7xl gap-16 px-6 py-28 md:grid-cols-2 md:px-10">
            <div>
              <p className="text-[11px] uppercase tracking-[0.4em] text-gold">The House</p>
              <h2 className="mt-6 font-serif text-5xl font-light leading-tight md:text-6xl">
                Six decades of <em>quiet</em> introductions.
              </h2>
            </div>
            <div className="space-y-6 text-base leading-relaxed text-ink/75">
              <p>
                Aurelia began with a single villa above the Tyrrhenian Sea and a promise to its owner: discretion first,
                always. That promise still shapes every introduction we make.
              </p>
              <p>
                We represent fewer than forty homes a year. Our advisors know each one by its light, its seasons and its
                history — and know our clients well enough to match them.
              </p>
              <dl className="grid grid-cols-3 gap-6 border-t border-ink/15 pt-8">
                {[["64", "years"], ["38", "homes a year"], ["11", "countries"]].map(([n, l]) => (
                  <div key={l}>
                    <dt className="font-serif text-5xl text-moss">{n}</dt>
                    <dd className="mt-1 text-[10px] uppercase tracking-[0.3em] text-ink/60">{l}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="mx-auto max-w-7xl px-6 py-28 md:px-10">
          <h2 className="font-serif text-5xl font-light md:text-6xl">What we <em>do</em></h2>
          <div className="mt-14 grid border-t border-ink/15 md:grid-cols-3">
            {services.map(([t, d], i) => (
              <div key={t} className="border-b border-ink/15 py-10 md:border-b-0 md:border-r md:px-8 md:first:pl-0 md:last:border-r-0">
                <span className="font-serif text-lg text-gold">0{i + 1}</span>
                <h3 className="mt-4 font-serif text-3xl">{t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/60">{d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Enquire */}
        <section id="enquire" className="bg-ink text-bone">
          <div className="mx-auto grid max-w-7xl gap-16 px-6 py-28 md:grid-cols-2 md:px-10">
            <div>
              <p className="text-[11px] uppercase tracking-[0.4em] text-gold">Enquire</p>
              <h2 className="mt-6 font-serif text-5xl font-light leading-tight md:text-6xl">
                Begin a <em>private</em> conversation.
              </h2>
              <p className="mt-6 max-w-sm text-sm leading-relaxed text-bone/60">
                Share a little about the home you have in mind. An advisor replies within one working day.
              </p>
            </div>
            <EnquiryForm residences={residences.map((r) => r.name)} />
          </div>
        </section>
      </main>

      <footer className="bg-ink text-bone/50">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 border-t border-bone/10 px-6 py-10 text-xs md:flex-row md:px-10">
          <span className="font-serif text-lg tracking-[0.35em] text-bone">AURELIA</span>
          <span>A fictional house · Portfolio piece by SHIVONIX</span>
        </div>
      </footer>
    </>
  );
}
