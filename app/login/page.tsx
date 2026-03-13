'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });
    
    const data = await res.json();
    if (res.ok) {
      localStorage.setItem('token', data.token);
      alert('Login Berhasil! Selamat Datang.');
      router.push('/');
    } else {
      alert(data.message || 'Login Gagal!');
    }
  };

  return (
    <div style={{
      display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh',
      // Ganti URL di bawah ini dengan link gambar atau lokasi gambar di folder public kamu nanti
      backgroundImage: 'url("https://images.unsplash.com/photo-1519608487953-e999c86e7455?q=80&w=1920&auto=format&fit=crop")',
      backgroundSize: 'cover', backgroundPosition: 'center', fontFamily: 'sans-serif'
    }}>
      {/* Ini efek Kotak Kacanya (Glassmorphism) */}
      <div style={{
        background: 'rgba(255, 255, 255, 0.1)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)',
        padding: '40px', borderRadius: '20px', border: '1px solid rgba(255, 255, 255, 0.3)',
        boxShadow: '0 4px 30px rgba(0, 0, 0, 0.1)', width: '350px', color: 'white', textAlign: 'center'
      }}>
        <h2 style={{ marginBottom: '30px', fontSize: '28px', fontWeight: 'bold' }}>Login</h2>
        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <input type="text" placeholder="Username" onChange={(e) => setUsername(e.target.value)} required
            style={{
              padding: '12px 15px', borderRadius: '8px', border: 'none', outline: 'none',
              background: 'rgba(255, 255, 255, 0.2)', color: 'white', fontSize: '16px'
            }} 
          />
          <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} required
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
            Login
          </button>
        </form>
        <p style={{ marginTop: '25px', fontSize: '14px' }}>
          Don't have an account? <a href="/register" style={{ color: '#a8d5ff', textDecoration: 'none', fontWeight: 'bold' }}>Register</a>
        </p>
      </div>
    </div>
  );
}