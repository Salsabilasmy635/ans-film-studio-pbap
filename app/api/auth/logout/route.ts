import { NextResponse } from 'next/server';

export async function POST() {
  // Hanya mengirimkan pesan sukses, nanti di frontend token akan dihapus dari localStorage/Cookies
  return NextResponse.json({ message: 'Logout berhasil! Silakan hapus token di sisi client.' }, { status: 200 });
}