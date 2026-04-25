import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import pool from '@/lib/db';

export async function POST(request: Request) {
  try {
    // Tangkap email dan password untuk login
    const { email, password } = await request.json();

    const [rows]: any = await pool.query('SELECT * FROM users WHERE email = ?', [email]);

    if (rows.length === 0) {
      return NextResponse.json({ message: 'Email tidak ditemukan' }, { status: 401 });
    }

    const user = rows[0];

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return NextResponse.json({ message: 'Password salah' }, { status: 401 });
    }

    // Sisipkan username ke dalam Token JWT
    const token = jwt.sign(
      { id: user.id, email: user.email, username: user.username },
      'rahasia_token_kamu_123', 
      { expiresIn: '1h' }
    );

    return NextResponse.json({
      message: 'Login Berhasil!',
      token,
      // Kirim balik username-nya biar bisa ditampilin di atas aplikasi
      user: { id: user.id, email: user.email, username: user.username }
    });

  } catch (error) {
    console.error("Login Error:", error);
    return NextResponse.json({ message: 'Terjadi kesalahan pada server' }, { status: 500 });
  }
}