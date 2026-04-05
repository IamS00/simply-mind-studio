"use client";

import { useSession } from "next-auth/react";
import { useEffect, useState, useMemo } from "react";
import { services, timeSlots } from "@/lib/services";

// ─── Types & Config ──────────────────────────────────────────────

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
  user?: { name: string | null; email: string | null; image: string | null };
}

const statusConfig: Record<string, { label: string; color: string; bg: string; dot: string }> = {
  pending: { label: "În așteptare", color: "text-amber-400", bg: "bg-amber-400/10 border-amber-400/20", dot: "bg-amber-400" },
  confirmed: { label: "Confirmată", color: "text-emerald-400", bg: "bg-emerald-400/10 border-emerald-400/20", dot: "bg-emerald-400" },
  rejected: { label: "Respinsă", color: "text-red-400", bg: "bg-red-400/10 border-red-400/20", dot: "bg-red-400" },
  cancelled: { label: "Anulată", color: "text-slate-400", bg: "bg-slate-400/10 border-slate-400/20", dot: "bg-slate-500" },
};

const statusActions: Record<string, { label: string; newStatus: string }[]> = {
  pending: [
    { label: "Confirmă", newStatus: "confirmed" },
    { label: "Respinge", newStatus: "rejected" },
  ],
  confirmed: [{ label: "Respinge", newStatus: "rejected" }],
  rejected: [{ label: "Confirmă", newStatus: "confirmed" }],
  cancelled: [{ label: "Reactivează", newStatus: "pending" }],
};

// ─── Calendar helpers ────────────────────────────────────────────

const DAYS_RO = ["Lun", "Mar", "Mie", "Joi", "Vin", "Sâm", "Dum"];
const MONTHS_RO = [
  "Ianuarie", "Februarie", "Martie", "Aprilie", "Mai", "Iunie",
  "Iulie", "August", "Septembrie", "Octombrie", "Noiembrie", "Decembrie",
];

function toDateStr(y: number, m: number, d: number) {
  return `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
}

function getCalendarDays(year: number, month: number) {
  const firstDay = new Date(year, month, 1).getDay();
  const startOffset = firstDay === 0 ? 6 : firstDay - 1;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrevMonth = new Date(year, month, 0).getDate();

  const cells: { day: number; currentMonth: boolean; dateStr: string }[] = [];
  for (let i = startOffset - 1; i >= 0; i--) {
    const d = daysInPrevMonth - i;
    const m = month === 0 ? 11 : month - 1;
    const y = month === 0 ? year - 1 : year;
    cells.push({ day: d, currentMonth: false, dateStr: toDateStr(y, m, d) });
  }
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({ day: d, currentMonth: true, dateStr: toDateStr(year, month, d) });
  }
  const remaining = 42 - cells.length;
  for (let d = 1; d <= remaining; d++) {
    const m = month === 11 ? 0 : month + 1;
    const y = month === 11 ? year + 1 : year;
    cells.push({ day: d, currentMonth: false, dateStr: toDateStr(y, m, d) });
  }
  return cells;
}

// ─── Main component ──────────────────────────────────────────────

export default function AdminPage() {
  const { data: session, status: authStatus } = useSession();
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);

  // Calendar state
  const [calMonth, setCalMonth] = useState(new Date().getMonth());
  const [calYear, setCalYear] = useState(new Date().getFullYear());
  const [selectedDate, setSelectedDate] = useState(
    toDateStr(new Date().getFullYear(), new Date().getMonth(), new Date().getDate())
  );

  // Create form
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newService, setNewService] = useState("");
  const [newDate, setNewDate] = useState("");
  const [newTime, setNewTime] = useState("");
  const [newName, setNewName] = useState("");
  const [newPhone, setNewPhone] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState("");

  useEffect(() => {
    if (authStatus === "authenticated" && session?.user?.role === "admin") {
      fetchReservations();
    } else if (authStatus !== "loading") {
      setLoading(false);
    }
  }, [authStatus, session]);

  const fetchReservations = async () => {
    try {
      const res = await fetch("/api/rezervari?all=true");
      if (res.ok) setReservations(await res.json());
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id: string, status: string) => {
    const res = await fetch(`/api/rezervari/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setReservations((prev) =>
        prev.map((r) => (r.id === id ? { ...r, status } : r))
      );
    }
  };

  const deleteReservation = async (id: string) => {
    const res = await fetch(`/api/rezervari/${id}`, { method: "DELETE" });
    if (res.ok) setReservations((prev) => prev.filter((r) => r.id !== id));
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreating(true);
    setCreateError("");
    try {
      const res = await fetch("/api/rezervari", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service: newService,
          date: newDate,
          time: newTime,
          name: newName,
          phone: newPhone,
          email: newEmail,
        }),
      });
      if (res.ok) {
        setShowCreateForm(false);
        setNewService("");
        setNewDate("");
        setNewTime("");
        setNewName("");
        setNewPhone("");
        setNewEmail("");
        fetchReservations();
      } else {
        const data = await res.json();
        setCreateError(data.error || "Eroare la creare");
      }
    } finally {
      setCreating(false);
    }
  };

  // ── Computed data
  const calendarDays = useMemo(() => getCalendarDays(calYear, calMonth), [calYear, calMonth]);
  const today = toDateStr(new Date().getFullYear(), new Date().getMonth(), new Date().getDate());

  // Group reservations by date (active only: pending + confirmed)
  const reservationsByDate = useMemo(() => {
    const map: Record<string, Reservation[]> = {};
    for (const r of reservations) {
      if (!map[r.date]) map[r.date] = [];
      map[r.date].push(r);
    }
    return map;
  }, [reservations]);

  // Active (non-cancelled/rejected) reservations count per date
  const activeCountByDate = useMemo(() => {
    const map: Record<string, number> = {};
    for (const r of reservations) {
      if (r.status === "pending" || r.status === "confirmed") {
        map[r.date] = (map[r.date] || 0) + 1;
      }
    }
    return map;
  }, [reservations]);

  // Selected date reservations
  const selectedReservations = useMemo(() => {
    return (reservationsByDate[selectedDate] || []).sort((a, b) =>
      a.time.localeCompare(b.time)
    );
  }, [reservationsByDate, selectedDate]);

  // Calendar navigation
  function prevMonth() {
    if (calMonth === 0) { setCalMonth(11); setCalYear(calYear - 1); }
    else setCalMonth(calMonth - 1);
  }
  function nextMonth() {
    if (calMonth === 11) { setCalMonth(0); setCalYear(calYear + 1); }
    else setCalMonth(calMonth + 1);
  }

  // Stats
  const stats = {
    total: reservations.filter((r) => r.status !== "cancelled" && r.status !== "rejected").length,
    pending: reservations.filter((r) => r.status === "pending").length,
    confirmed: reservations.filter((r) => r.status === "confirmed").length,
    today: reservations.filter(
      (r) => r.date === today && (r.status === "confirmed" || r.status === "pending")
    ).length,
  };

  // ── Auth guard
  if (authStatus === "loading" || loading) {
    return (
      <main className="flex-1 flex items-center justify-center min-h-[60vh]">
        <p className="text-slate-400">Se încarcă...</p>
      </main>
    );
  }
  if (!session || session.user.role !== "admin") {
    return (
      <main className="flex-1 flex items-center justify-center min-h-[60vh] px-6">
        <div className="text-center">
          <h1 className="text-3xl font-black text-white mb-4">Acces interzis</h1>
          <p className="text-slate-400">Această pagină este doar pentru administratori.</p>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1">
      <div className="w-full max-w-[1400px] mx-auto px-6 py-12 md:px-10 lg:py-16">
        {/* Header */}
        <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <span className="text-primary text-sm font-bold uppercase tracking-[0.3em] mb-4 block">
              Panou Admin
            </span>
            <h1 className="text-white text-4xl md:text-5xl font-black leading-tight tracking-tight">
              Gestionare Rezervări
            </h1>
          </div>
          <button
            onClick={() => setShowCreateForm(!showCreateForm)}
            className="bg-primary hover:bg-primary/90 text-white font-bold py-3 px-6 rounded-xl transition-all shrink-0 cursor-pointer"
          >
            {showCreateForm ? "Închide formularul" : "+ Rezervare manuală"}
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          <div className="bg-white/[0.02] border border-white/10 rounded-xl p-5">
            <p className="text-sm text-slate-400 mb-1">Active</p>
            <p className="text-3xl font-black text-white">{stats.total}</p>
          </div>
          <div className="bg-amber-400/5 border border-amber-400/20 rounded-xl p-5">
            <p className="text-sm text-amber-400 mb-1">În așteptare</p>
            <p className="text-3xl font-black text-amber-400">{stats.pending}</p>
          </div>
          <div className="bg-emerald-400/5 border border-emerald-400/20 rounded-xl p-5">
            <p className="text-sm text-emerald-400 mb-1">Confirmate</p>
            <p className="text-3xl font-black text-emerald-400">{stats.confirmed}</p>
          </div>
          <div className="bg-primary/5 border border-primary/20 rounded-xl p-5">
            <p className="text-sm text-primary mb-1">Azi</p>
            <p className="text-3xl font-black text-primary">{stats.today}</p>
          </div>
        </div>

        {/* Create Form */}
        {showCreateForm && (
          <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6 md:p-8 mb-10">
            <h2 className="text-lg font-bold text-white mb-6">
              Rezervare manuală (client care sună)
            </h2>
            {createError && (
              <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-medium">
                {createError}
              </div>
            )}
            <form onSubmit={handleCreate} className="flex flex-col gap-5">
              <div className="grid sm:grid-cols-3 gap-5">
                <div>
                  <label className="text-sm font-medium text-slate-300 mb-2 block">Serviciu</label>
                  <select value={newService} onChange={(e) => setNewService(e.target.value)} required className="w-full bg-background-dark border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary outline-none">
                    <option value="">Selectează...</option>
                    {services.map((s) => (<option key={s.id} value={s.id}>{s.title} — {s.price} RON</option>))}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-300 mb-2 block">Data</label>
                  <input type="date" value={newDate} onChange={(e) => setNewDate(e.target.value)} min={today} required className="w-full bg-background-dark border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary outline-none" />
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-300 mb-2 block">Ora</label>
                  <select value={newTime} onChange={(e) => setNewTime(e.target.value)} required className="w-full bg-background-dark border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary outline-none">
                    <option value="">Selectează...</option>
                    {timeSlots.map((t) => (<option key={t} value={t}>{t}</option>))}
                  </select>
                </div>
              </div>
              <div className="grid sm:grid-cols-3 gap-5">
                <div>
                  <label className="text-sm font-medium text-slate-300 mb-2 block">Nume client</label>
                  <input type="text" value={newName} onChange={(e) => setNewName(e.target.value)} required placeholder="Ion Popescu" className="w-full bg-background-dark border border-white/10 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:border-primary outline-none" />
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-300 mb-2 block">Telefon</label>
                  <input type="tel" value={newPhone} onChange={(e) => setNewPhone(e.target.value)} required placeholder="+40 7XX XXX XXX" className="w-full bg-background-dark border border-white/10 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:border-primary outline-none" />
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-300 mb-2 block">Email</label>
                  <input type="email" value={newEmail} onChange={(e) => setNewEmail(e.target.value)} required placeholder="email@exemplu.com" className="w-full bg-background-dark border border-white/10 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:border-primary outline-none" />
                </div>
              </div>
              <div className="flex gap-4">
                <button type="submit" disabled={creating} className="bg-primary hover:bg-primary/90 text-white font-bold py-3 px-8 rounded-xl transition-all cursor-pointer disabled:opacity-50">
                  {creating ? "Se creează..." : "Creează rezervarea"}
                </button>
                <button type="button" onClick={() => setShowCreateForm(false)} className="bg-white/10 text-white font-bold py-3 px-8 rounded-xl transition-all cursor-pointer">
                  Anulează
                </button>
              </div>
            </form>
          </div>
        )}

        {/* ═══ CALENDAR + DAY DETAIL ═══ */}
        <div className="grid lg:grid-cols-5 gap-8">
          {/* Calendar */}
          <div className="lg:col-span-3 bg-white/[0.02] border border-white/10 rounded-2xl p-6 md:p-8">
            {/* Month nav */}
            <div className="flex items-center justify-between mb-6">
              <button type="button" onClick={prevMonth} className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white hover:border-primary/30 transition-all cursor-pointer">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <h3 className="text-xl font-black text-white">
                {MONTHS_RO[calMonth]} {calYear}
              </h3>
              <button type="button" onClick={nextMonth} className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white hover:border-primary/30 transition-all cursor-pointer">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>

            {/* Day headers */}
            <div className="grid grid-cols-7 mb-2">
              {DAYS_RO.map((d) => (
                <div key={d} className="text-center text-xs font-bold uppercase tracking-wider text-slate-500 py-2">
                  {d}
                </div>
              ))}
            </div>

            {/* Calendar grid */}
            <div className="grid grid-cols-7 gap-1">
              {calendarDays.map((cell, idx) => {
                const isSelected = cell.dateStr === selectedDate;
                const isToday = cell.dateStr === today;
                const count = activeCountByDate[cell.dateStr] || 0;
                const hasAny = (reservationsByDate[cell.dateStr] || []).length > 0;
                const hasPending = (reservationsByDate[cell.dateStr] || []).some(
                  (r) => r.status === "pending"
                );

                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      if (cell.currentMonth) setSelectedDate(cell.dateStr);
                    }}
                    className={`
                      relative aspect-square rounded-lg flex flex-col items-center justify-center text-sm font-medium transition-all cursor-pointer
                      ${!cell.currentMonth ? "opacity-20" : "hover:bg-white/5"}
                      ${isSelected ? "!bg-primary !text-white ring-2 ring-primary/50 shadow-lg shadow-primary/20" : ""}
                      ${isToday && !isSelected ? "ring-1 ring-white/20" : ""}
                      ${!isSelected && cell.currentMonth ? "text-slate-200" : ""}
                    `}
                  >
                    <span className={isSelected ? "font-black" : ""}>{cell.day}</span>
                    {/* Reservation indicator dots */}
                    {cell.currentMonth && hasAny && !isSelected && (
                      <div className="absolute bottom-1 flex gap-0.5">
                        {count > 0 && (
                          <span className={`w-1.5 h-1.5 rounded-full ${hasPending ? "bg-amber-400" : "bg-emerald-400"}`} />
                        )}
                        {count > 1 && (
                          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                        )}
                        {count > 3 && (
                          <span className="w-1.5 h-1.5 rounded-full bg-primary/50" />
                        )}
                      </div>
                    )}
                    {/* Count badge for busy days */}
                    {cell.currentMonth && count > 0 && !isSelected && (
                      <span className="absolute top-0.5 right-0.5 text-[9px] font-black text-primary">
                        {count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Legend */}
            <div className="flex flex-wrap gap-5 mt-5 pt-5 border-t border-white/5">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                Are cereri în așteptare
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                Doar confirmate
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <span className="w-2.5 h-2.5 rounded-full bg-primary" />
                Multiple rezervări
              </div>
            </div>
          </div>

          {/* ═══ DAY DETAIL PANEL ═══ */}
          <div className="lg:col-span-2">
            <div className="sticky top-24 bg-white/[0.02] border border-white/10 rounded-2xl p-6 md:p-8">
              <h3 className="text-lg font-bold text-white mb-1">
                {new Date(selectedDate).toLocaleDateString("ro-RO", {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </h3>
              <p className="text-sm text-slate-400 mb-6">
                {selectedReservations.filter((r) => r.status === "pending" || r.status === "confirmed").length} rezervări active
              </p>

              {selectedReservations.length === 0 ? (
                <div className="text-center py-10">
                  <p className="text-slate-500 text-sm">Nicio rezervare în această zi</p>
                </div>
              ) : (
                <div className="flex flex-col gap-3 max-h-[60vh] overflow-y-auto pr-1">
                  {selectedReservations.map((r) => {
                    const serviceData = services.find((s) => s.id === r.service);
                    const st = statusConfig[r.status] || statusConfig.pending;
                    const actions = statusActions[r.status] || [];

                    return (
                      <div
                        key={r.id}
                        className={`p-4 rounded-xl border ${
                          r.status === "pending"
                            ? "border-amber-400/30 bg-amber-400/5"
                            : r.status === "confirmed"
                              ? "border-emerald-400/20 bg-emerald-400/5"
                              : "border-white/5 bg-white/[0.01]"
                        }`}
                      >
                        {/* Time + Status */}
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <span className={`w-2 h-2 rounded-full ${st.dot}`} />
                            <span className="text-lg font-black text-white">{r.time}</span>
                          </div>
                          <span className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full border ${st.bg} ${st.color}`}>
                            {st.label}
                          </span>
                        </div>

                        {/* Service */}
                        <p className="text-sm font-bold text-white mb-1">
                          {serviceData?.title || r.service}
                          {serviceData && (
                            <span className="text-slate-400 font-normal"> — {serviceData.price} RON</span>
                          )}
                        </p>

                        {/* Client info */}
                        <div className="flex flex-col gap-0.5 text-xs text-slate-400 mb-3">
                          <span className="text-white font-medium">{r.name}</span>
                          <span>{r.phone}</span>
                          <span>{r.email}</span>
                          {r.message && (
                            <span className="italic text-slate-500 mt-1">&quot;{r.message}&quot;</span>
                          )}
                        </div>

                        {/* Actions */}
                        <div className="flex flex-wrap gap-2">
                          {actions.map((action) => (
                            <button
                              key={action.newStatus}
                              onClick={() => updateStatus(r.id, action.newStatus)}
                              className={`text-[11px] font-bold px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                                action.newStatus === "confirmed"
                                  ? "bg-emerald-400/10 text-emerald-400 border border-emerald-400/20 hover:bg-emerald-400/20"
                                  : action.newStatus === "rejected"
                                    ? "bg-red-400/10 text-red-400 border border-red-400/20 hover:bg-red-400/20"
                                    : "bg-white/5 text-slate-300 border border-white/10 hover:bg-white/10"
                              }`}
                            >
                              {action.label}
                            </button>
                          ))}
                          <button
                            onClick={() => {
                              if (confirm("Ștergi definitiv?")) deleteReservation(r.id);
                            }}
                            className="text-[11px] font-bold px-2 py-1.5 rounded-lg bg-white/5 text-slate-500 border border-white/5 hover:text-red-400 hover:border-red-400/20 transition-all cursor-pointer"
                          >
                            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
