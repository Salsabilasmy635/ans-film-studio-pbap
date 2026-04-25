import { NextResponse } from "next/server";
import { films } from "@/lib/filmsData";

export async function GET() {
  return NextResponse.json(films);
}

export async function POST(request: Request) {
  const body = await request.json();
  const newFilm = { id: Date.now(), ...body };
  films.push(newFilm);
  return NextResponse.json({ message: "Film Created", data: newFilm }, { status: 201 });
}