'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        // MENYIMPAN TOKEN & ROLE KE LOCALSTORAGE (Ini Kuncinya!)
        localStorage.setItem('token', data.token || data.accessToken); 
        localStorage.setItem('role', data.role); // Pastikan API mengembalikan property role (misal: 'admin' atau 'user')

        // Routing Berdasarkan Role
        if (data.role === 'admin') {
          router.push('/admin');
        } else {
          router.push('/user');
        }
      } else {
        setError(data.message || 'Email atau password salah.');
      }
    } catch (err) {
      setError('Terjadi kesalahan jaringan.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 p-4">
      <form onSubmit={handleLogin} className="w-full max-w-md bg-white p-8 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Login Toko Online</h2>
        
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded mb-4 text-sm">
            {error}
          </div>
        )}

        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2">Email</label>
          <input
            type="email"
            placeholder="nama@example.com"
            className="w-full p-2.5 border rounded-md text-black focus:outline-none focus:ring-2 focus:ring-green-500"
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
          />
        </div>

        <div className="mb-6">
          <label className="block text-gray-700 text-sm font-bold mb-2">Password</label>
          <input
            type="password"
            placeholder="••••••••"
            className="w-full p-2.5 border rounded-md text-black focus:outline-none focus:ring-2 focus:ring-green-500"
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            required
          />
        </div>

        <button 
          type="submit" 
          disabled={loading}
          className="w-full bg-green-600 text-white p-2.5 rounded-md font-semibold hover:bg-green-700 transition disabled:bg-green-400"
        >
          {loading ? 'Memvalidasi...' : 'Masuk'}
        </button>

        <p className="text-center text-sm text-gray-600 mt-4">
          Belum punya akun? <span className="text-green-600 cursor-pointer hover:underline" onClick={() => router.push('/register')}>Daftar baru</span>
        </p>
      </form>
    </div>
  );
}