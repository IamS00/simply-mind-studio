export interface Service {
  id: string;
  title: string;
  shortDesc: string;
  description: string;
  price: number;
  unit: string;
  includes: string[];
  popular?: boolean;
}

export const services: Service[] = [
  {
    id: "inregistrare-audio",
    title: "Înregistrare Audio",
    shortDesc: "Vocale și instrumentale în studio profesional",
    description:
      "Studio complet izolat fonic cu microfoane premium, monitoare de referință și preamp-uri de top. Inginer de sunet dedicat pentru fiecare sesiune.",
    price: 120,
    unit: "oră",
    includes: [
      "Microfon condenser profesional",
      "Monitorizare în timp real",
      "Asistență inginer de sunet",
      "Fișiere WAV necompresate",
    ],
  },
  {
    id: "productie-muzicala",
    title: "Producție Muzicală",
    shortDesc: "Beaturi custom și aranjamente originale",
    description:
      "Producție muzicală completă de la zero. Creăm instrumentale unice adaptate stilului tău artistic, de la trap și hip-hop la pop și R&B.",
    price: 350,
    unit: "piesă",
    includes: [
      "Compoziție originală",
      "Aranjament complet",
      "2 revizii incluse",
      "Stems separate livrate",
    ],
  },
  {
    id: "mixaj",
    title: "Mixaj Profesional",
    shortDesc: "Mixaj detaliat pentru sunet de release",
    description:
      "Mixaj profesional complet: echilibrare, EQ, compresie, efecte spațiale. Transformăm înregistrarea ta într-un sunet curat, puternic și gata de lansare.",
    price: 250,
    unit: "piesă",
    includes: [
      "Mixaj complet multipistă",
      "EQ & compresie profesională",
      "Efecte spațiale (reverb, delay)",
      "3 revizii incluse",
    ],
  },
  {
    id: "master",
    title: "Masterizare",
    shortDesc: "Polish final pentru streaming și distribuție",
    description:
      "Masterizare profesională optimizată pentru Spotify, Apple Music, YouTube. Loudness conform standardelor industriei.",
    price: 150,
    unit: "piesă",
    includes: [
      "Optimizare loudness (LUFS)",
      "Format pentru toate platformele",
      "Master WAV + MP3",
      "2 revizii incluse",
    ],
  },
  {
    id: "podcast",
    title: "Podcast & Voiceover",
    shortDesc: "Setup multi-microfon pentru podcast și voice",
    description:
      "Configurație dedicată pentru podcast cu până la 4 microfoane simultane, înregistrare separată pe canale și editare de bază inclusă.",
    price: 80,
    unit: "oră",
    includes: [
      "Setup multi-microfon (până la 4)",
      "Înregistrare canale separate",
      "Editare de bază inclusă",
      "Export format podcast",
    ],
  },
  {
    id: "filmare",
    title: "Filmare Studio",
    shortDesc: "Video profesional cu lumini și fundal",
    description:
      "Studio de filmare echipat complet: cameră 4K, iluminare LED, fundaluri diverse și green screen. Ideal pentru videoclipuri, YouTube sau reclame.",
    price: 200,
    unit: "oră",
    includes: [
      "Cameră profesională 4K",
      "Iluminare LED profesională",
      "Green screen disponibil",
      "Fișiere RAW incluse",
    ],
  },
  {
    id: "pachet-complet",
    title: "Pachet Complet Artist",
    shortDesc: "Înregistrare + Mixaj + Master — economie 20%",
    description:
      "Pachetul ideal pentru artiști: 2 ore de înregistrare studio, mixaj profesional complet și masterizare finală. Totul la preț redus.",
    price: 600,
    unit: "pachet",
    includes: [
      "2 ore înregistrare studio",
      "Mixaj profesional complet",
      "Masterizare finală",
      "Economie de ~20%",
    ],
    popular: true,
  },
];

export const timeSlots = [
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
];

// Mock occupied slots — in production this would come from API/database
// Format: "YYYY-MM-DD": ["HH:MM", "HH:MM", ...]
export function getOccupiedSlots(): Record<string, string[]> {
  const today = new Date();
  const occupied: Record<string, string[]> = {};

  // Generate some realistic mock data for current and next month
  for (let monthOffset = 0; monthOffset <= 1; monthOffset++) {
    const year = today.getFullYear();
    const month = today.getMonth() + monthOffset;
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      const dayOfWeek = date.getDay();

      // Skip Sundays — studio closed
      if (dayOfWeek === 0) continue;

      const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

      // Skip past dates
      if (date < new Date(today.getFullYear(), today.getMonth(), today.getDate())) continue;

      // Seed pseudo-random based on date for consistent mock data
      const seed = day * 13 + month * 7 + year;

      // ~20% chance fully booked
      if (seed % 5 === 0) {
        occupied[dateStr] = [...timeSlots];
      }
      // ~30% chance partially booked (2-4 slots)
      else if (seed % 3 === 0) {
        const numSlots = 2 + (seed % 3);
        const bookedSlots: string[] = [];
        for (let i = 0; i < numSlots && i < timeSlots.length; i++) {
          const slotIndex = (seed + i * 3) % timeSlots.length;
          if (!bookedSlots.includes(timeSlots[slotIndex])) {
            bookedSlots.push(timeSlots[slotIndex]);
          }
        }
        occupied[dateStr] = bookedSlots;
      }
      // Saturday: partial (4 slots total, some booked)
      else if (dayOfWeek === 6 && seed % 2 === 0) {
        occupied[dateStr] = ["09:00", "10:00", "11:00"];
      }
    }
  }

  return occupied;
}

export const SATURDAY_SLOTS = ["09:00", "10:00", "11:00", "12:00", "13:00"];
