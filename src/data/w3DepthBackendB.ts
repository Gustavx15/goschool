import type { LessonCard } from './types';

/**
 * Gelombang Konten B — Pendalaman materi ala W3Schools untuk Python, SQL, dan PHP.
 * Setiap lesson mendapat kartu tambahan berisi anatomi sintaks, referensi fungsi/klausa,
 * contoh kode utuh + output yang diharapkan, serta kesalahan umum pemula.
 */
export const W3_DEPTH_BACKEND_B: Record<string, LessonCard[]> = {
  // =========================================================================
  // Python (py-1 .. py-8)
  // =========================================================================
  'py-1': [
    {
      title: 'Tipe Data Dasar, Casting & Konvensi Penamaan',
      body: 'Python menggunakan dynamic typing: tipe data ditentukan saat nilai diisi. Tipe primitif utamanya adalah int (bilangan bulat tanpa batas ukuran), float (desimal), str (teks Unicode), bool (True/False), dan NoneType (None). Gunakan snake_case untuk variabel dan fungsi, serta HURUF_BESAR untuk konstanta. Ingat bahwa input() selalu mengembalikan str, sehingga wajib dikonversi (int(), float()) sebelum dihitung.',
      codeLabel: 'Python · Input, Casting & f-String',
      code: `nama = "Raka"
harga_satuan = int("25000")   # casting dari str ke int
jumlah = 3
total = harga_satuan * jumlah

print(type(total))            # Output: <class 'int'>
print(f"{nama} membayar Rp{total:,.0f}")
# Output: Raka membayar Rp75,000`,
      tip: 'Kesalahan umum: menjumlahkan hasil input() langsung (misal "2" + "3") menghasilkan "23" (gabung teks), bukan 5. Selalu bungkus dengan int() atau float().',
    },
    {
      title: 'Aturan Truthy/Falsy & Operator Perbandingan',
      body: 'Dalam kondisi if, nilai berikut dianggap False (falsy): None, False, 0, 0.0, "", [], {}, set(), dan range(0). Nilai lain dianggap True (truthy). Bedakan == (membandingkan isi nilai) dengan is (membandingkan identitas objek di memori). Gunakan is None dan is not None saat mengecek nilai kosong.',
      codeLabel: 'Python · Operator & Pengecekan Aman',
      code: `nilai = 85
lulus = 75 <= nilai <= 100  # chained comparison khas Python
print(lulus)                # Output: True

catatan = None
if catatan is None:
    print("Belum ada catatan.")
# Output: Belum ada catatan.`,
      tip: 'Gunakan pembagian // untuk hasil bulat (7 // 2 == 3), % untuk sisa bagi (7 % 2 == 1), dan ** untuk pangkat (2 ** 3 == 8).',
    },
  ],
  'py-2': [
    {
      title: 'Referensi Method List & Dict yang Paling Sering Dipakai',
      body: 'List bersifat terurut dan mutable (bisa diubah): append(x) menambah di akhir, extend(iter) menggabung banyak item, pop() mengambil item terakhir, insert(i, x) menyisipkan, dan remove(x) menghapus nilai pertama yang cocok. Dictionary (dict) menyimpan pasangan key-value: selalu gunakan d.get("kunci", default) agar tidak memicu KeyError bila kunci belum ada, dan d.items() untuk mengiterasi key sekaligus value.',
      codeLabel: 'Python · Operasi List & Dict Aman',
      code: `skor = {"Raka": 88, "Dina": 94}
skor["Sari"] = 90
print(skor.get("Budi", 0))  # Output: 0 (aman tanpa KeyError)

for nama, nilai in skor.items():
    print(f"{nama}: {nilai}")

angka = [30, 10, 20]
print(sorted(angka))        # Output: [10, 20, 30] (list asli tetap)
print(angka[-1], angka[:2]) # Output: 20 [30, 10]`,
      tip: 'Perbedaan penting: angka.sort() mengubah list asli dan mengembalikan None, sedangkan sorted(angka) mengembalikan list baru yang sudah terurut.',
    },
    {
      title: 'List, Dict & Set Comprehension',
      body: 'Comprehension meringkas pola for-loop + append/if menjadi satu baris ekspresif dan biasanya sedikit lebih cepat. Bentuk dasarnya [ekspresi for item in iterable if kondisi] untuk list, {k: v for ...} untuk dict, dan {ekspresi for ...} untuk set unik.',
      codeLabel: 'Python · Comprehension Lengkap',
      code: `nilai = [55, 80, 92, 68, 75, 80]

lulus = [n for n in nilai if n >= 75]
unik_kuadrat = {n for n in lulus}
label = {n: ("A" if n >= 90 else "B") for n in unik_kuadrat}

print(lulus)        # Output: [80, 92, 75, 80]
print(label)        # Output: {80: 'B', 75: 'B', 92: 'A'}`,
      tip: 'Jangan memaksakan comprehension lebih dari 2 loop bersarang. Jika mulai sulit dibaca dalam 3 detik, kembalikan ke loop for biasa.',
    },
  ],
  'py-3': [
    {
      title: 'Anatomi Decorator & Generator (yield)',
      body: 'Decorator adalah fungsi yang membungkus fungsi lain untuk menambah perilaku (logging, autentikasi, ukur durasi) tanpa mengubah isi fungsi aslinya. Selalu pakai @functools.wraps(fn) agar nama dan docstring fungsi asli tidak hilang. Sementara itu, Generator memakai kata kunci yield untuk menghasilkan nilai satu per satu secara hemat memori (lazy evaluation).',
      codeLabel: 'Python · Decorator Timer & Generator',
      code: `from functools import wraps

def log_panggilan(fn):
    @wraps(fn)
    def wrapper(*args, **kwargs):
        print(f"Memanggil {fn.__name__}...")
        return fn(*args, **kwargs)
    return wrapper

@log_panggilan
def deret_genap(batas):
    for i in range(0, batas + 1, 2):
        yield i

print(list(deret_genap(6)))
# Output: Memanggil deret_genap...
# Output: [0, 2, 4, 6]`,
      tip: 'Generator sangat efektif untuk membaca file log jutaan baris karena hanya menyimpan satu baris di RAM pada satu waktu.',
    },
    {
      title: 'Async/Await dengan asyncio.gather()',
      body: 'Pemrograman asinkron di Python cocok untuk tugas I/O-bound (request HTTP, query database) agar program tidak diam menunggu satu operasi selesai. Gunakan async def untuk coroutine, await untuk menunggu hasil, dan asyncio.gather() untuk menjalankan banyak coroutine sekaligus secara konkuren.',
      codeLabel: 'Python · Tugas Paralel dengan asyncio',
      code: `import asyncio

async def ambil_data(nama, jeda):
    await asyncio.sleep(jeda)
    return f"Data {nama} siap"

async def main():
    hasil = await asyncio.gather(
        ambil_data("profil", 0.2),
        ambil_data("nilai", 0.2),
    )
    print(hasil)

asyncio.run(main())
# Output: ['Data profil siap', 'Data nilai siap']`,
      tip: 'Untuk komputasi CPU berat (pengolahan gambar, training model), asyncio tidak mempercepat eksekusi—gunakan multiprocessing atau pustaka C/Rust seperti NumPy.',
    },
  ],
  'py-4': [
    {
      title: 'Pola Loop Pythonic: enumerate(), zip() & range()',
      body: 'Hindari pola manual for i in range(len(items)). Gunakan enumerate(items, start=1) untuk mengambil indeks sekaligus nilai, dan zip(list_a, list_b) untuk memproses dua daftar secara berpasangan. Fungsi range(start, stop, step) bersifat half-open: nilai stop tidak ikut disertakan.',
      codeLabel: 'Python · enumerate & zip',
      code: `nama_list = ["Dina", "Raka", "Sari"]
skor_list = [92, 85, 89]

for no, (nama, skor) in enumerate(zip(nama_list, skor_list), start=1):
    status = "Lulus" if skor >= 80 else "Ulang"
    print(f"{no}. {nama} -> {skor} ({status})")
# Output:
# 1. Dina -> 92 (Lulus)
# 2. Raka -> 85 (Lulus)
# 3. Sari -> 89 (Lulus)`,
      tip: 'Jika panjang dua list berbeda, zip() berhenti pada list terpendek secara diam-diam. Gunakan zip(a, b, strict=True) di Python 3.10+ untuk mendeteksi ketidaksesuaian panjang.',
    },
    {
      title: 'Fungsi Modular: *args, **kwargs & Jebakan Default Mutable',
      body: 'Parameter *args mengumpulkan argumen posisi tambahan menjadi tuple, sedangkan **kwargs mengumpulkan argumen bernama menjadi dict. Salah satu bug paling terkenal di Python adalah menjadikan list/dict kosong sebagai nilai default parameter (def tambah(x, data=[])) karena objek default itu dipakai ulang di setiap panggilan fungsi!',
      codeLabel: 'Python · Default Parameter yang Aman',
      code: `def tambah_item(item, daftar=None):
    if daftar is None:
        daftar = []
    daftar.append(item)
    return daftar

print(tambah_item("buku"))   # Output: ['buku']
print(tambah_item("pena"))   # Output: ['pena'] (tidak tercampur!)

def rata_rata(*angka):
    return sum(angka) / len(angka) if angka else 0

print(rata_rata(80, 90, 100))  # Output: 90.0`,
      tip: 'Selalu gunakan None sebagai default untuk parameter mutable (list, dict, set), lalu buat objek baru di dalam tubuh fungsi.',
    },
  ],
  'py-5': [
    {
      title: 'OOP Python: __init__, __repr__ & Inheritance',
      body: 'Di Python, self adalah referensi ke instance objek saat ini. Gunakan __init__ untuk menginisialisasi atribut dan __repr__ agar hasil print objek jelas saat debugging. Class turunan dapat mewarisi perilaku class induk dan memanggil konstruktor induk dengan super().__init__(...).',
      codeLabel: 'Python · Class & Pewarisan Sederhana',
      code: `class Produk:
    def __init__(self, nama, harga):
        self.nama = nama
        self.harga = harga

    def __repr__(self):
        return f"Produk(nama={self.nama!r}, harga={self.harga})"

class ProdukDigital(Produk):
    def __init__(self, nama, harga, ukuran_mb):
        super().__init__(nama, harga)
        self.ukuran_mb = ukuran_mb

ebook = ProdukDigital("Panduan Python", 50000, 12)
print(ebook, ebook.ukuran_mb)
# Output: Produk(nama='Panduan Python', harga=50000) 12`,
      tip: 'Gunakan komposisi (menyimpan objek lain sebagai atribut) jika relasinya "punya" (has-a), dan pewarisan hanya bila relasinya benar-benar "adalah jenis" (is-a).',
    },
    {
      title: 'File I/O dengan pathlib & Exception Handling Lengkap',
      body: 'Selalu buka file memakai context manager with open(..., encoding="utf-8") agar file otomatis tertutup meski terjadi error. Modul pathlib.Path membuat manipulasi path lintas OS (Windows/Linux/macOS) jauh lebih rapi dibanding menggabung string manual. Untuk exception, tangkap tipe spesifik (FileNotFoundError, ValueError) alih-alih except: kosong.',
      codeLabel: 'Python · Pathlib + try/except/else/finally',
      code: `from pathlib import Path

def baca_teks(jalur):
    path = Path(jalur)
    try:
        isi = path.read_text(encoding="utf-8")
    except FileNotFoundError:
        return "File tidak ditemukan."
    except PermissionError:
        return "Tidak ada izin membaca file."
    else:
        return f"Berhasil baca {len(isi)} karakter."
    finally:
        pass  # tempat membersihkan resource jika ada

print(baca_teks("tidak_ada.txt"))
# Output: File tidak ditemukan.`,
      tip: 'Blok else hanya dijalankan jika tidak ada exception di blok try, sehingga kode sukses tetap terpisah rapi dari penanganan error.',
    },
  ],
  'py-6': [
    {
      title: 'Tuple (Immutable) & Operasi Himpunan Set',
      body: 'Tuple memakai tanda kurung (...) dan tidak bisa diubah setelah dibuat—cocok untuk koordinat, kunci dictionary, atau mengembalikan banyak nilai dari fungsi. Set memakai {...} dan hanya menyimpan nilai unik; dukung operasi matematika himpunan seperti union (|), intersection (&), dan difference (-).',
      codeLabel: 'Python · Tuple Unpacking & Operasi Set',
      code: `titik = (-7.25, 112.75)
lat, lng = titik  # unpacking tuple

kelas_a = {"Raka", "Dina", "Sari"}
kelas_b = {"Sari", "Budi", "Tono"}

print(kelas_a & kelas_b)  # Irisan: {'Sari'}
print(kelas_a | kelas_b)  # Gabungan: {'Raka', 'Dina', 'Sari', 'Budi', 'Tono'}
print(kelas_a - kelas_b)  # Selisih: {'Raka', 'Dina'}`,
      tip: 'Jebakan sintaks: satu elemen tuple wajib memakai koma (satu = (5,)), jika tanpa koma (satu = (5)) Python menganggapnya integer biasa.',
    },
    {
      title: 'Referensi String Method Penting',
      body: 'String di Python bersifat immutable—setiap method mengembalikan string baru. Method inti yang paling sering dipakai: strip() (buang spasi tepi), lower()/upper()/title(), split(pemisah), join(iterable), replace(lama, baru), startswith()/endswith(), serta isdigit().',
      codeLabel: 'Python · Membersihkan & Mengolah Teks',
      code: `mentah = "  belajar python, sql, php  "
bersih = mentah.strip().title()
bahasa = [b.strip().upper() for b in mentah.split(",")]

print(bersih)             # Output: Belajar Python, Sql, Php
print(" | ".join(bahasa)) # Output: BELAJAR PYTHON | SQL | PHP`,
      tip: 'Untuk menggabung ratusan atau ribuan potongan string di dalam loop, kumpulkan dalam list lalu gabungkan sekali dengan "".join(list).',
    },
  ],
  'py-7': [
    {
      title: 'Struktur Modul, Package & Guard if __name__ == "__main__"',
      body: 'Setiap file .py adalah modul; folder berisi file __init__.py (atau namespace package modern) adalah package. Selalu taruh kode eksekusi utama di dalam if __name__ == "__main__": agar saat file di-import oleh modul lain atau tool testing, kode eksekusinya tidak ikut berjalan otomatis.',
      codeLabel: 'Python · Modul yang Aman Di-import',
      code: `# File: kalkulator.py
def tambah(a: int, b: int) -> int:
    return a + b

if __name__ == "__main__":
    # Hanya jalan saat dieksekusi langsung: python kalkulator.py
    print("Tes cepat:", tambah(2, 3))
    # Output: Tes cepat: 5`,
      tip: 'Hindari memberi nama file sama dengan modul standar Python seperti random.py, json.py, atau email.py karena akan menimpa import bawaan.',
    },
    {
      title: 'Virtual Environment (venv) & requirements.txt',
      body: 'Virtual environment mengisolasi versi library per proyek agar tidak saling bentrok. Buat sekali di root proyek dengan python -m venv .venv, aktifkan sebelum install package via pip, lalu bekukan daftar dependensi ke requirements.txt agar proyek bisa dijalankan ulang persis sama di komputer lain.',
      codeLabel: 'Terminal · Alur Kerja venv Standar',
      code: `# 1. Buat virtual environment
python -m venv .venv

# 2. Aktifkan (Windows PowerShell / Linux-macOS)
.venv\\Scripts\\Activate.ps1
# source .venv/bin/activate

# 3. Install & simpan dependensi
pip install requests pytest
pip freeze > requirements.txt`,
      tip: 'Masukkan folder .venv/ ke dalam .gitignore—jangan pernah mengunggah isi folder virtual environment ke repositori Git.',
    },
  ],
  'py-8': [
    {
      title: 'Type Hints Modern & @dataclass',
      body: 'Type hints membantu editor dan alat seperti mypy/pyright menangkap bug tipe sebelum program dijalankan (di Python 3.10+ gunakan list[str], dict[str, int], dan str | None). Dekorator @dataclass otomatis membuatkan __init__, __repr__, dan __eq__ sehingga model data sangat ringkas dan bersih.',
      codeLabel: 'Python · Dataclass dengan Type Hint',
      code: `from dataclasses import dataclass

@dataclass(frozen=True)
class Siswa:
    nama: str
    umur: int
    nilai: list[int]

def rata_nilai(s: Siswa) -> float:
    return sum(s.nilai) / len(s.nilai) if s.nilai else 0.0

dina = Siswa("Dina", 19, [88, 92, 95])
print(dina)             # Output: Siswa(nama='Dina', umur=19, nilai=[88, 92, 95])
print(round(rata_nilai(dina), 1))  # Output: 91.7`,
      tip: 'Tambahkan frozen=True pada @dataclass bila objek data tidak boleh diubah setelah dibuat (immutable).',
    },
    {
      title: 'Unit Testing Praktis dengan pytest',
      body: 'Dengan pytest, cukup buat file bernama test_*.py dan fungsi berawalan test_* menggunakan statement assert biasa. Saat test gagal, pytest langsung menampilkan perbandingan nilai aktual vs nilai yang diharapkan secara rinci. Gunakan @pytest.mark.parametrize untuk menguji banyak kasus sekaligus tanpa duplikasi kode.',
      codeLabel: 'Python · Pengujian dengan pytest',
      code: `import pytest

def hitung_diskon(harga: int, persen: int) -> int:
    if persen < 0 or persen > 100:
        raise ValueError("Persen harus 0-100")
    return harga - (harga * persen // 100)

@pytest.mark.parametrize("harga,persen,harap", [
    (100000, 10, 90000),
    (50000, 0, 50000),
])
def test_hitung_diskon(harga, persen, harap):
    assert hitung_diskon(harga, persen) == harap

def test_diskon_invalid():
    with pytest.raises(ValueError):
        hitung_diskon(10000, 150)`,
      tip: 'Jalankan perintah pytest -q di terminal root proyek untuk melihat hasil seluruh pengujian secara cepat dan ringkas.',
    },
  ],

  // =========================================================================
  // SQL (sql-1 .. sql-8)
  // =========================================================================
  'sql-1': [
    {
      title: 'Urutan Eksekusi Logis SQL & Filter WHERE Lengkap',
      body: 'Meski kita menulis SELECT terlebih dahulu, database mengeksekusinya dengan urutan logis: FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY -> LIMIT. Itu sebabnya alias kolom di SELECT belum bisa dipakai di WHERE. Manfaatkan operator BETWEEN, IN, LIKE (% untuk banyak karakter, _ untuk 1 karakter), serta IS NULL / IS NOT NULL.',
      codeLabel: 'SQL · Filter, Alias & Paginasi',
      code: `SELECT nama, kota, nilai
FROM siswa
WHERE kota IN ('Surabaya', 'Bandung')
  AND nilai BETWEEN 75 AND 95
  AND email IS NOT NULL
  AND nama LIKE 'R%'
ORDER BY nilai DESC, nama ASC
LIMIT 10 OFFSET 0;`,
      tip: 'Kesalahan klasik: menulis WHERE email = NULL. Di SQL, perbandingan dengan NULL selalu bernilai UNKNOWN (bukan TRUE)—selalu gunakan IS NULL atau IS NOT NULL.',
    },
    {
      title: 'DISTINCT, OFFSET & Menghindari SELECT *',
      body: 'Hindari SELECT * di query produksi karena ikut menarik kolom besar yang tidak dibutuhkan, membebani jaringan, dan mencegah index-only scan. Sebutkan kolom yang diperlukan secara eksplisit. Gunakan DISTINCT untuk menghilangkan baris duplikat pada kombinasi kolom yang dipilih.',
      codeLabel: 'SQL · Daftar Kota Unik',
      code: `SELECT DISTINCT kota
FROM siswa
ORDER BY kota ASC;`,
      tip: 'Jika tabel berisi jutaan baris, hindari OFFSET besar (misal OFFSET 500000) karena database tetap membaca baris sebelumnya—gunakan keyset pagination (WHERE id > last_id).',
    },
  ],
  'sql-2': [
    {
      title: 'Perbandingan Jenis JOIN (INNER, LEFT, RIGHT, FULL)',
      body: 'INNER JOIN hanya menampilkan baris yang memiliki pasangan di kedua tabel. LEFT JOIN menampilkan semua baris dari tabel kiri meski tidak punya pasangan di tabel kanan (kolom kanan berisi NULL)—paling sering dipakai untuk mencari data yang belum punya relasi (misal siswa yang belum pernah mengumpulkan tugas). RIGHT JOIN kebalikannya, dan FULL OUTER JOIN menampilkan semua baris dari kedua tabel.',
      codeLabel: 'SQL · Mencari Siswa Tanpa Pengumpulan Tugas',
      code: `SELECT s.id, s.nama
FROM siswa s
LEFT JOIN pengumpulan p ON p.siswa_id = s.id
WHERE p.id IS NULL
ORDER BY s.nama;`,
      tip: 'Saat memakai LEFT JOIN, jangan menaruh filter tabel kanan di klausa WHERE (kecuali cek IS NULL) karena akan mengubah LEFT JOIN menjadi INNER JOIN secara tidak sengaja—taruh di klausa ON.',
    },
    {
      title: 'GROUP BY vs HAVING & Fungsi Agregat',
      body: 'Fungsi agregat (COUNT, SUM, AVG, MIN, MAX) meringkas banyak baris menjadi satu angka. Aturannya: setiap kolom non-agregat di SELECT wajib muncul di GROUP BY. Gunakan WHERE untuk menyaring baris mentah SEBELUM dikelompokkan, dan HAVING untuk menyaring hasil kelompok SETELAH agregasi.',
      codeLabel: 'SQL · Rekap Nilai per Kelas',
      code: `SELECT
  kelas,
  COUNT(*) AS jumlah_siswa,
  ROUND(AVG(nilai), 1) AS rata_nilai
FROM siswa
WHERE aktif = TRUE
GROUP BY kelas
HAVING COUNT(*) >= 5 AND AVG(nilai) >= 80
ORDER BY rata_nilai DESC;`,
      tip: 'COUNT(*) menghitung semua baris termasuk yang bernilai NULL, sedangkan COUNT(email) hanya menghitung baris yang kolom email-nya tidak NULL.',
    },
  ],
  'sql-3': [
    {
      title: 'CTE (WITH) untuk Query Bertingkat yang Mudah Dibaca',
      body: 'Common Table Expression (WITH nama_cte AS (...)) memecah query kompleks menjadi langkah logis yang mudah dibaca dan diuji—jauh lebih bersih daripada subquery bertumpuk. CTE dapat dirujuk ulang di query utama maupun di CTE berikutnya.',
      codeLabel: 'SQL · Analisis Rata-rata & Ranking dengan CTE',
      code: `WITH ringkas_kelas AS (
  SELECT kelas, AVG(nilai) AS rata
  FROM siswa
  GROUP BY kelas
)
SELECT
  s.nama,
  s.kelas,
  s.nilai,
  ROUND(r.rata, 1) AS rata_kelas
FROM siswa s
JOIN ringkas_kelas r ON r.kelas = s.kelas
WHERE s.nilai > r.rata
ORDER BY s.kelas, s.nilai DESC;`,
      tip: 'CTE sangat ideal untuk laporan bulanan atau pipeline transformasi data bertahap agar rekan tim mudah meninjau logika bisnisnya.',
    },
    {
      title: 'Window Function (ROW_NUMBER, RANK, LAG, LEAD)',
      body: 'Berbeda dengan GROUP BY yang memadatkan baris, Window Function menghitung nilai agregat atau peringkat sambil tetap mempertahankan seluruh baris asli. Klausa OVER (PARTITION BY ... ORDER BY ...) menentukan kelompok dan urutannya. ROW_NUMBER() memberi nomor urut unik (1,2,3), RANK() melompati angka saat seri (1,1,3), dan DENSE_RANK() tidak melompati (1,1,2).',
      codeLabel: 'SQL · Ambil 2 Nilai Tertinggi per Kelas',
      code: `WITH berperingkat AS (
  SELECT
    nama,
    kelas,
    nilai,
    DENSE_RANK() OVER (PARTITION BY kelas ORDER BY nilai DESC) AS peringkat
  FROM siswa
)
SELECT nama, kelas, nilai, peringkat
FROM berperingkat
WHERE peringkat <= 2;`,
      tip: 'Window function juga hebat untuk menghitung running total memakai SUM(nominal) OVER (ORDER BY tanggal).',
    },
  ],
  'sql-4': [
    {
      title: 'INSERT, UPDATE, DELETE & Keamanan Klausa WHERE',
      body: 'Selalu sebutkan nama kolom secara eksplisit pada INSERT INTO agar query tidak rusak saat skema tabel bertambah kolom. Sebelum menjalankan UPDATE atau DELETE di produksi, biasakan menguji kondisi WHERE yang sama dengan SELECT terlebih dahulu agar tidak tanpa sengaja mengubah atau menghapus seluruh isi tabel.',
      codeLabel: 'SQL · Manipulasi Data Aman',
      code: `INSERT INTO siswa (nama, kelas, nilai)
VALUES
  ('Raka', '10A', 88),
  ('Dina', '10A', 94);

-- Cek dulu baris target dengan SELECT, baru jalankan UPDATE
UPDATE siswa
SET nilai = nilai + 2
WHERE kelas = '10A' AND nilai < 90;

DELETE FROM siswa
WHERE aktif = FALSE AND terakhir_login < '2024-01-01';`,
      tip: 'Di PostgreSQL kamu bisa menambahkan RETURNING id, nama di akhir INSERT/UPDATE/DELETE untuk langsung melihat baris yang terpengaruh.',
    },
    {
      title: 'Transaksi ACID (BEGIN, COMMIT, ROLLBACK)',
      body: 'Ketika dua atau lebih query wajib berhasil bersama (misal memotong saldo pengirim dan menambah saldo penerima), bungkus di dalam transaksi. Jika satu langkah gagal, ROLLBACK membatalkan seluruh perubahan sehingga data tidak pernah menggantung di kondisi setengah jadi.',
      codeLabel: 'SQL · Transfer Saldo Atomik',
      code: `BEGIN;

UPDATE dompet
SET saldo = saldo - 50000
WHERE user_id = 1 AND saldo >= 50000;

UPDATE dompet
SET saldo = saldo + 50000
WHERE user_id = 2;

COMMIT; -- ganti ROLLBACK jika terjadi error di tengah`,
      tip: 'Ingat sifat ACID: Atomicity (semua atau batal semua), Consistency (data selalu valid), Isolation (transaksi tidak saling mengganggu), Durability (tersimpan permanen).',
    },
  ],
  'sql-5': [
    {
      title: 'Ringkasan Normalisasi 1NF, 2NF, dan 3NF',
      body: 'Normalisasi mencegah duplikasi data dan anomali saat update/hapus. 1NF: setiap sel hanya menyimpan satu nilai atomik (bukan daftar dipisah koma). 2NF: memenuhi 1NF dan setiap kolom non-kunci bergantung penuh pada seluruh primary key (bukan sebagian composite key). 3NF: memenuhi 2NF dan tidak ada ketergantungan transitif (kolom non-kunci bergantung pada kolom non-kunci lain).',
      codeLabel: 'SQL · Pemisahan Tabel Ternormalisasi',
      code: `CREATE TABLE kategori (
  id INT PRIMARY KEY,
  nama VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE produk (
  id INT PRIMARY KEY,
  nama VARCHAR(100) NOT NULL,
  harga INT NOT NULL CHECK (harga >= 0),
  kategori_id INT NOT NULL,
  CONSTRAINT fk_produk_kategori
    FOREIGN KEY (kategori_id) REFERENCES kategori(id)
    ON DELETE RESTRICT
);`,
      tip: 'Gunakan ON DELETE RESTRICT untuk data penting (transaksi, kategori aktif) agar penghapusan induk tidak menghilangkan riwayat secara tak sengaja.',
    },
    {
      title: 'Referensi Constraint Integritas Data',
      body: 'Menjaga aturan data langsung di database lebih aman daripada hanya di kode aplikasi. Constraint utamanya: PRIMARY KEY (identitas unik non-null), FOREIGN KEY (menjaga relasi antar tabel), UNIQUE (mencegah nilai ganda seperti email), NOT NULL (wajib diisi), CHECK (aturan rentang nilai), dan DEFAULT (nilai otomatis bila tidak dikirim).',
      codeLabel: 'SQL · Tabel Pesanan dengan Constraint Ketat',
      code: `CREATE TABLE pesanan (
  id BIGINT PRIMARY KEY,
  kode VARCHAR(20) NOT NULL UNIQUE,
  status VARCHAR(20) NOT NULL DEFAULT 'pending'
    CHECK (status IN ('pending', 'dibayar', 'batal')),
  total INT NOT NULL CHECK (total >= 0),
  dibuat_pada TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);`,
      tip: 'Biasakan memberi nama constraint yang jelas (fk_*, uq_*, chk_*) agar pesan error saat melanggar aturan mudah dibaca.',
    },
  ],
  'sql-6': [
    {
      title: 'Logika Kondisional dengan CASE WHEN & COALESCE',
      body: 'CASE WHEN berperan seperti if/elif/else di dalam query SQL—bisa dipakai di SELECT untuk memberi label kategori maupun di dalam SUM() untuk pivot/agregasi bersyarat. COALESCE(a, b, c) mengembalikan nilai pertama yang tidak NULL—sangat berguna untuk menampilkan angka 0 atau teks default.',
      codeLabel: 'SQL · Kategori Nilai & Pivot Bersyarat',
      code: `SELECT
  nama,
  COALESCE(catatan, 'Tidak ada') AS catatan_tampil,
  CASE
    WHEN nilai >= 90 THEN 'A'
    WHEN nilai >= 80 THEN 'B'
    WHEN nilai >= 70 THEN 'C'
    ELSE 'D'
  END AS grade
FROM siswa;

SELECT
  SUM(CASE WHEN status = 'dibayar' THEN 1 ELSE 0 END) AS lunas,
  SUM(CASE WHEN status = 'batal' THEN 1 ELSE 0 END) AS batal
FROM pesanan;`,
      tip: 'Jangan lupa kata kunci END di akhir ekspresi CASE WHEN, dan urutkan kondisi dari ambang paling ketat ke paling longgar.',
    },
    {
      title: 'Fungsi String & Tanggal yang Portabel',
      body: 'Gunakan fungsi string standar seperti LOWER(), UPPER(), TRIM(), LENGTH(), CONCAT(), dan SUBSTRING() untuk normalisasi data teks. Untuk filter tanggal, hindari membungkus kolom ber-index dengan fungsi seperti WHERE YEAR(dibuat_pada) = 2026 karena mematikan index—pakai rentang tanggal (sargable query).',
      codeLabel: 'SQL · Filter Tanggal Ramah Index (Sargable)',
      code: `-- Lambat: fungsi membungkus kolom mematikan index
-- SELECT * FROM pesanan WHERE YEAR(dibuat_pada) = 2026;

-- Cepat: rentang eksplisit tetap memakai index
SELECT id, kode, total
FROM pesanan
WHERE dibuat_pada >= '2026-01-01'
  AND dibuat_pada < '2027-01-01';`,
      tip: 'Gunakan NULLIF(pembagi, 0) saat membagi dua kolom agar query tidak crash karena pembagian dengan nol.',
    },
  ],
  'sql-7': [
    {
      title: 'Subquery Skalar, IN vs EXISTS',
      body: 'Subquery bisa mengembalikan satu nilai (skalar), satu kolom (untuk IN), atau tabel virtual (di FROM). Saat mengecek keberadaan baris di tabel besar, EXISTS sering lebih efisien dan lebih aman daripada NOT IN. Hati-hati: NOT IN akan mengembalikan HASIL KOSONG jika subquery menghasilkan satu saja nilai NULL!',
      codeLabel: 'SQL · EXISTS & NOT EXISTS yang Aman',
      code: `-- Aman meskipun tabel pengumpulan memiliki siswa_id NULL
SELECT s.id, s.nama
FROM siswa s
WHERE NOT EXISTS (
  SELECT 1
  FROM pengumpulan p
  WHERE p.siswa_id = s.id
);`,
      tip: 'Biasakan menulis SELECT 1 di dalam EXISTS (...) karena database hanya mengecek ada/tidaknya baris, bukan membaca isi kolomnya.',
    },
    {
      title: 'Correlated Subquery vs JOIN/CTE',
      body: 'Correlated subquery merujuk kolom dari query luar sehingga secara konseptual dievaluasi untuk setiap baris query luar. Jika tabel besar, pertimbangkan mengubahnya menjadi JOIN ke CTE atau Window Function agar database cukup melakukan satu kali scan.',
      codeLabel: 'SQL · Nilai di Atas Rata-rata Kelasnya',
      code: `SELECT s.nama, s.kelas, s.nilai
FROM siswa s
WHERE s.nilai > (
  SELECT AVG(s2.nilai)
  FROM siswa s2
  WHERE s2.kelas = s.kelas
);`,
      tip: 'Gunakan correlated subquery untuk dataset kecil/eksplorasi cepat, dan cek rencana eksekusinya dengan EXPLAIN untuk tabel besar.',
    },
  ],
  'sql-8': [
    {
      title: 'Membaca EXPLAIN: Seq Scan vs Index Scan',
      body: 'Tambahkan EXPLAIN (atau EXPLAIN ANALYZE di PostgreSQL) di depan query untuk melihat cara database mengeksekusinya. Seq Scan (Sequential Scan) membaca seluruh baris tabel dari awal sampai akhir—normal untuk tabel kecil, tetapi lambat di jutaan baris. Index Scan melompat langsung ke baris yang cocok melalui struktur B-Tree index.',
      codeLabel: 'SQL · Membuat Composite Index yang Tepat',
      code: `EXPLAIN
SELECT id, total
FROM pesanan
WHERE user_id = 42 AND status = 'dibayar'
ORDER BY dibuat_pada DESC
LIMIT 20;

-- Urutan kolom index: equality dulu (user_id, status), baru sort/range (dibuat_pada)
CREATE INDEX idx_pesanan_user_status_tgl
ON pesanan (user_id, status, dibuat_pada DESC);`,
      tip: 'Aturan leftmost prefix: index pada (a, b, c) mempercepat filter pada (a), (a, b), dan (a, b, c), tetapi tidak efektif untuk filter hanya pada (b) atau (c).',
    },
    {
      title: 'Kesalahan Optimasi: Over-Indexing & Masalah N+1',
      body: 'Setiap index mempercepat SELECT tetapi memperlambat INSERT, UPDATE, dan DELETE karena index ikut diperbarui. Jangan memasang index pada semua kolom. Masalah performa terbesar di backend web juga sering bukan query SQL tunggal, melainkan N+1 query: melakukan 1 query daftar lalu 1 query detail di dalam loop untuk setiap baris.',
      codeLabel: 'SQL · Pola Perbaikan N+1 (Batch IN)',
      code: `-- Buruk (N+1): jalankan SELECT per siswa di dalam loop aplikasi
-- Baik (2 query total): kumpulkan ID lalu ambil sekaligus
SELECT siswa_id, skor
FROM pengumpulan
WHERE siswa_id IN (1, 2, 3, 4, 5);`,
      tip: 'Cek juga penggunaan wildcard di awal kata (LIKE "%raka"): B-Tree index standar tidak dapat dipakai untuk pencarian yang diawali %.',
    },
  ],

  // =========================================================================
  // PHP (php-1 .. php-8)
  // =========================================================================
  'php-1': [
    {
      title: 'Aturan Dasar PHP Modern, String & Array',
      body: 'Setiap script PHP diawali tag <?php. Di file yang murni berisi kode PHP, praktik PSR-12 menyarankan tidak menulis tag penutup ?> untuk mencegah karakter spasi liar merusak header HTTP. Variabel selalu diawali $, titik (.) menggabung string, dan tanda kutip ganda mendukung interpolasi ("Halo {$nama}"). Array PHP bisa berupa indexed array atau associative array (key => value).',
      codeLabel: 'PHP · Interpolasi & Associative Array',
      code: `<?php
declare(strict_types=1);

$siswa = [
    'nama' => 'Raka',
    'nilai' => [88, 92, 95],
];

$rata = array_sum($siswa['nilai']) / count($siswa['nilai']);
echo "Rata-rata {$siswa['nama']}: " . round($rata, 1);
// Output: Rata-rata Raka: 91.7`,
      tip: 'Gunakan htmlspecialchars($teks, ENT_QUOTES, "UTF-8") setiap kali mencetak input pengguna ke HTML untuk mencegah serangan XSS.',
    },
    {
      title: 'Strict Comparison (===) & Null Coalescing (??)',
      body: 'Di PHP, perbandingan longgar == sering memicu bug aneh (misal 0 == "abc" pada versi lama). Selalu pakai === dan !==. Gunakan operator null coalescing (??) untuk memberi nilai fallback aman ketika sebuah key array atau variabel belum didefinisikan tanpa memunculkan Warning.',
      codeLabel: 'PHP · Operator Aman',
      code: `<?php
$params = ['page' => '2'];
$page = (int) ($params['page'] ?? 1);
$sort = $params['sort'] ?? 'terbaru';

var_dump($page === 2);  // Output: bool(true)
echo $sort;             // Output: terbaru`,
      tip: 'Bedakan ?? (cek apakah null atau tidak ada) dengan ?: (cek falsy: menganggap 0 dan "" sebagai kosong).',
    },
  ],
  'php-2': [
    {
      title: 'Constructor Property Promotion & Union Types (PHP 8)',
      body: 'PHP 8 memangkas boilerplate class secara drastis lewat constructor property promotion: cukup tulis visibility (public/private/readonly) langsung di parameter __construct(). Kata kunci readonly memastikan properti hanya bisa diisi sekali saat objek dibuat. Kamu juga bisa membatasi tipe parameter dengan union type seperti int|float.',
      codeLabel: 'PHP 8 · Class Ringkas & Readonly',
      code: `<?php
declare(strict_types=1);

final class Produk
{
    public function __construct(
        public readonly int $id,
        public string $nama,
        public int|float $harga,
    ) {}
}

$p = new Produk(id: 1, nama: 'Buku PHP', harga: 75000);
echo "{$p->nama}: Rp" . number_format($p->harga, 0, ',', '.');
// Output: Buku PHP: Rp75.000`,
      tip: 'Named arguments (id: 1, nama: "...") membuat pemanggilan fungsi dengan banyak parameter jauh lebih mudah dibaca.',
    },
    {
      title: 'Ekspresi match vs switch Tradisional',
      body: 'Ekspresi match() di PHP 8 menggunakan perbandingan ketat (===), mengembalikan nilai secara langsung, tidak membutuhkan break (bebas bug fall-through), dan akan melempar UnhandledMatchError jika ada kasus yang terlewat tanpa cabang default.',
      codeLabel: 'PHP 8 · Pemetaan Status HTTP dengan match',
      code: `<?php
$kode = 404;

$pesan = match ($kode) {
    200, 201 => 'Berhasil',
    401 => 'Belum login',
    404 => 'Tidak ditemukan',
    default => 'Terjadi kesalahan',
};

echo $pesan; // Output: Tidak ditemukan`,
      tip: 'Pilih match() saat memetakan nilai menjadi hasil tunggal, dan simpan switch hanya jika tiap cabang menjalankan blok aksi multi-baris.',
    },
  ],
  'php-3': [
    {
      title: 'Query Aman dengan PDO Prepared Statements',
      body: 'Jangan pernah menggabungkan variabel input pengguna langsung ke dalam string SQL ("SELECT * FROM users WHERE email = \'$email\'") karena membuka celah SQL Injection fatal. Selalu gunakan PDO dengan prepared statement (? atau :placeholder) serta aktifkan PDO::ERRMODE_EXCEPTION agar error database tidak tersembunyi.',
      codeLabel: 'PHP · Koneksi & Select PDO Aman',
      code: `<?php
$pdo = new PDO(
    'mysql:host=localhost;dbname=app;charset=utf8mb4',
    $dbUser,
    $dbPass,
    [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
    ]
);

$stmt = $pdo->prepare('SELECT id, nama FROM siswa WHERE email = :email');
$stmt->execute(['email' => $emailInput]);
$user = $stmt->fetch();`,
      tip: 'Set charset=utf8mb4 di DSN MySQL agar teks emoji dan karakter internasional tersimpan tanpa korup.',
    },
    {
      title: 'Hash & Verifikasi Password yang Benar',
      body: 'Jangan pernah menyimpan password dalam bentuk teks biasa atau MD5/SHA1. Gunakan password_hash() dengan PASSWORD_DEFAULT (otomatis menghasilkan salt acak unik per pengguna) dan password_verify() saat login. Gunakan password_needs_rehash() saat login berhasil bila algoritma default PHP di server telah diperbarui.',
      codeLabel: 'PHP · Alur Registrasi & Login Aman',
      code: `<?php
$hash = password_hash('RahasiaKuat#26', PASSWORD_DEFAULT);

$cocok = password_verify('RahasiaKuat#26', $hash);
var_dump($cocok); // Output: bool(true)

if ($cocok && password_needs_rehash($hash, PASSWORD_DEFAULT)) {
    $hashBaru = password_hash('RahasiaKuat#26', PASSWORD_DEFAULT);
    // simpan $hashBaru ke database
}`,
      tip: 'Simpan hasil password_hash() pada kolom database bertipe VARCHAR(255) agar cukup menampung format hash di masa depan.',
    },
  ],
  'php-4': [
    {
      title: 'Arrow Function & Array Helper (map, filter, reduce)',
      body: 'Arrow function (fn($x) => ...) di PHP 7.4+ otomatis menangkap variabel dari scope luar tanpa perlu menulis use ($var). Kombinasikan dengan array_map, array_filter, dan array_reduce untuk mengolah koleksi data secara bersih.',
      codeLabel: 'PHP · Mengolah Array Tanpa Loop Panjang',
      code: `<?php
$harga = [20000, 50000, 15000, 80000];
$batas = 20000;

$mahal = array_values(array_filter($harga, fn($h) => $h > $batas));
$diskon = array_map(fn($h) => (int) ($h * 0.9), $mahal);
$total = array_reduce($diskon, fn($acc, $h) => $acc + $h, 0);

print_r($diskon); // Output: Array ( [0] => 45000 [1] => 72000 )
echo $total;      // Output: 117000`,
      tip: 'Jebakan klasik: array_filter() mempertahankan index/key lama. Bungkus dengan array_values() bila hasil akan di-json_encode agar menjadi JSON array [...], bukan objek {...}.',
    },
    {
      title: 'Spread Operator & Destructuring Array di PHP',
      body: 'Gunakan spread operator (...$arr) untuk menggabung array dengan rapi, dan sintaks destructuring [$a, $b] = $arr untuk mengekstrak elemen posisi maupun key asosiatif.',
      codeLabel: 'PHP · Spread & Destructuring',
      code: `<?php
$dasar = ['a' => 1, 'b' => 2];
$gabung = [...$dasar, 'b' => 20, 'c' => 3];

[$pertama, $kedua] = ['HTML', 'CSS', 'JS'];
echo $gabung['b'] . ' - ' . $pertama; // Output: 20 - HTML`,
      tip: 'Di PHP 8.1+, spread operator (...) sudah mendukung array dengan string keys dan nilai kunci yang sama akan menimpa nilai sebelumnya.',
    },
  ],
  'php-5': [
    {
      title: 'Namespace, use Statement & Autoload PSR-4',
      body: 'Namespace mencegah bentrok nama class antar library. Dengan standar PSR-4 melalui Composer, satu struktur namespace langsung dipetakan ke folder (misal App\\Services\\AuthService berada di src/Services/AuthService.php). Cukup panggil require __DIR__ . "/vendor/autoload.php" sekali di entry point.',
      codeLabel: 'PHP · Definisi Namespace & Import',
      code: `<?php
// File: src/Services/Kalkulator.php
namespace App\\Services;

class Kalkulator
{
    public function tambah(int $a, int $b): int
    {
        return $a + $b;
    }
}

// File: public/index.php
require __DIR__ . '/../vendor/autoload.php';
use App\\Services\\Kalkulator;

echo (new Kalkulator())->tambah(4, 6); // Output: 10`,
      tip: 'Setelah menambah mapping autoload baru di composer.json, jalankan composer dump-autoload agar peta class diperbarui.',
    },
    {
      title: 'Alur Kerja Composer yang Bersih',
      body: 'composer.json mencatat dependensi utama (require) dan tool pengembangan seperti PHPUnit (require-dev). File composer.lock mengunci versi persis setiap paket agar lingkungan tim dan server produksi identik.',
      codeLabel: 'Terminal · Perintah Composer Utama',
      code: `composer init
composer require vlucas/phpdotenv
composer require --dev phpunit/phpunit
composer install --no-dev --optimize-autoloader`,
      tip: 'Commit composer.json dan composer.lock ke Git, tetapi jangan commit folder vendor/.',
    },
  ],
  'php-6': [
    {
      title: 'Session & Cookie Aman untuk Autentikasi',
      body: 'Selalu panggil session_start() sebelum ada output HTML apa pun. Setelah pengguna berhasil login, panggil session_regenerate_id(true) untuk mencegah serangan session fixation. Saat menyetel cookie sesi atau token, aktifkan flag httponly (tidak terbaca JS), secure (hanya HTTPS), dan samesite=Lax/Strict (melawan CSRF).',
      codeLabel: 'PHP · Pengaturan Cookie & Session Aman',
      code: `<?php
session_set_cookie_params([
    'lifetime' => 0,
    'path' => '/',
    'secure' => true,
    'httponly' => true,
    'samesite' => 'Lax',
]);
session_start();

// Setelah kredensial login terverifikasi:
session_regenerate_id(true);
$_SESSION['user_id'] = 12;`,
      tip: 'Jangan lupa mengamankan setiap form POST pengubah data dengan token CSRF acak (bin2hex(random_bytes(32))) yang diverifikasi memakai hash_equals().',
    },
    {
      title: 'Validasi Form POST & Pola PRG (Post/Redirect/Get)',
      body: 'Saat menangani form POST, validasi dan bersihkan seluruh input di server dengan filter_var() dan trim(). Setelah data tersimpan, lakukan redirect 303/302 ke halaman hasil (pola Post/Redirect/Get) agar jika pengguna menekan refresh, form tidak terkirim ulang dua kali.',
      codeLabel: 'PHP · Validasi Email & Redirect PRG',
      code: `<?php
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $email = trim((string) ($_POST['email'] ?? ''));
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        http_response_code(422);
        exit('Format email tidak valid.');
    }
    // Simpan ke database di sini...
    header('Location: /sukses.php', true, 303);
    exit;
}`,
      tip: 'Selalu akhiri header("Location: ...") dengan exit; karena PHP akan tetap mengeksekusi sisa kode di bawahnya jika tidak dihentikan.',
    },
  ],
  'php-7': [
    {
      title: 'Backed Enum di PHP 8.1+',
      body: 'Enum menggantikan konstanta string/angka liar sehingga status aplikasi tervalidasi di level tipe. Backed Enum (enum Status: string) memiliki nilai skalar (.value) yang siap disimpan ke database dan dapat diubah balik memakai Status::from() atau Status::tryFrom() (mengembalikan null jika tidak valid).',
      codeLabel: 'PHP 8.1 · Backed Enum dengan Method',
      code: `<?php
enum StatusPesanan: string
{
    case Pending = 'pending';
    case Dibayar = 'dibayar';
    case Batal = 'batal';

    public function label(): string
    {
        return match ($this) {
            self::Pending => 'Menunggu Bayar',
            self::Dibayar => 'Sudah Lunas',
            self::Batal => 'Dibatalkan',
        };
    }
}

$s = StatusPesanan::tryFrom('dibayar');
echo $s?->label() ?? 'Tidak dikenal'; // Output: Sudah Lunas`,
      tip: 'Pilih tryFrom() saat memproses input eksternal/API agar nilai tak dikenal tidak langsung melempar ValueError.',
    },
    {
      title: 'Nullsafe Operator (?->) & Kombinasi dengan ??',
      body: 'Nullsafe operator (?->) langsung menghentikan rantai pemanggilan properti atau method dan menghasilkan null jika bagian kirinya bernilai null—tanpa perlu if ($a !== null && $a->b !== null). Padukan dengan ?? untuk memberi nilai default.',
      codeLabel: 'PHP 8 · Akses Properti Bersarang Aman',
      code: `<?php
$kota = $user?->alamat?->kota ?? 'Kota belum diisi';
echo $kota;`,
      tip: 'Nullsafe (?->) hanya boleh dipakai untuk membaca, tidak boleh dipakai di sisi kiri assignment (misal $user?->nama = "Budi" adalah syntax error).',
    },
  ],
  'php-8': [
    {
      title: 'Membuat Endpoint REST API JSON yang Rapi',
      body: 'Endpoint JSON yang baik wajib menetapkan header Content-Type: application/json; charset=utf-8, mengirim kode status HTTP yang tepat (200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found, 422 Unprocessable Entity), serta membaca body request JSON memakai php://input.',
      codeLabel: 'PHP · Helper Respons JSON & Baca Payload',
      code: `<?php
declare(strict_types=1);

function kirimJson(array $data, int $status = 200): never
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($data, JSON_THROW_ON_ERROR | JSON_UNESCAPED_UNICODE);
    exit;
}

$raw = file_get_contents('php://input');
$payload = json_decode($raw ?: '{}', true);
if (!is_array($payload) || empty($payload['nama'])) {
    kirimJson(['error' => 'Field nama wajib diisi.'], 422);
}

kirimJson(['ok' => true, 'nama' => $payload['nama']], 201);`,
      tip: 'Gunakan flag JSON_THROW_ON_ERROR agar kegagalan encode/decode JSON langsung memicu exception yang jelas, bukan diam-diam mengembalikan false.',
    },
    {
      title: 'Penanganan Exception Global & Error Log Aman',
      body: 'Di server produksi, jangan menampilkan stack trace atau pesan error SQL mentah ke klien karena membocorkan struktur internal. Catat detail error ke log server (error_log) dan kirimkan pesan JSON umum dengan kode HTTP 500 ke pengguna.',
      codeLabel: 'PHP · Exception Handler Produksi',
      code: `<?php
set_exception_handler(function (Throwable $e): void {
    error_log($e->getMessage() . ' @ ' . $e->getFile() . ':' . $e->getLine());
    http_response_code(500);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode(['error' => 'Terjadi gangguan pada server.']);
});`,
      tip: 'Nonaktifkan display_errors = Off di php.ini server produksi, dan aktifkan hanya saat debugging di komputer lokal.',
    },
  ],
};
