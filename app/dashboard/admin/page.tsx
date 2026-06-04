'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminDashboard() {
  const router = useRouter();
  const [role, setRole] = useState<string | null>(null);
  const [barangForm, setBarangForm] = useState({ nama_barang: '', harga: '', stok: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const savedRole = localStorage.getItem('role');
    const savedToken = localStorage.getItem('token');
    
    // Proteksi halaman jika bukan admin
    if (!savedToken || savedRole !== 'admin') {
      alert('Akses Ditolak! Anda bukan Admin.');
      router.push('/login');
    } else {
      setRole(savedRole);
    }
  }, [router]);

  const handleInsertBarang = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const token = localStorage.getItem('token');

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/admin/insert`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` // MENGIRIM BEARER TOKEN SEPERTI DI POSTMAN
        },
        body: JSON.stringify({
          nama_barang: barangForm.nama_barang,
          harga: Number(barangForm.harga),
          stok: Number(barangForm.stok)
        }),
      });

      const data = await res.json();
      if (res.ok) {
        alert('Barang berhasil ditambahkan (Status 200 OK)!');
        setBarangForm({ nama_barang: '', harga: '', stok: '' });
      } else {
        alert(data.message || 'Gagal menambahkan barang.');
      }
    } catch (err) {
      alert('Terjadi kesalahan jaringan.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    router.push('/login');
  };

  if (!role) return <div className="text-center p-10 text-black">Memeriksa Autentikasi...</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-6 text-black">
      <div className="max-w-4xl mx-auto bg-white p-6 rounded-lg shadow-md border-t-4 border-blue-600">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Dashboard Kelola Toko (Admin) 🛠️</h1>
          <button onClick={handleLogout} className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition">
            Logout
          </button>
        </div>

        {/* Form Tambah Barang */}
        <form onSubmit={handleInsertBarang} className="bg-gray-100 p-6 rounded-lg border">
          <h3 className="text-lg font-semibold mb-4 text-gray-700">Form Insert Barang Baru</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <input
              type="text"
              placeholder="Nama Barang"
              value={barangForm.nama_barang}
              className="p-2 border rounded bg-white text-black"
              onChange={(e) => setBarangForm({...barangForm, nama_barang: e.target.value})}
              required
            />
            <input
              type="number"
              placeholder="Harga (Rp)"
              value={barangForm.harga}
              className="p-2 border rounded bg-white text-black"
              onChange={(e) => setBarangForm({...barangForm, harga: e.target.value})}
              required
            />
            <input
              type="number"
              placeholder="Jumlah Stok"
              value={barangForm.stok}
              className="p-2 border rounded bg-white text-black"
              onChange={(e) => setBarangForm({...barangForm, stok: e.target.value})}
              required
            />
          </div>
          <button 
            type="submit" 
            disabled={loading}
            className="bg-blue-600 text-white px-6 py-2 rounded font-medium hover:bg-blue-700 transition disabled:bg-blue-400"
          >
            {loading ? 'Menyimpan...' : 'Tambah Barang'}
          </button>
        </form>
      </div>
    </div>
  );
}