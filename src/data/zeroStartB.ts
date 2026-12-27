import type { LessonCard } from './types';

/**
 * Panduan "Mulai dari 0 Banget" (Zero-to-Hero) — Paket B:
 * SQL, PHP, Java, C, C++, C#, Go, dan Rust.
 * Ditaruh di PALING AWAL pelajaran pertama tiap bahasa agar pemula total bisa langsung paham.
 */
export const ZERO_START_B: Record<string, LessonCard[]> = {
  // =========================================================================
  // SQL — Mulai dari Nol (sql-1)
  // =========================================================================
  'sql-1': [
    {
      title: '0.1 · Apa Itu SQL? (Analogi Buku Excel Raksasa)',
      body: 'Bayangkan sebuah toko online punya 1 juta data pelanggan. Jika disimpan di file teks biasa, mencarinya akan sangat lambat. Database relasional menyimpan data seperti kumpulan tabel Excel (baris = satu data orang, kolom = nama, email, kota). SQL (Structured Query Language) adalah bahasa perintah mirip Bahasa Inggris untuk "bertanya", menambah, mengubah, dan menghapus data di dalam tabel-tabel itu.',
      tip: 'SQL bukan bahasa untuk membuat tampilan tombol atau warna website—SQL khusus dipakai untuk mengelola dan mengambil data di database (PostgreSQL, MySQL, SQLite).',
    },
    {
      title: '0.2 · Cara Mencoba SQL Pertamamu Tanpa Install Ribet',
      body: 'Kamu bisa langsung mencoba SQL di tab Lab -> SQL Playground milik GoSchool tanpa install apa pun. Di dunia nyata, developer biasanya memakai SQLite (satu file database ringan), MySQL, atau PostgreSQL. Cukup ketik perintah SQL di bawah lalu jalankan—setiap perintah SQL selalu diakhiri titik koma (;).',
      codeLabel: 'SQL · Query Pertamamu',
      code: `-- Tampilkan kolom nama dan kota dari tabel siswa
SELECT nama, kota
FROM siswa;`,
      tip: 'Output: tabel rapi berisi daftar nama dan kota seluruh siswa. Tanda -- di awal baris artinya komentar (catatan manusia, diabaikan database).',
    },
    {
      title: '0.3 · Arti Setiap Kata & Simbol Dasar di SQL',
      body: 'SELECT artinya "pilih kolom mana yang mau dilihat". Tanda bintang * (SELECT *) artinya "semua kolom". FROM menentukan "dari tabel mana". WHERE menyaring "baris mana yang cocok dengan syarat". Teks di dalam SQL WAJIB memakai kutip tunggal (\'Surabaya\'), angka ditulis tanpa kutip (80), dan seluruh kalimat ditutup titik koma (;).',
      codeLabel: 'SQL · Bedah 1 Kalimat Lengkap',
      code: `SELECT nama, nilai          -- ambil kolom nama & nilai
FROM siswa                  -- dari tabel siswa
WHERE nilai >= 80           -- hanya yang nilainya 80 ke atas
ORDER BY nilai DESC;        -- urutkan dari terbesar ke terkecil`,
      tip: 'Kata kunci SQL (SELECT, FROM, WHERE) tidak sensitif huruf besar/kecil, tetapi membiasakan huruf BESAR membuatnya jauh lebih mudah dibedakan dari nama tabel/kolom.',
    },
    {
      title: '0.4 · 3 Error Pertama Pemula di SQL',
      body: 'Jangan panik saat database menolak query-mu: (1) "no such table" / "relation does not exist" -> nama tabel salah ketik atau belum dibuat. (2) "syntax error near ..." -> biasanya lupa koma di antara nama kolom, lupa kutip tunggal penutup, atau menaruh WHERE sebelum FROM. (3) "no such column" -> salah eja nama kolom (misal menulis nama_siswa padahal kolom aslinya nama).',
      codeLabel: 'SQL · Salah Lupa Koma vs Benar',
      code: `-- SALAH: tidak ada koma antara nama dan kota
-- SELECT nama kota FROM siswa;

-- BENAR: pisahkan nama kolom dengan koma
SELECT nama, kota FROM siswa;`,
      tip: 'Selalu cek urutan wajib kalimat SQL: SELECT -> FROM -> WHERE -> ORDER BY -> LIMIT.',
    },
  ],

  // =========================================================================
  // PHP — Mulai dari Nol (php-1)
  // =========================================================================
  'php-1': [
    {
      title: '0.1 · Apa Itu PHP? (Analogi Koki di Dapur Belakang)',
      body: 'HTML dan CSS bekerja di browser pengunjung (ruang makan). PHP bekerja di server (dapur belakang). Ketika pengguna membuka halaman login atau keranjang belanja, PHP mengambil data dari database, memprosesnya, lalu mengirimkan HTML jadi ke browser pengunjung. Pengunjung tidak pernah melihat kode PHP aslinya—mereka hanya menerima hasilnya.',
      tip: 'PHP sangat populer untuk website dinamis, sistem informasi, toko online, WordPress, dan framework Laravel.',
    },
    {
      title: '0.2 · Cara Menjalankan Kode PHP Pertamamu',
      body: 'Langkah termudah di Windows: (1) Pasang PHP (atau Laragon / XAMPP). (2) Cek di terminal dengan php -v. (3) Buat file bernama halo.php (wajib berakhiran .php). (4) Ketik kode di bawah, simpan, lalu jalankan di terminal dengan perintah: php halo.php.',
      codeLabel: 'PHP · Program Pertamamu (halo.php)',
      code: `<?php
// echo artinya cetak teks ke layar
echo "Halo Dunia dari PHP!\\n";

$nama = "Raka";
echo "Selamat belajar, $nama";`,
      tip: 'Output di terminal:\nHalo Dunia dari PHP!\nSelamat belajar, Raka',
    },
    {
      title: '0.3 · Arti Simbol Wajib PHP (<?php, $, ., ;)',
      body: 'Empat simbol paling khas di PHP: (1) <?php di paling atas memberitahu server "kode PHP dimulai di sini". (2) Tanda dolar $ WAJIB di depan setiap nama variabel ($nama, $umur). (3) Tanda titik (.) dipakai untuk menggabungkan teks (bukan tanda + seperti JS/Python). (4) Setiap baris perintah WAJIB diakhiri titik koma (;).',
      codeLabel: 'PHP · Menggabung Teks & Menghitung',
      code: `<?php
$harga = 15000;
$jumlah = 2;
$total = $harga * $jumlah;

// Titik (.) menggabung string, bintang (*) mengalikan angka
echo "Total belanja: Rp" . $total;
// Output: Total belanja: Rp30000`,
      tip: 'Di dalam tanda kutip ganda ("Halo $nama"), variabel langsung diterjemahkan menjadi isinya. Di kutip tunggal (\'Halo $nama\'), yang tampil justru tulisan "$nama" apa adanya.',
    },
    {
      title: '0.4 · 3 Error Pertama Pemula di PHP',
      body: '(1) "Parse error: syntax error, unexpected..." -> 90% penyebabnya lupa titik koma (;) di baris ATASNYA. (2) "Undefined variable $nama" -> kamu lupa menulis $nama = ... atau salah ketik huruf besar/kecil. (3) Kode PHP tampil mentah sebagai teks di browser -> kamu membuka file lewat klik dua kali (file://) bukan lewat server lokal (php -S localhost:8000).',
      codeLabel: 'Terminal · Menjalankan Server Lokal PHP Bawaan',
      code: `php -S localhost:8000`,
      tip: 'Jalankan perintah di atas di dalam folder proyekmu, lalu buka localhost:8000/halo.php di browser untuk melihat hasilnya.',
    },
  ],

  // =========================================================================
  // Java — Mulai dari Nol (jv-1)
  // =========================================================================
  'jv-1': [
    {
      title: '0.1 · Apa Itu Java? (Tulis Sekali, Jalan di Mana Saja)',
      body: 'Java adalah bahasa pemrograman ketat dan rapi yang banyak dipakai perusahaan besar untuk aplikasi backend bank, sistem kasir, aplikasi desktop, dan fondasi Android. Berbeda dengan Python/JS, Java harus "diterjemahkan" (dikompilasi) dulu menjadi bytecode sebelum dijalankan oleh JVM (Java Virtual Machine). Itulah yang membuat program Java cepat dan tahan banting.',
      tip: 'Ingat sekali lagi: Java dan JavaScript adalah dua bahasa yang SAMA SEKALI BERBEDA.',
    },
    {
      title: '0.2 · Cara Menjalankan Program Java Pertamamu',
      body: 'Langkah di Windows: (1) Install JDK (Java Development Kit, misal versi 21) lalu cek di terminal dengan java -version dan javac -version. (2) Buat file bernama Main.java (huruf M besar — WAJIB sama persis dengan nama public class). (3) Ketik kode di bawah, simpan, lalu jalankan di terminal: java Main.java.',
      codeLabel: 'Java · Program Pertamamu (Main.java)',
      code: `public class Main {
    public static void main(String[] args) {
        System.out.println("Halo Dunia dari Java!");
    }
}`,
      tip: 'Output di terminal: Halo Dunia dari Java!\nDi Java 11+, perintah "java Main.java" langsung mengompilasi sekaligus menjalankan satu file tanpa perlu javac manual.',
    },
    {
      title: '0.3 · Bedah Kode Pertama & Tipe Data Wajib',
      body: 'Di Java, setiap kode wajib hidup di dalam class. Baris public static void main(String[] args) adalah "pintu masuk" yang pertama kali dipanggil komputer saat program dimulai. Setiap variabel wajib ditulis jenis isinya sejak awal: int (bilangan bulat), double (desimal), String (teks kutip ganda), boolean (true/false). Setiap perintah diakhiri titik koma (;).',
      codeLabel: 'Java · Deklarasi Variabel Bertipe Eksplisit',
      code: `int umur = 20;
double tinggi = 170.5;
String nama = "Dina";
boolean aktif = true;
System.out.println(nama + " berumur " + umur);
// Output: Dina berumur 20`,
      tip: 'Kutipan ganda ("...") khusus untuk String (banyak huruf), sedangkan kutipan tunggal (\'A\') khusus untuk char (tepat 1 karakter).',
    },
    {
      title: '0.4 · 3 Error Pertama Pemula di Java',
      body: '(1) "class Main is public, should be declared in a file named Main.java" -> nama file tidak sama persis dengan nama class (termasuk huruf besar/kecil). (2) "\';\' expected" -> ada titik koma yang terlewat. (3) "incompatible types: String cannot be converted to int" -> kamu memasukkan teks ke dalam kotak yang khusus untuk angka.',
      codeLabel: 'Java · Salah Tipe Data vs Benar',
      code: `// SALAH: int nilai = "90";
int nilai = 90; // BENAR: angka tanpa tanda kutip`,
      tip: 'Error di Java justru sangat membantu: ia langsung menolak kode bermasalah sebelum program sempat dijalankan ke pengguna.',
    },
  ],

  // =========================================================================
  // C — Mulai dari Nol (c-1)
  // =========================================================================
  'c-1': [
    {
      title: '0.1 · Apa Itu Bahasa C? (Induk dari Banyak Bahasa Modern)',
      body: 'Bahasa C diciptakan tahun 1972 dan menjadi "kakek" dari banyak bahasa modern (C++, Java, C#, Go, Python pun mesin intinya ditulis memakai C). C bekerja sangat dekat dengan hardware komputer: cepat, hemat memori, dan dipakai untuk membuat sistem operasi (Linux/Windows), driver perangkat keras, game engine, serta mikrokontroler (Arduino/IoT).',
      tip: 'Belajar C melatihmu memahami cara kerja memori komputer sebenarnya—ilmu yang berguna di bahasa apa pun setelahnya.',
    },
    {
      title: '0.2 · Cara Membuat & Menjalankan Program C Pertamamu',
      body: 'Langkah di Windows: (1) Install compiler GCC (misal lewat MinGW/MSYS2) dan cek di terminal dengan gcc --version. (2) Buat file bernama halo.c. (3) Ketik kode di bawah dan simpan. (4) Kompilasi menjadi file program dengan: gcc halo.c -o halo lalu jalankan dengan: ./halo.',
      codeLabel: 'C · Program Pertamamu (halo.c)',
      code: `#include <stdio.h>

int main(void) {
    printf("Halo Dunia dari C!\\n");
    return 0;
}`,
      tip: 'Output di terminal: Halo Dunia dari C!\nTanda \\n artinya "pindah baris baru" (seperti menekan Enter).',
    },
    {
      title: '0.3 · Arti Setiap Baris & Simbol di Program C',
      body: '#include <stdio.h> artinya "pinjam kotak perkakas input-output standar" supaya kita bisa memakai printf (cetak teks). int main(void) adalah pintu masuk utama program. Kurung kurawal { ... } membungkus isi fungsi. Setiap perintah diakhiri titik koma (;). Baris return 0; memberitahu sistem operasi bahwa "program selesai dengan sukses tanpa error".',
      codeLabel: 'C · Mencetak Angka & Teks',
      code: `int umur = 19;
float berat = 62.5f;
printf("Umur saya %d tahun, berat %.1f kg\\n", umur, berat);
// Output: Umur saya 19 tahun, berat 62.5 kg`,
      tip: 'Di C, %d adalah "slot kosong" untuk bilangan bulat (int), %.1f untuk angka desimal 1 angka belakang koma, dan %s untuk teks.',
    },
    {
      title: '0.4 · 3 Error Pertama Pemula di C',
      body: '(1) "implicit declaration of function printf" -> kamu lupa menulis #include <stdio.h> di baris paling atas. (2) "expected \';\' before ..." -> ada titik koma lupa di akhir baris sebelumnya. (3) Program dijalankan tapi tidak ada perubahan -> kamu lupa menjalankan ulang perintah kompilasi gcc setelah mengedit file .c!',
      codeLabel: 'Terminal · Kompilasi Ulang Setelah Edit',
      code: `gcc -Wall halo.c -o halo && ./halo`,
      tip: 'Flag -Wall menyuruh GCC menampilkan peringatan (warning) berguna jika ada kode yang berpotensi salah.',
    },
  ],

  // =========================================================================
  // C++ — Mulai dari Nol (cpp-1)
  // =========================================================================
  'cpp-1': [
    {
      title: '0.1 · Apa Itu C++? (Bahasa C dengan Kekuatan Super)',
      body: 'C++ adalah pengembangan dari bahasa C yang menambahkan fitur modern seperti OOP (Class/Object), manajemen memori otomatis (smart pointer), dan koleksi data siap pakai (STL). C++ sangat populer untuk game AAA (Unreal Engine), aplikasi desktop performa tinggi, browser (Chrome), robotika, dan lomba pemrograman (CP).',
      tip: 'Jika suatu aplikasi harus berjalan secepat mungkin (milidetik pun penting), C++ hampir selalu menjadi pilihan utama.',
    },
    {
      title: '0.2 · Cara Membuat & Menjalankan Program C++ Pertamamu',
      body: 'Langkah di Windows: (1) Install g++ (via MinGW/MSYS2) dan cek di terminal: g++ --version. (2) Buat file bernama halo.cpp (ekstensi .cpp). (3) Ketik kode di bawah dan simpan. (4) Kompilasi dengan: g++ -std=c++20 halo.cpp -o halo lalu jalankan: ./halo.',
      codeLabel: 'C++ · Program Pertamamu (halo.cpp)',
      code: `#include <iostream>

int main() {
    std::cout << "Halo Dunia dari C++!\\n";
    return 0;
}`,
      tip: 'Output di terminal: Halo Dunia dari C++!',
    },
    {
      title: '0.3 · Arti std::cout, <<, dan std::cin',
      body: '#include <iostream> meminjam fitur input-output modern C++. std::cout artinya "layar keluar" (console output), dan panah << mendorong teks ke layar. Sebaliknya, std::cin artinya "input keyboard" (console input), dan panah >> mengalirkan ketikan pengguna masuk ke variabel. Prefiks std:: berarti fitur itu berasal dari ruang nama standar (Standard Library).',
      codeLabel: 'C++ · Membaca Input Pengguna',
      code: `#include <iostream>
#include <string>

int main() {
    std::string nama;
    std::cout << "Masukkan namamu: ";
    std::cin >> nama;
    std::cout << "Halo, " << nama << "!\\n";
    return 0;
}`,
      tip: 'Bayangkan arah panah << dan >> seperti arah aliran air: dari teks ke cout (<<), dan dari cin ke variabel (>>).',
    },
    {
      title: '0.4 · 3 Error Pertama Pemula di C++',
      body: '(1) "cout was not declared in this scope" -> lupa menulis std:: di depan cout atau lupa #include <iostream>. (2) Panah terbalik (std::cout >> "Halo") -> gunakan << untuk mencetak dan >> untuk membaca. (3) "expected \';\'" -> lupa titik koma di akhir baris.',
      codeLabel: 'C++ · Jangan Lupa Titik Koma & Arah Panah',
      code: `// BENAR
std::cout << "Nilai: " << 100 << "\\n";`,
      tip: 'Biasakan memakai "\\n" daripada std::endl untuk baris baru agar program tetap cepat saat mencetak ribuan baris.',
    },
  ],

  // =========================================================================
  // C# — Mulai dari Nol (cs-1)
  // =========================================================================
  'cs-1': [
    {
      title: '0.1 · Apa Itu C#? (Andalan Game Unity & Aplikasi .NET)',
      body: 'C# (dibaca "Si-Sharp") adalah bahasa modern buatan Microsoft yang menggabungkan kerapian Java dengan sintaks ekspresif modern. C# dipakai sangat luas untuk membuat game 2D/3D (Unity Engine), aplikasi web backend (ASP.NET Core), aplikasi desktop Windows, dan aplikasi mobile lintas platform.',
      tip: 'Jika cita-citamu membuat game dengan Unity, C# adalah bahasa wajib pertamamu.',
    },
    {
      title: '0.2 · Cara Membuat & Menjalankan Program C# Pertamamu',
      body: 'Langkah mudah: (1) Install .NET SDK dari Microsoft dan cek di terminal dengan dotnet --version. (2) Buat proyek baru dengan: dotnet new console -o HaloCs. (3) Masuk folder: cd HaloCs. (4) Buka file Program.cs, ketik kode di bawah, lalu jalankan: dotnet run.',
      codeLabel: 'C# · Program Pertamamu (Program.cs)',
      code: `Console.WriteLine("Halo Dunia dari C#!");
string nama = "Sari";
Console.WriteLine($"Selamat belajar, {nama}");`,
      tip: 'Output di terminal:\nHalo Dunia dari C#!\nSelamat belajar, Sari',
    },
    {
      title: '0.3 · Arti Simbol $"...", var & Tipe Data Dasar',
      body: 'Di C# modern, kamu tidak wajib menulis boilerplate class Program di file awal (top-level statements). Awalan $ sebelum tanda kutip ($"Halo {nama}") membolehkan kamu menyisipkan isi variabel langsung di dalam kurung kurawal { }. Setiap perintah wajib diakhiri titik koma (;). Tipe dasar: int (bulat), double (desimal), decimal (uang), string (teks), bool (true/false).',
      codeLabel: 'C# · Variabel & Aritmatika Dasar',
      code: `int apel = 3;
int harga = 5000;
Console.WriteLine($"Total: Rp{apel * harga}");
// Output: Total: Rp15000`,
      tip: 'Tulis Console.WriteLine (huruf C, W, L besar)—C# bersifat sensitif huruf besar/kecil.',
    },
    {
      title: '0.4 · 3 Error Pertama Pemula di C#',
      body: '(1) "CS1002: ; expected" -> lupa titik koma di akhir kalimat. (2) "CS0103: The name \'console\' does not exist" -> salah huruf kecil (harusnya Console). (3) "CS0029: Cannot implicitly convert type \'string\' to \'int\'" -> memasukkan teks ke variabel khusus angka.',
      codeLabel: 'C# · Konversi Input Teks ke Angka',
      code: `string teks = "25";
int angka = int.Parse(teks);
Console.WriteLine(angka + 5); // Output: 30`,
      tip: 'Di proyek nyata, gunakan int.TryParse(teks, out int angka) agar program tidak crash jika pengguna mengetik huruf.',
    },
  ],

  // =========================================================================
  // Go — Mulai dari Nol (go-1)
  // =========================================================================
  'go-1': [
    {
      title: '0.1 · Apa Itu Go (Golang)? (Cepat, Sederhana & Kuat untuk Server)',
      body: 'Go adalah bahasa buatan Google yang dirancang supaya mudah dipelajari seperti Python, tetapi sangat cepat dan efisien seperti C/Java. Go adalah raja di dunia cloud dan backend modern: Docker, Kubernetes, dan banyak API startup bertrafik tinggi dibangun memakai Go.',
      tip: 'Go sengaja memiliki sedikit kata kunci (hanya 25!) agar kode siapa pun di tim terlihat seragam dan mudah dibaca.',
    },
    {
      title: '0.2 · Cara Membuat & Menjalankan Program Go Pertamamu',
      body: 'Langkah mudah: (1) Install Go dan cek di terminal: go version. (2) Buat folder halo-go lalu masuk ke dalamnya. (3) Jalankan go mod init halo. (4) Buat file main.go, ketik kode di bawah, lalu jalankan: go run .',
      codeLabel: 'Go · Program Pertamamu (main.go)',
      code: `package main

import "fmt"

func main() {
    fmt.Println("Halo Dunia dari Go!")
}`,
      tip: 'Output di terminal: Halo Dunia dari Go!',
    },
    {
      title: '0.3 · Arti package main, import "fmt" & :=',
      body: 'package main memberitahu Go bahwa file ini adalah program utama yang bisa dijalankan langsung. import "fmt" meminjam paket format teks/layar (Println). Di dalam fungsi, simbol := (titik dua sama dengan) adalah cara singkat membuat variabel sekaligus mengisi nilainya (Go menebak tipenya otomatis). Go TIDAK memakai titik koma (;) di akhir baris.',
      codeLabel: 'Go · Membuat Variabel Singkat',
      code: `nama := "Budi"
umur := 21
fmt.Printf("%s berumur %d tahun\\n", nama, umur)
// Output: Budi berumur 21 tahun`,
      tip: 'Di Go, kurung kurawal pembuka { WAJIB berada di baris yang sama dengan func/if/for—tidak boleh ditaruh di baris baru.',
    },
    {
      title: '0.4 · 3 Error Pertama Pemula di Go',
      body: '(1) "imported and not used: fmt" -> Go menolak kode yang meng-import paket tapi tidak dipakai (hapus import-nya). (2) "x declared and not used" -> variabel sudah dibuat tapi tidak pernah dibaca. (3) "unexpected newline, expecting {" -> kamu menaruh { di baris bawah func/if.',
      codeLabel: 'Go · Memperbaiki Variabel Tidak Terpakai',
      code: `nama := "Raka"
fmt.Println(nama) // wajib dipakai, atau hapus baris deklarasinya`,
      tip: 'Aturan ketat Go ini justru bagus: menjaga kodemu selalu bersih tanpa sampah import atau variabel mati.',
    },
  ],

  // =========================================================================
  // Rust — Mulai dari Nol (rs-1)
  // =========================================================================
  'rs-1': [
    {
      title: '0.1 · Apa Itu Rust? (Super Cepat Tanpa Bug Memori)',
      body: 'Rust adalah bahasa modern yang memberikan kecepatan setara C/C++, tetapi dengan compiler pintar yang mencegah bug memori dan crash sebelum program sempat dijalankan. Rust banyak dipakai untuk membangun tool developer modern, server backend berkinerja tinggi, sistem tertanam (embedded), dan WebAssembly.',
      tip: 'Banyak developer menyebut compiler Rust terasa seperti "guru galak yang sabar"—pesan errornya sangat jelas dan sering langsung memberi tahu cara memperbaikinya.',
    },
    {
      title: '0.2 · Cara Membuat & Menjalankan Program Rust Pertamamu',
      body: 'Langkah mudah: (1) Install Rust lewat rustup dan cek di terminal: rustc --version dan cargo --version. (2) Buat proyek baru otomatis dengan: cargo new halo_rust. (3) Masuk folder: cd halo_rust. (4) Jalankan: cargo run (otomatis mengompilasi dan menjalankan src/main.rs).',
      codeLabel: 'Rust · Program Pertamamu (src/main.rs)',
      code: `fn main() {
    println!("Halo Dunia dari Rust!");
}`,
      tip: 'Output di terminal: Halo Dunia dari Rust!',
    },
    {
      title: '0.3 · Arti fn, println!, let & mut',
      body: 'fn adalah singkatan dari function (fungsi), dan fn main() adalah pintu masuk program. Tanda seru pada println! menandakan itu adalah makro (bukan fungsi biasa). Setiap variabel dibuat dengan let dan secara DEFAULT terkunci (tidak bisa diubah)—jika ingin nilainya berubah nanti, wajib tambahkan mut (let mut). Setiap perintah diakhiri titik koma (;).',
      codeLabel: 'Rust · Variabel Tetap vs Boleh Diubah',
      code: `fn main() {
    let nama = "Dina";     // terkunci
    let mut skor = 10;     // boleh diubah karena mut
    skor += 5;
    println!("{nama} punya skor {skor}");
    // Output: Dina punya skor 15
}`,
      tip: 'Cukup taruh nama variabel langsung di dalam kurung kurawal "{nama}" pada println!.',
    },
    {
      title: '0.4 · 3 Error Pertama Pemula di Rust',
      body: '(1) "cannot assign twice to immutable variable" -> kamu mengubah variabel yang lupa diberi mut. (2) "expected `;`" -> ada titik koma yang terlewat. (3) "cannot find function println" -> kamu lupa tanda seru (!) di belakang println!.',
      codeLabel: 'Rust · Membaca Pesan Error Compiler',
      code: `// SALAH: let x = 5; x = 6;
// BENAR:
let mut x = 5;
x = 6;`,
      tip: 'Jangan takut dengan pesan error Rust: baca blok "help:" di bagian bawah—compiler sering sudah menuliskan baris perbaikan persisnya.',
    },
  ],
};
