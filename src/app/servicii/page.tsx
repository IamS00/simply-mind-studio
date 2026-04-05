import Link from "next/link";
import type { Metadata } from "next";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Servicii & Prețuri | Simply Mind Studio",
  description:
    "Servicii de înregistrare audio, producție muzicală, mixaj, masterizare, podcast și filmare studio. Prețuri transparente.",
};

const serviceIcons: Record<string, React.ReactNode> = {
  "inregistrare-audio": (
    <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z" />
    </svg>
  ),
  "productie-muzicala": (
    <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 9l10.5-3m0 6.553v3.75a2.25 2.25 0 01-1.632 2.163l-1.32.377a1.803 1.803 0 11-.99-3.467l2.31-.66a2.25 2.25 0 001.632-2.163zm0 0V2.25L9 5.25v10.303m0 0v3.75a2.25 2.25 0 01-1.632 2.163l-1.32.377a1.803 1.803 0 01-.99-3.467l2.31-.66A2.25 2.25 0 009 15.553z" />
    </svg>
  ),
  mixaj: (
    <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" />
    </svg>
  ),
  master: (
    <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
    </svg>
  ),
  podcast: (
    <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z" />
    </svg>
  ),
  filmare: (
    <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="m15.75 10.5 4.72-4.72a.75.75 0 0 1 1.28.53v11.38a.75.75 0 0 1-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 0 0 2.25-2.25v-9a2.25 2.25 0 0 0-2.25-2.25h-9A2.25 2.25 0 0 0 2.25 7.5v9a2.25 2.25 0 0 0 2.25 2.25Z" />
    </svg>
  ),
  "pachet-complet": (
    <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 11.25v8.25a1.5 1.5 0 01-1.5 1.5H5.25a1.5 1.5 0 01-1.5-1.5v-8.25M12 4.875A2.625 2.625 0 109.375 7.5H12m0-2.625V7.5m0-2.625A2.625 2.625 0 1114.625 7.5H12m0 0V21m-8.625-9.75h18c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125h-18c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
    </svg>
  ),
};

export default function ServiciiPage() {
  return (
    <main className="flex-1">
      <div className="w-full max-w-[1200px] mx-auto px-6 py-12 md:px-10 lg:py-20">
        {/* Header */}
        <div className="flex flex-col gap-6 mb-16 max-w-3xl">
          <span className="text-primary font-bold uppercase tracking-widest text-sm">
            Servicii & Prețuri
          </span>
          <h1 className="text-white text-5xl md:text-6xl font-black leading-tight tracking-tight">
            Tot ce ai nevoie,{" "}
            <span className="text-gradient">la un click distanță</span>
          </h1>
          <p className="text-slate-400 text-lg md:text-xl leading-relaxed">
            Prețuri transparente, fără costuri ascunse. Alege serviciul,
            rezervă online și vino la studio.
          </p>
        </div>

        {/* Services List */}
        <div className="flex flex-col gap-6">
          {services.map((service) => (
            <div
              key={service.id}
              className={`card-hover relative flex flex-col lg:flex-row lg:items-center gap-8 p-8 rounded-2xl border ${
                service.popular
                  ? "bg-gradient-to-r from-primary/15 to-primary/5 border-primary/40"
                  : "bg-white/[0.02] border-white/10"
              }`}
            >
              {service.popular && (
                <div className="absolute top-4 right-4 bg-primary text-white text-xs font-black uppercase tracking-widest px-4 py-1.5 rounded-full">
                  Cel mai popular
                </div>
              )}

              {/* Icon + Info */}
              <div className="flex-1">
                <div className="flex items-start gap-5">
                  <div className="text-primary shrink-0 mt-1">
                    {serviceIcons[service.id]}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2">
                      {service.title}
                    </h3>
                    <p className="text-slate-400 leading-relaxed mb-5">
                      {service.description}
                    </p>
                    <div className="grid sm:grid-cols-2 gap-2">
                      {service.includes.map((item) => (
                        <span
                          key={item}
                          className="flex items-center gap-2 text-sm text-slate-300"
                        >
                          <svg className="w-4 h-4 text-primary shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Price + CTA */}
              <div className="lg:min-w-[220px] flex flex-row lg:flex-col items-center lg:items-end justify-between lg:justify-center gap-4">
                <div className="text-right">
                  <span className="text-4xl font-black text-white">
                    {service.price}
                  </span>
                  <span className="text-sm text-slate-400 block">
                    RON / {service.unit}
                  </span>
                </div>
                <Link
                  href={`/rezervare?serviciu=${service.id}`}
                  className={`px-8 py-3 rounded-xl font-bold text-sm transition-all hover:scale-105 ${
                    service.popular
                      ? "bg-primary text-white shadow-lg shadow-primary/30"
                      : "bg-primary/10 text-primary border border-primary/20 hover:bg-primary hover:text-white"
                  }`}
                >
                  Rezervă acum
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* FAQ / Info */}
        <div className="mt-20 grid md:grid-cols-3 gap-6">
          {[
            {
              title: "Ce echipament aveți?",
              desc: "Microfoane condenser profesionale, preamp-uri de studio, monitoare de referință, cameră 4K, iluminare LED și green screen.",
            },
            {
              title: "Pot anula rezervarea?",
              desc: "Da, anularea e gratuită cu minim 24 de ore înainte. Pentru anulări tardive, contactează-ne telefonic.",
            },
            {
              title: "Includeți inginer de sunet?",
              desc: "Da, fiecare sesiune de înregistrare și mixaj include asistență tehnică din partea inginerului nostru de sunet.",
            },
          ].map((faq) => (
            <div
              key={faq.title}
              className="p-6 rounded-xl bg-white/[0.02] border border-white/10"
            >
              <h4 className="text-lg font-bold text-white mb-3">{faq.title}</h4>
              <p className="text-sm text-slate-400 leading-relaxed">
                {faq.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
