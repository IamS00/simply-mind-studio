"use client";

import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import Link from "next/link";
import { services } from "@/lib/services";

interface Reservation {
  id: string;
  service: string;
  date: string;
  time: string;
  name: string;
  phone: string;
  email: string;
  message: string | null;
  status: string;
  createdAt: string;
}

const statusConfig: Record<
  string,
  { label: string; color: string; bg: string }
> = {
  pending: {
    label: "În așteptare",
    color: "text-amber-400",
    bg: "bg-amber-400/10 border-amber-400/20",
  },
  confirmed: {
    label: "Confirmată",
    color: "text-emerald-400",
    bg: "bg-emerald-400/10 border-emerald-400/20",
  },
  rejected: {
    label: "Respinsă",
    color: "text-red-400",
    bg: "bg-red-400/10 border-red-400/20",
  },
  cancelled: {
    label: "Anulată",
    color: "text-slate-400",
    bg: "bg-slate-400/10 border-slate-400/20",
  },
};

export default function RezervariPage() {
  const { data: session, status: authStatus } = useSession();
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (authStatus === "authenticated") {
      fetch("/api/rezervari")
        .then((res) => res.json())
        .then((data) => {
          setReservations(data);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    } else if (authStatus === "unauthenticated") {
      setLoading(false);
    }
  }, [authStatus]);

  const handleCancel = async (id: string) => {
    const res = await fetch(`/api/rezervari/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: "cancelled" }),
    });
    if (res.ok) {
      setReservations((prev) =>
        prev.map((r) => (r.id === id ? { ...r, status: "cancelled" } : r))
      );
    }
  };

  if (authStatus === "loading" || loading) {
    return (
      <main className="flex-1 flex items-center justify-center min-h-[60vh]">
        <p className="text-slate-400">Se încarcă...</p>
      </main>
    );
  }

  if (!session) {
    return (
      <main className="flex-1 flex items-center justify-center min-h-[60vh] px-6">
        <div className="text-center">
          <h1 className="text-3xl font-black text-white mb-4">
            Trebuie să fii conectat
          </h1>
          <p className="text-slate-400 mb-6">
            Conectează-te cu Google pentru a vedea rezervările tale.
          </p>
          <Link
            href="/rezervare"
            className="bg-primary text-white font-bold py-3 px-8 rounded-xl"
          >
            Mergi la rezervare
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1">
      <div className="w-full max-w-[1200px] mx-auto px-6 py-12 md:px-10 lg:py-20">
        {/* Header */}
        <div className="mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <span className="text-primary text-sm font-bold uppercase tracking-[0.3em] mb-4 block">
              Contul meu
            </span>
            <h1 className="text-white text-4xl md:text-5xl font-black leading-tight tracking-tight">
              Rezervările mele
            </h1>
          </div>
          <Link
            href="/rezervare"
            className="bg-primary hover:bg-primary/90 text-white font-bold py-3 px-6 rounded-xl transition-all shrink-0"
          >
            + Rezervare nouă
          </Link>
        </div>

        {reservations.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-20 h-20 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-6">
              <svg
                className="w-10 h-10 text-slate-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5"
                />
              </svg>
            </div>
            <h2 className="text-xl font-bold text-white mb-2">
              Nicio rezervare încă
            </h2>
            <p className="text-slate-400 mb-6">
              Nu ai nicio rezervare. Fă prima ta rezervare acum!
            </p>
            <Link
              href="/rezervare"
              className="bg-primary text-white font-bold py-3 px-8 rounded-xl inline-block"
            >
              Rezervă acum
            </Link>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {reservations.map((r) => {
              const serviceData = services.find((s) => s.id === r.service);
              const st = statusConfig[r.status] || statusConfig.pending;

              return (
                <div
                  key={r.id}
                  className="bg-white/[0.02] border border-white/10 rounded-2xl p-6 flex flex-col lg:flex-row lg:items-center gap-6"
                >
                  {/* Service + Date info */}
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-bold text-white">
                        {serviceData?.title || r.service}
                      </h3>
                      <span
                        className={`text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full border ${st.bg} ${st.color}`}
                      >
                        {st.label}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-4 text-sm text-slate-400">
                      <span className="flex items-center gap-1.5">
                        <svg
                          className="w-4 h-4 text-primary"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5"
                          />
                        </svg>
                        {new Date(r.date).toLocaleDateString("ro-RO", {
                          weekday: "short",
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <svg
                          className="w-4 h-4 text-primary"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                        {r.time}
                      </span>
                      {serviceData && (
                        <span className="font-medium text-white">
                          {serviceData.price} RON / {serviceData.unit}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  {(r.status === "pending" || r.status === "confirmed") && (
                    <button
                      onClick={() => handleCancel(r.id)}
                      className="text-sm font-medium text-red-400 hover:text-red-300 border border-red-400/20 hover:border-red-400/40 px-5 py-2 rounded-lg transition-all cursor-pointer shrink-0"
                    >
                      Anulează
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
