import { NextResponse } from "next/server";

// Data dummy buat formalitas API
let films = [
  { id: 1, title: "Inception", genre: "Sci-Fi", rating: 8.8 },
];

export async function GET() {
  return NextResponse.json(films);
}

export async function POST(request: Request) {
  const body = await request.json();
  const newFilm = { id: Date.now(), ...body };
  films.push(newFilm);
  return NextResponse.json({ message: "Film Created", data: newFilm }, { status: 201 });
}