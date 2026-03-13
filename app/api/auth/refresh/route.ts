import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';

export async function POST(request: Request) {
  try {
    // Ambil token lama dari request body
    const { token } = await request.json();

    if (!token) return NextResponse.json({ message: 'Token tidak ada!' }, { status: 401 });

    // Verifikasi token (meskipun mungkin sudah mau expired)
    const decoded: any = jwt.verify(token, process.env.JWT_SECRET || 'rahasia', { ignoreExpiration: true });

    // Buat token baru
    const newToken = jwt.sign(
      { id: decoded.id, username: decoded.username },
      process.env.JWT_SECRET || 'rahasia',
      { expiresIn: '1h' }
    );

    return NextResponse.json({ token: newToken }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ message: 'Token tidak valid' }, { status: 403 });
  }
}