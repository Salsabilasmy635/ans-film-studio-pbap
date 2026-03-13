import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import pool from '@/lib/db';

export async function POST(request: Request) {
  try {
    const { username, password } = await request.json();

    // 1. Enkripsi password biar aman (Best Practice!)
    const hashedPassword = await bcrypt.hash(password, 10);

    // 2. Simpan ke database MySQL
    const [result] = await pool.query(
      'INSERT INTO users (username, password) VALUES (?, ?)',
      [username, hashedPassword]
    );

    return NextResponse.json({ message: 'User berhasil didaftarkan!' }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ message: 'Gagal mendaftar, username mungkin sudah ada.' }, { status: 500 });
  }
}