export interface GlossaryItem {
  term: string;
  category: 'Dasar' | 'Web' | 'Backend' | 'Database' | 'DevOps' | 'Algoritma';
  definition: string;
  example: string;
}

export const GLOSSARY_ITEMS: GlossaryItem[] = [
  {
    term: 'API',
    category: 'Backend',
    definition: 'Antarmuka yang memungkinkan dua aplikasi saling bertukar data secara terstruktur.',
    example: 'Frontend memanggil GET /api/users untuk mengambil daftar pengguna.',
  },
  {
    term: 'Array',
    category: 'Dasar',
    definition: 'Struktur data yang menyimpan banyak nilai berurutan dalam satu variabel menggunakan indeks.',
    example: 'const bahasa = ["Python", "Go", "Rust"];',
  },
  {
    term: 'Async / Await',
    category: 'Web',
    definition: 'Sintaks untuk menulis kode asinkron agar mudah dibaca seperti kode sinkron tanpa callback berlapis.',
    example: 'const data = await fetch("/api").then(r => r.json());',
  },
  {
    term: 'Big-O Notation',
    category: 'Algoritma',
    definition: 'Notasi untuk menggambarkan pertumbuhan waktu atau memori algoritma saat ukuran input membesar.',
    example: 'Binary search berjalan dalam O(log n).',
  },
  {
    term: 'Branch (Git)',
    category: 'DevOps',
    definition: 'Cabang pengembangan terpisah agar fitur baru bisa dikerjakan tanpa merusak branch utama.',
    example: 'git checkout -b fitur/login',
  },
  {
    term: 'CI/CD',
    category: 'DevOps',
    definition: 'Otomatisasi pengujian (Continuous Integration) dan deployment (Continuous Delivery) setiap kali kode di-push.',
    example: 'Pipeline build otomatis berjalan sebelum rilis ke hosting.',
  },
  {
    term: 'Closure',
    category: 'Dasar',
    definition: 'Fungsi yang tetap mengingat akses variabel dari scope luar tempat fungsi tersebut dibuat.',
    example: 'Counter yang menyimpan nilai count privat di dalam fungsi induk.',
  },
  {
    term: 'CORS',
    category: 'Web',
    definition: 'Mekanisme keamanan browser yang mengatur domain mana saja yang boleh memanggil API lintas origin.',
    example: 'Server menambahkan header Access-Control-Allow-Origin.',
  },
  {
    term: 'CRUD',
    category: 'Backend',
    definition: 'Empat operasi dasar pengelolaan data: Create, Read, Update, dan Delete.',
    example: 'Fitur catatan: buat, baca, ubah, dan hapus catatan.',
  },
  {
    term: 'DOM',
    category: 'Web',
    definition: 'Representasi pohon elemen HTML yang dapat dibaca dan diubah menggunakan JavaScript.',
    example: 'document.querySelector("#judul").textContent = "Halo";',
  },
  {
    term: 'Docker Image',
    category: 'DevOps',
    definition: 'Cetakan read-only berisi aplikasi beserta dependensinya untuk dijalankan sebagai container.',
    example: 'docker build -t app-ku:1.0 .',
  },
  {
    term: 'Endpoint',
    category: 'Backend',
    definition: 'Alamat path spesifik pada server API yang melayani operasi tertentu.',
    example: 'POST /api/login untuk autentikasi pengguna.',
  },
  {
    term: 'Foreign Key',
    category: 'Database',
    definition: 'Kolom pada tabel yang merujuk ke Primary Key di tabel lain untuk membentuk relasi data.',
    example: 'Kolom user_id di tabel orders merujuk ke users.id.',
  },
  {
    term: 'Hoisting',
    category: 'Web',
    definition: 'Perilaku JavaScript yang mengangkat deklarasi fungsi/var ke bagian atas scope sebelum dieksekusi.',
    example: 'Pemanggilan function declaration sebelum baris definisinya.',
  },
  {
    term: 'HTTP Status Code',
    category: 'Backend',
    definition: 'Kode angka 3 digit dari server yang menandakan hasil permintaan HTTP.',
    example: '200 OK, 401 Unauthorized, 404 Not Found, 500 Server Error.',
  },
  {
    term: 'Index (Database)',
    category: 'Database',
    definition: 'Struktur pencarian tambahan di tabel database agar query SELECT jauh lebih cepat.',
    example: 'CREATE INDEX idx_email ON users(email);',
  },
  {
    term: 'JOIN (SQL)',
    category: 'Database',
    definition: 'Operasi menggabungkan baris dari dua atau lebih tabel berdasarkan kolom relasi.',
    example: 'SELECT * FROM orders INNER JOIN users ON orders.user_id = users.id;',
  },
  {
    term: 'JSON',
    category: 'Dasar',
    definition: 'Format pertukaran data ringan berbasis teks berbentuk pasangan key-value.',
    example: '{ "nama": "Raka", "level": 3 }',
  },
  {
    term: 'JWT',
    category: 'Backend',
    definition: 'Token terenkripsi ringan untuk membuktikan identitas pengguna setelah login.',
    example: 'Header Authorization: Bearer <token>',
  },
  {
    term: 'Middleware',
    category: 'Backend',
    definition: 'Fungsi perantara yang berjalan sebelum request mencapai handler utama (misal cek login atau logging).',
    example: 'Middleware auth menolak akses jika token kosong.',
  },
  {
    term: 'ORM',
    category: 'Database',
    definition: 'Alat yang memetakan tabel database ke objek dalam kode agar query lebih aman dan ringkas.',
    example: 'Prisma di TypeScript atau Eloquent di Laravel.',
  },
  {
    term: 'Primary Key',
    category: 'Database',
    definition: 'Pengenal unik untuk setiap baris dalam tabel database (tidak boleh kosong atau kembar).',
    example: 'Kolom id UUID atau BIGINT auto-increment.',
  },
  {
    term: 'Promise',
    category: 'Web',
    definition: 'Objek JavaScript yang mewakili hasil operasi asinkron di masa depan (pending, fulfilled, rejected).',
    example: 'fetch("/api").then(res => res.json()).catch(err => console.error(err));',
  },
  {
    term: 'Recursion',
    category: 'Algoritma',
    definition: 'Teknik fungsi yang memanggil dirinya sendiri hingga mencapai kondisi berhenti (base case).',
    example: 'Menghitung faktorial n * factorial(n - 1).',
  },
  {
    term: 'RegEx',
    category: 'Dasar',
    definition: 'Pola karakter khusus untuk mencari, memvalidasi, atau mengganti teks secara fleksibel.',
    example: '/^\\d{4}-\\d{2}-\\d{2}$/ untuk format tanggal.',
  },
  {
    term: 'Responsive Design',
    category: 'Web',
    definition: 'Pendekatan layout agar tampilan website rapi di layar HP, tablet, maupun desktop.',
    example: 'Media query atau utilitas grid-cols-1 md:grid-cols-3 di Tailwind.',
  },
  {
    term: 'REST',
    category: 'Backend',
    definition: 'Gaya arsitektur API berbasis HTTP yang menggunakan method standar (GET, POST, PUT, DELETE).',
    example: 'DELETE /api/posts/42 menghapus postingan dengan ID 42.',
  },
  {
    term: 'RLS (Row Level Security)',
    category: 'Database',
    definition: 'Aturan akses PostgreSQL di tingkat baris agar pengguna hanya bisa membaca atau mengubah datanya sendiri.',
    example: 'using (auth.uid() = user_id)',
  },
  {
    term: 'Semantic HTML',
    category: 'Web',
    definition: 'Penggunaan tag HTML yang menjelaskan makna konten untuk aksesibilitas dan SEO.',
    example: 'Memakai <header>, <nav>, <main>, <article>, dan <footer>.',
  },
  {
    term: 'Stack vs Queue',
    category: 'Algoritma',
    definition: 'Stack memakai prinsip LIFO (terakhir masuk, pertama keluar), sedangkan Queue memakai FIFO (pertama masuk, pertama keluar).',
    example: 'Undo editor teks memakai Stack; antrean cetak memakai Queue.',
  },
  {
    term: 'State',
    category: 'Web',
    definition: 'Data dinamis yang disimpan komponen UI dan memicu tampilan diperbarui saat nilainya berubah.',
    example: 'const [count, setCount] = useState(0);',
  },
  {
    term: 'XSS',
    category: 'Web',
    definition: 'Celah keamanan saat skrip berbahaya disisipkan ke halaman web lewat input pengguna yang tidak disaring.',
    example: 'Hindari innerHTML untuk teks dari user; gunakan textContent.',
  },
];
