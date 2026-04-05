"use client";

import { useState, useEffect, useMemo, Suspense, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import { useSession, signIn } from "next-auth/react";
import { services, timeSlots, SATURDAY_SLOTS } from "@/lib/services";

// ─── Calendar helpers ────────────────────────────────────────────

const DAYS_RO = ["Lun", "Mar", "Mie", "Joi", "Vin", "Sâm", "Dum"];
const MONTHS_RO = [
  "Ianuarie",
  "Februarie",
  "Martie",
  "Aprilie",
  "Mai",
  "Iunie",
  "Iulie",
  "August",
  "Septembrie",
  "Octombrie",
  "Noiembrie",
  "Decembrie",
];

function toDateStr(year: number, month: number, day: number) {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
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
    cells.push({
      day: d,
      currentMonth: true,
      dateStr: toDateStr(year, month, d),
    });
  }

  const remaining = 42 - cells.length;
  for (let d = 1; d <= remaining; d++) {
    const m = month === 11 ? 0 : month + 1;
    const y = month === 11 ? year + 1 : year;
    cells.push({ day: d, currentMonth: false, dateStr: toDateStr(y, m, d) });
  }

  return cells;
}

type DayStatus = "past" | "closed" | "full" | "partial" | "available";

// ─── Main component ──────────────────────────────────────────────

function BookingForm() {
  const { data: session, status: authStatus } = useSession();
  const searchParams = useSearchParams();
  const preselected = searchParams.get("serviciu");

  const [selectedService, setSelectedService] = useState(preselected || "");
  const [calMonth, setCalMonth] = useState(new Date().getMonth());
  const [calYear, setCalYear] = useState(new Date().getFullYear());
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [occupied, setOccupied] = useState<Record<string, string[]>>({});

  useEffect(() => {
    if (preselected) setSelectedService(preselected);
  }, [preselected]);

  // Pre-fill name/email from session
  useEffect(() => {
    if (session?.user) {
      if (session.user.name && !name) setName(session.user.name);
      if (session.user.email && !email) setEmail(session.user.email);
    }
  }, [session, name, email]);

  // Fetch occupied slots from API
  const fetchOccupied = useCallback(async () => {
    try {
      const res = await fetch("/api/rezervari/occupied");
      if (res.ok) {
        const data = await res.json();
        setOccupied(data);
      }
    } catch {
      // Silently fail — calendar shows all as available
    }
  }, []);

  useEffect(() => {
    fetchOccupied();
  }, [fetchOccupied]);

  const calendarDays = useMemo(
    () => getCalendarDays(calYear, calMonth),
    [calYear, calMonth]
  );

  const today = new Date();
  const todayStr = toDateStr(
    today.getFullYear(),
    today.getMonth(),
    today.getDate()
  );

  const selectedServiceData = services.find((s) => s.id === selectedService);

  function prevMonth() {
    if (calMonth === 0) {
      setCalMonth(11);
      setCalYear(calYear - 1);
    } else {
      setCalMonth(calMonth - 1);
    }
  }
  function nextMonth() {
    if (calMonth === 11) {
      setCalMonth(0);
      setCalYear(calYear + 1);
    } else {
      setCalMonth(calMonth + 1);
    }
  }

  const canGoPrev =
    calYear > today.getFullYear() ||
    (calYear === today.getFullYear() && calMonth > today.getMonth());

  function getDayStatus(dateStr: string, currentMonth: boolean): DayStatus {
    if (!currentMonth) return "past";
    if (dateStr < todayStr) return "past";

    const date = new Date(dateStr);
    const dayOfWeek = date.getDay();
    if (dayOfWeek === 0) return "closed";

    const dayOccupied = occupied[dateStr] || [];
    const daySlots = dayOfWeek === 6 ? SATURDAY_SLOTS : timeSlots;

    if (dayOccupied.length >= daySlots.length) return "full";
    if (dayOccupied.length > 0) return "partial";
    return "available";
  }

  const availableSlots = useMemo(() => {
    if (!selectedDate) return [];
    const date = new Date(selectedDate);
    const dayOfWeek = date.getDay();
    const daySlots = dayOfWeek === 6 ? SATURDAY_SLOTS : timeSlots;
    const dayOccupied = occupied[selectedDate] || [];
    return daySlots.map((slot) => ({
      time: slot,
      available: !dayOccupied.includes(slot),
    }));
  }, [selectedDate, occupied]);

  useEffect(() => {
    setSelectedTime("");
  }, [selectedDate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!session?.user) {
      signIn("google");
      return;
    }
    setSubmitting(true);
    setSubmitError("");
    try {
      const res = await fetch("/api/rezervari", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service: selectedService,
          date: selectedDate,
          time: selectedTime,
          name,
          phone,
          email,
          message,
        }),
      });
      if (res.ok) {
        setSubmitted(true);
        fetchOccupied();
      } else {
        const data = await res.json();
        setSubmitError(data.error || "A apărut o eroare. Încearcă din nou.");
        fetchOccupied();
      }
    } finally {
      setSubmitting(false);
    }
  };

  // ── Loading state
  if (authStatus === "loading") {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-slate-400">Se încarcă...</div>
      </div>
    );
  }

  // ── Success screen
  if (submitted) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-6">
        <div className="text-center max-w-lg">
          <div className="w-20 h-20 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center mx-auto mb-8">
            <svg
              className="w-10 h-10 text-primary"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
            Cererea a fost trimisă!
          </h2>
          <p className="text-slate-400 text-lg mb-2">
            Mulțumim, <span className="text-white font-medium">{name}</span>!
          </p>
          <p className="text-slate-400 mb-8">
            Te vom contacta în cel mai scurt timp pentru a confirma rezervarea
            {selectedServiceData && (
              <>
                {" "}
                pentru{" "}
                <span className="text-primary font-medium">
                  {selectedServiceData.title}
                </span>
              </>
            )}
            {selectedDate && (
              <>
                {" "}
                pe{" "}
                <span className="text-white font-medium">
                  {new Date(selectedDate).toLocaleDateString("ro-RO", {
                    weekday: "long",
                    day: "numeric",
                    month: "long",
                  })}
                </span>
              </>
            )}
            {selectedTime && (
              <>
                {" "}
                la <span className="text-white font-medium">{selectedTime}</span>
              </>
            )}
            .
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => {
                setSubmitted(false);
                setSelectedService("");
                setSelectedDate("");
                setSelectedTime("");
                setName(session?.user?.name || "");
                setPhone("");
                setEmail(session?.user?.email || "");
                setMessage("");
              }}
              className="bg-primary hover:bg-primary/90 text-white font-bold py-3 px-8 rounded-xl transition-all cursor-pointer"
            >
              Fă o nouă rezervare
            </button>
            <a
              href="/rezervari"
              className="bg-white/10 hover:bg-white/20 text-white font-bold py-3 px-8 rounded-xl transition-all text-center"
            >
              Vezi rezervările tale
            </a>
          </div>
        </div>
      </div>
    );
  }

  // ── Main form
  return (
    <div className="w-full max-w-[1200px] mx-auto px-6 py-12 md:px-10 lg:py-20">
      {/* Header */}
      <div className="mb-12">
        <span className="text-primary text-sm font-bold uppercase tracking-[0.3em] mb-4 block">
          Rezervare online
        </span>
        <h1 className="text-white text-4xl md:text-5xl font-black leading-tight tracking-tight mb-4">
          Rezervă-ți sesiunea
        </h1>
        <p className="text-slate-400 text-lg max-w-2xl">
          Alege serviciul, vezi disponibilitatea pe calendar și selectează
          intervalul care ți se potrivește.
        </p>
      </div>

      {/* Login prompt if not authenticated */}
      {!session && (
        <div className="mb-8 p-6 rounded-2xl bg-primary/5 border border-primary/20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-white font-bold mb-1">
              Conectează-te pentru a rezerva
            </p>
            <p className="text-sm text-slate-400">
              Este nevoie de un cont Google pentru a trimite o cerere de
              rezervare.
            </p>
          </div>
          <button
            onClick={() => signIn("google")}
            className="flex items-center gap-3 bg-white text-gray-800 font-bold py-3 px-6 rounded-xl hover:shadow-lg transition-all shrink-0 cursor-pointer"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            Continuă cu Google
          </button>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="grid lg:grid-cols-3 gap-8">
          {/* ═══ LEFT COLUMN ═══ */}
          <div className="lg:col-span-2 flex flex-col gap-8">
            {/* ── Step 1: Service ── */}
            <div className="bg-white/[0.02] border border-white/10 rounded-2xl p-6 md:p-8">
              <h2 className="text-lg font-bold text-white mb-6 flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-primary text-white text-sm font-black flex items-center justify-center">
                  1
                </span>
                Alege serviciul
              </h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {services.map((service) => (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => setSelectedService(service.id)}
                    className={`text-left p-4 rounded-xl border transition-all cursor-pointer ${
                      selectedService === service.id
                        ? "border-primary bg-primary/10 shadow-lg shadow-primary/10"
                        : "border-white/10 bg-white/[0.01] hover:border-white/20"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span
                        className={`font-bold text-sm ${
                          selectedService === service.id
                            ? "text-primary"
                            : "text-white"
                        }`}
                      >
                        {service.title}
                      </span>
                      {service.popular && (
                        <span className="text-[10px] font-black uppercase tracking-wider bg-primary text-white px-2 py-0.5 rounded-full">
                          Top
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 mb-2">
                      {service.shortDesc}
                    </p>
                    <div className="flex items-baseline gap-1">
                      <span className="text-lg font-black text-white">
                        {service.price}
                      </span>
                      <span className="text-xs text-slate-400">
                        RON / {service.unit}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* ── Step 2: Calendar ── */}
            <div className="bg-white/[0.02] border border-white/10 rounded-2xl p-6 md:p-8">
              <h2 className="text-lg font-bold text-white mb-6 flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-primary text-white text-sm font-black flex items-center justify-center">
                  2
                </span>
                Alege data
              </h2>

              {/* Calendar Header */}
              <div className="flex items-center justify-between mb-6">
                <button
                  type="button"
                  onClick={prevMonth}
                  disabled={!canGoPrev}
                  className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white hover:border-primary/30 transition-all disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 19l-7-7 7-7"
                    />
                  </svg>
                </button>
                <h3 className="text-xl font-black text-white">
                  {MONTHS_RO[calMonth]} {calYear}
                </h3>
                <button
                  type="button"
                  onClick={nextMonth}
                  className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white hover:border-primary/30 transition-all cursor-pointer"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </button>
              </div>

              {/* Day headers */}
              <div className="grid grid-cols-7 mb-2">
                {DAYS_RO.map((d) => (
                  <div
                    key={d}
                    className="text-center text-xs font-bold uppercase tracking-wider text-slate-500 py-2"
                  >
                    {d}
                  </div>
                ))}
              </div>

              {/* Calendar grid */}
              <div className="grid grid-cols-7 gap-1">
                {calendarDays.map((cell, idx) => {
                  const status = getDayStatus(cell.dateStr, cell.currentMonth);
                  const isSelected = cell.dateStr === selectedDate;
                  const isToday = cell.dateStr === todayStr;
                  const isClickable =
                    status === "available" || status === "partial";

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={!isClickable}
                      onClick={() => {
                        if (isClickable) setSelectedDate(cell.dateStr);
                      }}
                      className={`
                        relative aspect-square rounded-lg flex flex-col items-center justify-center text-sm font-medium transition-all
                        ${!cell.currentMonth ? "opacity-20 cursor-default" : ""}
                        ${status === "past" && cell.currentMonth ? "text-slate-600 cursor-default" : ""}
                        ${status === "closed" ? "text-slate-600 cursor-default" : ""}
                        ${status === "full" ? "text-red-400/60 cursor-not-allowed bg-red-500/5" : ""}
                        ${status === "available" ? "text-emerald-400 bg-emerald-500/5 hover:bg-emerald-500/15 cursor-pointer" : ""}
                        ${status === "partial" ? "text-amber-400 bg-amber-500/5 hover:bg-amber-500/15 cursor-pointer" : ""}
                        ${isSelected ? "!bg-primary !text-white ring-2 ring-primary/50 shadow-lg shadow-primary/20" : ""}
                        ${isToday && !isSelected ? "ring-1 ring-white/20" : ""}
                      `}
                    >
                      <span className={isSelected ? "font-black" : ""}>
                        {cell.day}
                      </span>
                      {cell.currentMonth &&
                        status !== "past" &&
                        status !== "closed" &&
                        !isSelected && (
                          <span
                            className={`absolute bottom-1 w-1 h-1 rounded-full ${
                              status === "full"
                                ? "bg-red-400"
                                : status === "partial"
                                  ? "bg-amber-400"
                                  : "bg-emerald-400"
                            }`}
                          />
                        )}
                    </button>
                  );
                })}
              </div>

              {/* Legend */}
              <div className="flex flex-wrap gap-5 mt-5 pt-5 border-t border-white/5">
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <span className="w-3 h-3 rounded-full bg-emerald-400" />
                  Disponibil
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <span className="w-3 h-3 rounded-full bg-amber-400" />
                  Parțial ocupat
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <span className="w-3 h-3 rounded-full bg-red-400" />
                  Complet ocupat
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <span className="w-3 h-3 rounded-sm bg-slate-700" />
                  Indisponibil
                </div>
              </div>
            </div>

            {/* ── Step 3: Time slots ── */}
            <div
              className={`bg-white/[0.02] border border-white/10 rounded-2xl p-6 md:p-8 transition-all ${
                !selectedDate ? "opacity-40 pointer-events-none" : ""
              }`}
            >
              <h2 className="text-lg font-bold text-white mb-2 flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-primary text-white text-sm font-black flex items-center justify-center">
                  3
                </span>
                Alege ora
              </h2>
              {selectedDate && (
                <p className="text-sm text-slate-400 mb-6">
                  {new Date(selectedDate).toLocaleDateString("ro-RO", {
                    weekday: "long",
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </p>
              )}
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
                {(selectedDate
                  ? availableSlots
                  : timeSlots.map((t) => ({ time: t, available: true }))
                ).map((slot) => (
                  <button
                    key={slot.time}
                    type="button"
                    disabled={!slot.available}
                    onClick={() => {
                      if (slot.available) setSelectedTime(slot.time);
                    }}
                    className={`
                      py-3 px-2 rounded-xl text-sm font-bold transition-all
                      ${
                        selectedTime === slot.time
                          ? "bg-primary text-white shadow-lg shadow-primary/30"
                          : slot.available
                            ? "bg-white/5 text-slate-200 border border-white/10 hover:border-primary/40 hover:bg-primary/5 cursor-pointer"
                            : "bg-red-500/5 text-red-400/40 border border-red-500/10 cursor-not-allowed line-through"
                      }
                    `}
                  >
                    {slot.time}
                    {!slot.available && (
                      <span className="block text-[10px] font-normal mt-0.5 no-underline">
                        ocupat
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* ── Step 4: Contact info ── */}
            <div
              className={`bg-white/[0.02] border border-white/10 rounded-2xl p-6 md:p-8 transition-all ${
                !selectedTime ? "opacity-40 pointer-events-none" : ""
              }`}
            >
              <h2 className="text-lg font-bold text-white mb-6 flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-primary text-white text-sm font-black flex items-center justify-center">
                  4
                </span>
                Datele tale
              </h2>
              <div className="flex flex-col gap-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="text-sm font-medium text-slate-300 mb-2 block">
                      Nume complet
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      placeholder="Ion Popescu"
                      className="w-full bg-background-dark border border-white/10 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-slate-300 mb-2 block">
                      Telefon
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                      placeholder="+40 7XX XXX XXX"
                      className="w-full bg-background-dark border border-white/10 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-300 mb-2 block">
                    Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="email@exemplu.com"
                    className="w-full bg-background-dark border border-white/10 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-300 mb-2 block">
                    Mesaj (opțional)
                  </label>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={3}
                    placeholder="Detalii suplimentare despre sesiune..."
                    className="w-full bg-background-dark border border-white/10 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors resize-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* ═══ RIGHT: SUMMARY SIDEBAR ═══ */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-white/[0.02] border border-white/10 rounded-2xl p-6 md:p-8">
              <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                <svg
                  className="w-5 h-5 text-primary"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                  />
                </svg>
                Sumar rezervare
              </h3>

              {/* Progress */}
              <div className="flex gap-1 mb-6">
                {[selectedService, selectedDate, selectedTime, name].map(
                  (val, i) => (
                    <div
                      key={i}
                      className={`h-1 flex-1 rounded-full transition-all ${
                        val ? "bg-primary" : "bg-white/10"
                      }`}
                    />
                  )
                )}
              </div>

              <div className="flex flex-col gap-4 mb-6">
                <div className="flex justify-between items-start">
                  <span className="text-sm text-slate-400">Serviciu</span>
                  <span className="text-sm font-medium text-white text-right max-w-[140px]">
                    {selectedServiceData?.title || "—"}
                  </span>
                </div>
                <div className="border-t border-white/5" />
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-400">Data</span>
                  <span className="text-sm font-medium text-white">
                    {selectedDate
                      ? new Date(selectedDate).toLocaleDateString("ro-RO", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })
                      : "—"}
                  </span>
                </div>
                <div className="border-t border-white/5" />
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-400">Ora</span>
                  <span className="text-sm font-medium text-white">
                    {selectedTime || "—"}
                  </span>
                </div>
                <div className="border-t border-white/5" />
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-400">Preț</span>
                  <span className="text-2xl font-black text-primary">
                    {selectedServiceData
                      ? `${selectedServiceData.price} RON`
                      : "—"}
                  </span>
                </div>
                {selectedServiceData && (
                  <span className="text-xs text-slate-500 text-right -mt-2">
                    per {selectedServiceData.unit}
                  </span>
                )}
              </div>

              {selectedServiceData && (
                <div className="mb-6 p-4 rounded-xl bg-primary/5 border border-primary/10">
                  <p className="text-xs font-bold text-primary uppercase tracking-wider mb-2">
                    Include:
                  </p>
                  <ul className="flex flex-col gap-1.5">
                    {selectedServiceData.includes.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-xs text-slate-300"
                      >
                        <svg
                          className="w-3 h-3 text-primary shrink-0"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Error message */}
              {submitError && (
                <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-medium">
                  {submitError}
                </div>
              )}

              {/* Submit button */}
              {session ? (
                <button
                  type="submit"
                  disabled={
                    !selectedService ||
                    !selectedDate ||
                    !selectedTime ||
                    !name ||
                    submitting
                  }
                  className="w-full bg-primary hover:bg-primary/90 disabled:bg-primary/30 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl text-lg transition-all shadow-lg shadow-primary/20 cursor-pointer"
                >
                  {submitting ? "Se trimite..." : "Trimite cererea"}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => signIn("google")}
                  className="w-full bg-white text-gray-800 font-bold py-4 rounded-xl text-lg transition-all hover:shadow-lg cursor-pointer flex items-center justify-center gap-2"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    />
                  </svg>
                  Conectează-te pentru a rezerva
                </button>
              )}

              <p className="text-xs text-slate-500 text-center mt-4">
                Te contactăm în maxim 2 ore pentru confirmare
              </p>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}

export default function RezervarePage() {
  return (
    <main className="flex-1">
      <Suspense
        fallback={
          <div className="min-h-[60vh] flex items-center justify-center">
            <div className="text-slate-400">Se încarcă...</div>
          </div>
        }
      >
        <BookingForm />
      </Suspense>
    </main>
  );
}
