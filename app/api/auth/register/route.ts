import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import pool from '@/lib/db';
import crypto from 'crypto';

export async function POST(request: Request) {
  try {
    // Tangkap ketiga datanya
    const { username, email, password } = await request.json();

    const hashedPassword = await bcrypt.hash(password, 10);
    const newId = crypto.randomUUID();

    // Simpan ke kolom id, username, email, dan password
    const [result] = await pool.query(
      'INSERT INTO users (id, username, email, password) VALUES (?, ?, ?, ?)',
      [newId, username, email, hashedPassword]
    );

    return NextResponse.json({ message: 'User berhasil didaftarkan!' }, { status: 201 });
  } catch (error) {
    console.error("Error saat register:", error); 
    return NextResponse.json({ message: 'Gagal mendaftar, email atau username mungkin sudah terdaftar.' }, { status: 500 });
  }
}