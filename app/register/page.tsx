'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function RegisterPage() {
  const [username, setUsername] = useState(''); // Tambah state username
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      // Kirim 3 data sekaligus ke backend
      body: JSON.stringify({ username, email, password }),
    });

    if (res.ok) {
      alert('Pendaftaran Berhasil! Sekarang silakan login.');
      router.push('/login');
    } else {
      alert('Gagal daftar, email atau username mungkin sudah dipakai.');
    }
  };

  return (
    <div style={{
      display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh',
      backgroundImage: 'url("https://images.unsplash.com/photo-1519608487953-e999c86e7455?q=80&w=1920&auto=format&fit=crop")',
      backgroundSize: 'cover', backgroundPosition: 'center', fontFamily: 'sans-serif'
    }}>
      <div style={{
        background: 'rgba(255, 255, 255, 0.1)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)',
        padding: '40px', borderRadius: '20px', border: '1px solid rgba(255, 255, 255, 0.3)',
        boxShadow: '0 4px 30px rgba(0, 0, 0, 0.1)', width: '350px', color: 'white', textAlign: 'center'
      }}>
        <h2 style={{ marginBottom: '30px', fontSize: '28px', fontWeight: 'bold' }}>Register</h2>
        <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* Kotak Username */}
          <input type="text" placeholder="Create Username" onChange={(e) => setUsername(e.target.value)} required
            style={{
              padding: '12px 15px', borderRadius: '8px', border: 'none', outline: 'none',
              background: 'rgba(255, 255, 255, 0.2)', color: 'white', fontSize: '16px'
            }} 
          />

          {/* Kotak Email */}
          <input type="email" placeholder="Create Email" onChange={(e) => setEmail(e.target.value)} required
            style={{
              padding: '12px 15px', borderRadius: '8px', border: 'none', outline: 'none',
              background: 'rgba(255, 255, 255, 0.2)', color: 'white', fontSize: '16px'
            }} 
          />
          
          {/* Kotak Password */}
          <input type="password" placeholder="Create Password" onChange={(e) => setPassword(e.target.value)} required
            style={{
              padding: '12px 15px', borderRadius: '8px', border: 'none', outline: 'none',
              background: 'rgba(255, 255, 255, 0.2)', color: 'white', fontSize: '16px'
            }} 
          />
          
          <button type="submit" 
            style={{
              padding: '12px', backgroundColor: 'rgba(255, 255, 255, 0.9)', color: '#333',
              border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '16px', marginTop: '10px'
            }}>
            Sign Up
          </button>
        </form>
        <p style={{ marginTop: '25px', fontSize: '14px' }}>
          Already have an account? <a href="/login" style={{ color: '#a8d5ff', textDecoration: 'none', fontWeight: 'bold' }}>Login</a>
        </p>
      </div>
    </div>
  );
}