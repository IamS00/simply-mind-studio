import Link from "next/link";
import { services } from "@/lib/services";

const serviceIcons: Record<string, React.ReactNode> = {
  "inregistrare-audio": (
    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z" />
    </svg>
  ),
  "productie-muzicala": (
    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 9l10.5-3m0 6.553v3.75a2.25 2.25 0 01-1.632 2.163l-1.32.377a1.803 1.803 0 11-.99-3.467l2.31-.66a2.25 2.25 0 001.632-2.163zm0 0V2.25L9 5.25v10.303m0 0v3.75a2.25 2.25 0 01-1.632 2.163l-1.32.377a1.803 1.803 0 01-.99-3.467l2.31-.66A2.25 2.25 0 009 15.553z" />
    </svg>
  ),
  mixaj: (
    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" />
    </svg>
  ),
  master: (
    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
    </svg>
  ),
  podcast: (
    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z" />
    </svg>
  ),
  filmare: (
    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="m15.75 10.5 4.72-4.72a.75.75 0 0 1 1.28.53v11.38a.75.75 0 0 1-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 0 0 2.25-2.25v-9a2.25 2.25 0 0 0-2.25-2.25h-9A2.25 2.25 0 0 0 2.25 7.5v9a2.25 2.25 0 0 0 2.25 2.25Z" />
    </svg>
  ),
  "pachet-complet": (
    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 11.25v8.25a1.5 1.5 0 01-1.5 1.5H5.25a1.5 1.5 0 01-1.5-1.5v-8.25M12 4.875A2.625 2.625 0 109.375 7.5H12m0-2.625V7.5m0-2.625A2.625 2.625 0 1114.625 7.5H12m0 0V21m-8.625-9.75h18c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125h-18c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
    </svg>
  ),
};

const mainServices = services.filter((s) => !s.popular);
const featuredService = services.find((s) => s.popular);

export default function HomePage() {
  return (
    <main className="flex-1">
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center justify-center px-4 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "linear-gradient(rgba(34, 16, 16, 0.75), rgba(34, 16, 16, 0.95)), url('/images/hero-studio.jpg')",
          }}
        />
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 opacity-[0.03]">
          <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
            <pattern id="grid" width="4" height="4" patternUnits="userSpaceOnUse">
              <path d="M 4 0 L 0 0 0 4" fill="none" stroke="white" strokeWidth="0.3" />
            </pattern>
            <rect width="100" height="100" fill="url(#grid)" />
          </svg>
        </div>

        <div className="relative z-10 max-w-4xl text-center flex flex-col items-center gap-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-bold uppercase tracking-widest">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            Dragomirna, Suceava
          </div>

          <h1 className="text-slate-100 text-5xl md:text-7xl font-black leading-tight tracking-tighter">
            Rezervă-ți sesiunea
            <br />
            <span className="text-gradient">la studio</span>
          </h1>

          <p className="text-slate-300 text-lg md:text-xl max-w-2xl font-light">
            Înregistrare audio, producție muzicală, podcast și filmare.
            Prețuri transparente, echipament profesional, rezervare simplă.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
            <Link
              href="#servicii"
              className="flex items-center justify-center gap-2 bg-primary text-white h-14 px-8 rounded-xl font-bold text-lg hover:scale-105 transition-transform"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
              Vezi serviciile & prețurile
            </Link>
            <Link
              href="/rezervare"
              className="flex items-center justify-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 text-white h-14 px-8 rounded-xl font-bold text-lg hover:bg-white/20 transition-all"
            >
              Rezervă acum
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
          <span className="text-xs font-medium tracking-widest uppercase">Scroll</span>
          <svg className="w-5 h-5 animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 13l-7 7-7-7" />
          </svg>
        </div>
      </section>

      {/* Services Grid */}
      <section id="servicii" className="py-24 px-6 lg:px-20 max-w-7xl mx-auto">
        <div className="flex flex-col gap-4 mb-16 max-w-2xl">
          <h2 className="text-primary text-sm font-black uppercase tracking-[0.3em]">
            Servicii & Prețuri
          </h2>
          <h3 className="text-4xl md:text-5xl font-black text-slate-100 leading-tight">
            Alege ce ai nevoie, vezi prețul, rezervă
          </h3>
          <p className="text-slate-400 text-lg">
            Fiecare serviciu include echipament profesional și asistență tehnică.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {mainServices.map((service) => (
            <div
              key={service.id}
              className="card-hover group flex flex-col justify-between p-6 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-primary/40"
            >
              <div>
                <div className="text-primary mb-4">{serviceIcons[service.id]}</div>
                <h4 className="text-xl font-bold text-slate-100 mb-2">
                  {service.title}
                </h4>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                  {service.shortDesc}
                </p>
              </div>
              <div>
                <div className="flex items-baseline gap-1 mb-5">
                  <span className="text-3xl font-black text-white">
                    {service.price}
                  </span>
                  <span className="text-sm font-medium text-slate-400">
                    RON / {service.unit}
                  </span>
                </div>
                <Link
                  href={`/rezervare?serviciu=${service.id}`}
                  className="flex items-center justify-center gap-2 w-full bg-primary/10 text-primary border border-primary/20 hover:bg-primary hover:text-white py-3 rounded-lg font-bold text-sm transition-all"
                >
                  Rezervă
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Featured Package */}
        {featuredService && (
          <div className="mt-8 relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary/20 to-primary/5 border border-primary/30 p-8 md:p-12">
            <div className="absolute top-4 right-4 bg-primary text-white text-xs font-black uppercase tracking-widest px-4 py-1.5 rounded-full">
              Popular
            </div>
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
              <div className="flex-1">
                <div className="text-primary mb-3">{serviceIcons[featuredService.id]}</div>
                <h4 className="text-2xl md:text-3xl font-black text-white mb-3">
                  {featuredService.title}
                </h4>
                <p className="text-slate-300 mb-6 max-w-xl">
                  {featuredService.description}
                </p>
                <div className="flex flex-wrap gap-4">
                  {featuredService.includes.map((item) => (
                    <span
                      key={item}
                      className="flex items-center gap-2 text-sm text-slate-200"
                    >
                      <svg className="w-4 h-4 text-primary shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex flex-col items-center gap-4 lg:min-w-[200px]">
                <div className="text-center">
                  <span className="text-5xl font-black text-white">
                    {featuredService.price}
                  </span>
                  <span className="text-lg text-slate-300 block">
                    RON / {featuredService.unit}
                  </span>
                </div>
                <Link
                  href={`/rezervare?serviciu=${featuredService.id}`}
                  className="w-full bg-primary hover:bg-primary/90 text-white py-4 px-8 rounded-xl font-bold text-center text-lg transition-all hover:scale-105 shadow-lg shadow-primary/30"
                >
                  Rezervă pachetul
                </Link>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* How It Works */}
      <section className="py-24 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-6 lg:px-20">
          <div className="text-center mb-16">
            <h2 className="text-primary text-sm font-black uppercase tracking-[0.3em] mb-4">
              Cum funcționează
            </h2>
            <h3 className="text-4xl md:text-5xl font-black text-slate-100">
              3 pași simpli
            </h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Alege serviciul",
                desc: "Explorează serviciile noastre cu prețuri transparente și alege ce se potrivește nevoilor tale.",
                icon: (
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 12h16.5m-16.5 3.75h16.5M3.75 19.5h16.5M5.625 4.5h12.75a1.875 1.875 0 010 3.75H5.625a1.875 1.875 0 010-3.75z" />
                  </svg>
                ),
              },
              {
                step: "02",
                title: "Selectează data",
                desc: "Alege ziua și ora care ți se potrivesc. Programul nostru e flexibil, luni-sâmbătă.",
                icon: (
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                  </svg>
                ),
              },
              {
                step: "03",
                title: "Confirmă rezervarea",
                desc: "Completează datele de contact și trimite cererea. Te contactăm noi pentru confirmare.",
                icon: (
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
              },
            ].map((item) => (
              <div
                key={item.step}
                className="relative flex flex-col items-center text-center p-8 rounded-2xl bg-white/[0.02] border border-white/10"
              >
                <div className="w-14 h-14 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center text-primary mb-6">
                  {item.icon}
                </div>
                <span className="text-primary/30 text-6xl font-black absolute top-4 right-6">
                  {item.step}
                </span>
                <h4 className="text-xl font-bold text-white mb-3">
                  {item.title}
                </h4>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-6 lg:px-20">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { value: "500+", label: "Ore de studio" },
            { value: "200+", label: "Proiecte finalizate" },
            { value: "150+", label: "Clienți mulțumiți" },
            { value: "5+", label: "Ani experiență" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="text-center p-6 rounded-xl bg-white/[0.02] border border-white/5"
            >
              <p className="text-3xl md:text-4xl font-black text-primary mb-1">
                {stat.value}
              </p>
              <p className="text-sm text-slate-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto bg-primary rounded-3xl p-12 lg:p-20 text-center relative overflow-hidden shadow-2xl shadow-primary/30">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
              <pattern id="cta-grid" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5" />
              </pattern>
              <rect width="100" height="100" fill="url(#cta-grid)" />
            </svg>
          </div>
          <div className="relative z-10 flex flex-col items-center gap-6">
            <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">
              Gata să înregistrezi?
            </h2>
            <p className="text-white/80 text-lg md:text-xl max-w-2xl">
              Rezervă-ți sesiunea acum și transformă-ți ideile în realitate.
              Echipament profesional, prețuri corecte.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mt-4">
              <Link
                href="/rezervare"
                className="bg-white text-primary px-10 py-4 rounded-xl font-black text-lg hover:scale-105 transition-all"
              >
                Rezervă sesiunea
              </Link>
              <Link
                href="/servicii"
                className="backdrop-blur-md border border-white/30 text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-white/10 transition-all"
              >
                Vezi toate serviciile
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="py-16 px-6 lg:px-20 max-w-7xl mx-auto">
        <div className="bg-white/[0.02] border border-white/10 rounded-2xl p-8 flex flex-col lg:flex-row items-center justify-between gap-10">
          <div className="flex-1">
            <h3 className="text-2xl font-bold text-slate-100 mb-4">
              Studioul din Dragomirna
            </h3>
            <p className="text-slate-400 mb-6 flex items-center gap-2">
              <svg className="w-5 h-5 text-primary shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Str. Mitocul Dragomirnei Nr. 82, Suceava, România
            </p>
            <div className="flex gap-4">
              <div className="bg-white/5 p-4 rounded-xl flex-1">
                <p className="text-xs font-black uppercase text-primary mb-1">
                  Program
                </p>
                <p className="text-sm text-slate-200">Lun–Vin: 09:00–18:00</p>
                <p className="text-sm text-slate-200">Sâm: 10:00–14:00</p>
              </div>
              <div className="bg-white/5 p-4 rounded-xl flex-1">
                <p className="text-xs font-black uppercase text-primary mb-1">
                  Contact rapid
                </p>
                <p className="text-sm text-slate-200">+40 XXX XXX XXX</p>
              </div>
            </div>
          </div>
          <div className="w-full lg:w-1/2 h-48 rounded-xl overflow-hidden border border-white/10">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d10640.9!2d26.1547!3d47.7453!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4734fc07fba47c6d%3A0x400147600007e30!2sDragomirna!5e0!3m2!1sro!2sro!4v1700000000000!5m2!1sro!2sro"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "grayscale(1) contrast(1.2) opacity(0.7)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Locație Simply Mind Studio"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
