'use client';

import { useRouter } from 'next/navigation';

export default function LandingPage() {
  const router = useRouter();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-gray-50 to-gray-200 p-4 text-black">
      <div className="w-full max-w-md text-center bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
        {/* Ikon Selamat Datang */}
        <div className="text-6xl mb-4">🏪</div>
        
        <h1 className="text-3xl font-extrabold text-gray-800 mb-2">
          Selamat Datang
        </h1>
        <p className="text-gray-500 mb-8 font-medium">
          Aplikasi Toko Online - Tugas 1 SMK Telkom Malang
        </p>

        <div className="flex flex-col gap-4">
          {/* Tombol Menuju Halaman Login */}
          <button
            onClick={() => router.push('/login')}
            className="w-full bg-green-600 text-white p-3 rounded-xl font-semibold text-lg hover:bg-green-700 hover:shadow-lg transition-all duration-200 transform hover:-translate-y-0.5"
          >
            Masuk ke Akun (Login)
          </button>

          {/* Tombol Menuju Halaman Register */}
          <button
            onClick={() => router.push('/register')}
            className="w-full bg-white text-blue-600 border-2 border-blue-600 p-3 rounded-xl font-semibold text-lg hover:bg-blue-50 hover:shadow-md transition-all duration-200 transform hover:-translate-y-0.5"
          >
            Belum Punya Akun? Daftar
          </button>
        </div>

        {/* Footer info kecil */}
        <div className="mt-8 pt-4 border-t border-gray-100 text-xs text-gray-400">
          Created for Semester 2 - Pemrograman Web
        </div>
      </div>
    </div>
  );
}