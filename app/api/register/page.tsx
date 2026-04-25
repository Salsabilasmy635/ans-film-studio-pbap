'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function RegisterPage() {
  // 1. Ubah state jadi 'email'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      // 2. Yang dikirim ke backend adalah 'email'
      body: JSON.stringify({ email, password }),
    });

    if (res.ok) {
      alert('Pendaftaran Berhasil! Sekarang silakan login.');
      router.push('/login');
    } else {
      // 3. Ubah pesan errornya
      alert('Gagal daftar, coba email lain.');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '100px', color: 'black' }}>
      <div style={{ background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 0 10px rgba(0,0,0,0.1)' }}>
        <h2 style={{ marginBottom: '20px', textAlign: 'center' }}>Daftar Akun Baru</h2>
        <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '15px', width: '300px' }}>
          
          {/* 4. Ubah type jadi "email", placeholder, dan onChange nya disesuaikan */}
          <input 
            type="email" 
            placeholder="Buat Email" 
            onChange={(e) => setEmail(e.target.value)} 
            required 
            style={{ padding: '10px', borderRadius: '4px', border: '1px solid #ccc' }} 
          />
          
          <input 
            type="password" 
            placeholder="Buat Password" 
            onChange={(e) => setPassword(e.target.value)} 
            required 
            style={{ padding: '10px', borderRadius: '4px', border: '1px solid #ccc' }} 
          />
          <button type="submit" style={{ padding: '10px', backgroundColor: '#0070f3', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Daftar</button>
        </form>
        <p style={{ marginTop: '15px', fontSize: '14px' }}>Sudah punya akun? <a href="/login" style={{ color: 'blue' }}>Login di sini</a></p>
      </div>
    </div>
  );
}