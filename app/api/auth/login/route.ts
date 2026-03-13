import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import pool from '@/lib/db';

export async function POST(request: Request) {
  try {
    const { username, password } = await request.json();

    // 1. Cari user di database
    const [rows]: any = await pool.query('SELECT * FROM users WHERE username = ?', [username]);
    const user = rows[0];

    if (!user) {
      return NextResponse.json({ message: 'Username tidak ditemukan!' }, { status: 401 });
    }

    // 2. Cek apakah password cocok
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return NextResponse.json({ message: 'Password salah!' }, { status: 401 });
    }

    // 3. Buat Token JWT (Kunci rahasia ambil dari .env)
    const token = jwt.sign(
      { id: user.id, username: user.username },
      process.env.JWT_SECRET || 'rahasia',
      { expiresIn: '1h' } // Token hangus dalam 1 jam
    );

    return NextResponse.json({ message: 'Login berhasil!', token }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ message: 'Terjadi kesalahan pada server.' }, { status: 500 });
  }
}