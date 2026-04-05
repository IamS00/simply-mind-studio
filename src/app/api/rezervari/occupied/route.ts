import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET /api/rezervari/occupied — public endpoint
// Returns occupied slots from confirmed + pending reservations
export async function GET() {
  const reservations = await prisma.reservation.findMany({
    where: {
      status: { in: ["pending", "confirmed"] },
    },
    select: {
      date: true,
      time: true,
    },
  });

  // Group by date
  const occupied: Record<string, string[]> = {};
  for (const r of reservations) {
    if (!occupied[r.date]) occupied[r.date] = [];
    if (!occupied[r.date].includes(r.time)) {
      occupied[r.date].push(r.time);
    }
  }

  return NextResponse.json(occupied);
}
