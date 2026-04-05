import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

// PATCH /api/rezervari/[id] — update reservation status
export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Neautorizat" }, { status: 401 });
  }

  const { id } = await params;
  const body = await req.json();
  const { status } = body;

  const reservation = await prisma.reservation.findUnique({ where: { id } });
  if (!reservation) {
    return NextResponse.json(
      { error: "Rezervarea nu a fost găsită" },
      { status: 404 }
    );
  }

  // Admin can change any status
  if (session.user.role === "admin") {
    if (!["pending", "confirmed", "rejected", "cancelled"].includes(status)) {
      return NextResponse.json({ error: "Status invalid" }, { status: 400 });
    }
    const updated = await prisma.reservation.update({
      where: { id },
      data: { status },
    });
    return NextResponse.json(updated);
  }

  // Regular user can only cancel their own
  if (reservation.userId !== session.user.id) {
    return NextResponse.json({ error: "Neautorizat" }, { status: 403 });
  }
  if (status !== "cancelled") {
    return NextResponse.json(
      { error: "Poți doar anula rezervarea" },
      { status: 400 }
    );
  }

  const updated = await prisma.reservation.update({
    where: { id },
    data: { status: "cancelled" },
  });
  return NextResponse.json(updated);
}

// DELETE /api/rezervari/[id] — admin only
export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  if (!session?.user || session.user.role !== "admin") {
    return NextResponse.json({ error: "Neautorizat" }, { status: 403 });
  }

  const { id } = await params;

  await prisma.reservation.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
