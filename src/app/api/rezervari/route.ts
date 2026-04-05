import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

// GET /api/rezervari — get reservations
// User: gets own reservations
// Admin: gets all reservations (optional ?all=true)
export async function GET(req: NextRequest) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Neautorizat" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const all = searchParams.get("all");

  if (all === "true" && session.user.role === "admin") {
    const reservations = await prisma.reservation.findMany({
      orderBy: { createdAt: "desc" },
      include: { user: { select: { name: true, email: true, image: true } } },
    });
    return NextResponse.json(reservations);
  }

  const reservations = await prisma.reservation.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(reservations);
}

// POST /api/rezervari — create reservation
export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Neautorizat" }, { status: 401 });
  }

  const body = await req.json();
  const { service, date, time, name, phone, email, message } = body;

  if (!service || !date || !time || !name || !phone || !email) {
    return NextResponse.json(
      { error: "Toate câmpurile obligatorii trebuie completate" },
      { status: 400 }
    );
  }

  // Check if slot is already taken (pending or confirmed)
  const existing = await prisma.reservation.findFirst({
    where: {
      date,
      time,
      status: { in: ["pending", "confirmed"] },
    },
  });
  if (existing) {
    return NextResponse.json(
      { error: "Acest slot este deja rezervat. Te rugăm alege altă dată sau oră." },
      { status: 409 }
    );
  }

  let userId = session.user.id;
  if (session.user.role === "admin" && body.forUserId) {
    userId = body.forUserId;
  }

  const reservation = await prisma.reservation.create({
    data: {
      userId,
      service,
      date,
      time,
      name,
      phone,
      email,
      message: message || null,
      status: session.user.role === "admin" ? "confirmed" : "pending",
    },
  });

  return NextResponse.json(reservation, { status: 201 });
}
