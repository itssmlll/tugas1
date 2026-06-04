'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function UserDashboard() {
  const router = useRouter();
  const [role, setRole] = useState<string | null>(null);

  useEffect(() => {
    const savedRole = localStorage.getItem('role');
    const savedToken = localStorage.getItem('token');
    
    if (!savedToken || savedRole !== 'user') {
      alert('Silakan login sebagai User terlebih dahulu.');
      router.push('/login');
    } else {
      setRole(savedRole);
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.clear();
    router.push('/login');
  };

  if (!role) return <div className="text-center p-10 text-black">Memeriksa Autentikasi...</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-6 text-black">
      <div className="max-w-4xl mx-auto bg-white p-6 rounded-lg shadow-md border-t-4 border-green-500">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Katalog Belanja Pelanggan (User) 🛒</h1>
          <button onClick={handleLogout} className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition">
            Logout
          </button>
        </div>
        <div className="bg-green-50 p-4 rounded-md border border-green-200">
          <p className="text-green-800">Selamat datang! Sesi belanja Anda telah aktif menggunakan pengamanan token backend yang sah.</p>
        </div>
      </div>
    </div>
  );
}