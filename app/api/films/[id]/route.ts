import { NextResponse } from "next/server";
import { films } from "@/lib/filmsData";

export async function GET(_: Request, context: any) {
  const { id } = await context.params;
  const film = films.find(f => f.id === Number(id));
  if (!film) return NextResponse.json({ message: "Film tidak ditemukan" }, { status: 404 });
  return NextResponse.json(film);
}

export async function PUT(request: Request, context: any) {
  const { id } = await context.params;
  const idx = films.findIndex(f => f.id === Number(id));
  if (idx === -1) return NextResponse.json({ message: "Film tidak ditemukan" }, { status: 404 });
  const body = await request.json();
  films[idx] = { ...films[idx], ...body };
  return NextResponse.json({ message: "Film diupdate", data: films[idx] });
}

export async function DELETE(_: Request, context: any) {
  const { id } = await context.params;
  const idx = films.findIndex(f => f.id === Number(id));
  if (idx === -1) return NextResponse.json({ message: "Film tidak ditemukan" }, { status: 404 });
  films.splice(idx, 1);
  return NextResponse.json({ message: "Film berhasil dihapus" });
}