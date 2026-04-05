import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | Simply Mind Studio",
  description:
    "Contactează Simply Mind Studio din Dragomirna, Suceava. Adresă, telefon, email și program.",
};

export default function ContactPage() {
  return (
    <main className="flex-1">
      <div className="w-full max-w-[1200px] mx-auto px-6 py-12 md:px-10 lg:py-20">
        {/* Header */}
        <div className="mb-16">
          <span className="text-primary text-sm font-bold uppercase tracking-[0.3em] mb-4 block">
            Contact
          </span>
          <h1 className="text-white text-5xl md:text-6xl font-black leading-tight tracking-tight mb-6">
            Hai la studio
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl">
            Ai o întrebare sau vrei să discuți despre un proiect? Contactează-ne
            direct sau{" "}
            <Link href="/rezervare" className="text-primary font-medium hover:underline">
              fă o rezervare online
            </Link>
            .
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="flex flex-col gap-6">
            {/* Address */}
            <div className="flex items-start gap-5 p-6 rounded-2xl bg-white/[0.02] border border-white/10">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-1">Adresă</h3>
                <p className="text-slate-400">Str. Mitocul Dragomirnei Nr. 82</p>
                <p className="text-slate-400">Suceava, România</p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start gap-5 p-6 rounded-2xl bg-white/[0.02] border border-white/10">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-1">Telefon</h3>
                <p className="text-slate-400">+40 XXX XXX XXX</p>
                <p className="text-sm text-slate-500 mt-1">
                  Sună-ne direct pentru informații rapide
                </p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start gap-5 p-6 rounded-2xl bg-white/[0.02] border border-white/10">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-1">Email</h3>
                <p className="text-slate-400">contact@simplymind.studio</p>
                <p className="text-sm text-slate-500 mt-1">
                  Răspundem în maxim 24 de ore
                </p>
              </div>
            </div>

            {/* Schedule */}
            <div className="flex items-start gap-5 p-6 rounded-2xl bg-white/[0.02] border border-white/10">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-1">Program</h3>
                <p className="text-slate-400">Luni – Vineri: 09:00 – 18:00</p>
                <p className="text-slate-400">Sâmbătă: 10:00 – 14:00</p>
                <p className="text-slate-400">Duminică: Închis</p>
              </div>
            </div>

            {/* Social */}
            <div className="flex gap-4 mt-2">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center hover:bg-primary transition-colors text-slate-300 hover:text-white"
                aria-label="Facebook"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center hover:bg-primary transition-colors text-slate-300 hover:text-white"
                aria-label="Instagram"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center hover:bg-primary transition-colors text-slate-300 hover:text-white"
                aria-label="YouTube"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Map */}
          <div className="flex flex-col gap-6">
            <div className="w-full h-[400px] rounded-2xl overflow-hidden border border-white/10">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d10640.9!2d26.1547!3d47.7453!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4734fc07fba47c6d%3A0x400147600007e30!2sDragomirna!5e0!3m2!1sro!2sro!4v1700000000000!5m2!1sro!2sro"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Locație Simply Mind Studio"
              />
            </div>

            {/* Quick CTA */}
            <div className="bg-gradient-to-r from-primary/15 to-primary/5 border border-primary/30 rounded-2xl p-8 text-center">
              <h3 className="text-2xl font-black text-white mb-3">
                Pregătit să rezervi?
              </h3>
              <p className="text-slate-400 mb-6">
                Alege serviciul dorit și programează-ți sesiunea online.
              </p>
              <Link
                href="/rezervare"
                className="inline-flex bg-primary hover:bg-primary/90 text-white font-bold py-3 px-8 rounded-xl transition-all hover:scale-105 shadow-lg shadow-primary/30"
              >
                Rezervă acum
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
