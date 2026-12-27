import type { LessonCard } from './types';

/**
 * Gelombang Konten D — Pendalaman materi ala W3Schools untuk Java, C, dan C++.
 * Setiap lesson mendapat kartu tambahan berisi anatomi sintaks, referensi API/STL/header,
 * contoh kode utuh + output yang diharapkan, serta kesalahan umum pemula.
 */
export const W3_DEPTH_SYSTEMS_D: Record<string, LessonCard[]> = {
  // =========================================================================
  // Java (jv-1 .. jv-8)
  // =========================================================================
  'jv-1': [
    {
      title: 'Struktur Program Java, Tipe Primitif vs Referensi',
      body: 'Di Java, nama file harus sama persis dengan nama public class di dalamnya (misal Main.java untuk public class Main). Java membedakan 8 tipe primitif (byte, short, int, long, float, double, boolean, char) yang menyimpan nilai langsung dan tipe referensi (String, Array, Object) yang menyimpan alamat objek. Untuk membandingkan isi dua String, selalu pakai .equals()—bukan ==.',
      codeLabel: 'Java · Tipe Data & Perbandingan String Aman',
      code: `public class Main {
    public static void main(String[] args) {
        int umur = 20;
        long populasi = 278_000_000L; // garis bawah agar mudah dibaca
        double ipk = 3.75;
        String a = new String("GoSchool");
        String b = "GoSchool";

        System.out.println(a == b);       // Output: false (beda objek)
        System.out.println(a.equals(b));  // Output: true  (isi sama)
        System.out.printf("Umur: %d, IPK: %.2f, Pop: %d%n", umur, ipk, populasi);
    }
}`,
      tip: 'Kesalahan umum: membagi dua int (5 / 2) menghasilkan 2, bukan 2.5. Ubah salah satunya ke double (5.0 / 2) jika butuh hasil desimal.',
    },
    {
      title: 'Record Modern (Java 16+) untuk Model Data',
      body: 'Saat membuat class yang hanya berfungsi menyimpan data (DTO, entitas nilai), gunakan record alih-alih menulis constructor, getter, equals(), hashCode(), dan toString() secara manual. Record bersifat immutable secara default dan sangat ringkas.',
      codeLabel: 'Java · Record dengan Validasi Compact Constructor',
      code: `public record Siswa(int id, String nama, int nilai) {
    public Siswa {
        if (nilai < 0 || nilai > 100) {
            throw new IllegalArgumentException("Nilai harus 0-100");
        }
    }
}

Siswa s = new Siswa(1, "Raka", 92);
System.out.println(s.nama() + " -> " + s.nilai()); // Output: Raka -> 92`,
      tip: 'Untuk membaca field pada record, panggil s.nama() (tanpa prefiks get).',
    },
  ],
  'jv-2': [
    {
      title: 'Enkapsulasi dengan Modifier Akses & Interface',
      body: 'Java menyediakan empat level akses: private (hanya di dalam class), default/package-private (satu package), protected (satu package & subclass), dan public (di mana saja). Jadikan field class bersifat private agar validasi selalu melewati method/constructor. Gunakan interface sebagai kontrak perilaku—satu class hanya boleh extends satu superclass, tetapi bisa implements banyak interface.',
      codeLabel: 'Java · Kontrak Interface & Implementasi',
      code: `interface Pembayaran {
    void bayar(int nominal);
}

class TransferBank implements Pembayaran {
    private final String nomorRekening;

    public TransferBank(String nomorRekening) {
        this.nomorRekening = nomorRekening;
    }

    @Override
    public void bayar(int nominal) {
        System.out.println("Transfer Rp" + nominal + " ke " + nomorRekening);
    }
}

Pembayaran metode = new TransferBank("123-456");
metode.bayar(50000); // Output: Transfer Rp50000 ke 123-456`,
      tip: 'Biasakan menulis anotasi @Override setiap mengimplementasikan atau menimpa method agar salah ketik nama method langsung ketahuan saat kompilasi.',
    },
    {
      title: 'Polimorfisme & Kode yang Mudah Diuji',
      body: 'Dengan mendeklarasikan tipe variabel sebagai interface (List<String> ls = new ArrayList<>(), bukan ArrayList<String> ls), kode pemanggil tidak terkunci pada satu implementasi tertentu sehingga mudah diganti (misal ke mock saat unit test).',
      codeLabel: 'Java · Program ke Interface, Bukan Implementasi',
      code: `void prosesSemua(java.util.List<Pembayaran> daftar) {
    for (Pembayaran p : daftar) {
        p.bayar(25000);
    }
}`,
      tip: 'Prinsip praktis: tandai field yang tidak seharusnya berubah dengan final supaya status objek tetap konsisten.',
    },
  ],
  'jv-3': [
    {
      title: 'Referensi Collections & Stream API',
      body: 'Tiga koleksi utama Java adalah List (ArrayList: terurut, boleh duplikat), Set (HashSet: unik, cek contains() O(1)), dan Map (HashMap: pasangan key-value). Stream API memungkinkan pemrosesan data deklaratif dengan rantai operasi intermediate (filter, map, sorted) dan terminal (toList, count, reduce). Stream hanya dieksekusi saat operasi terminal dipanggil (lazy).',
      codeLabel: 'Java · Mengolah List dengan Stream',
      code: `import java.util.List;

List<Integer> skor = List.of(55, 80, 92, 68, 85);
List<Integer> bonus = skor.stream()
    .filter(n -> n >= 75)
    .map(n -> n + 5)
    .sorted()
    .toList();

System.out.println(bonus); // Output: [85, 90, 97]`,
      tip: 'List.of(...) menghasilkan list immutable—memanggil .add() pada hasilnya akan melempar UnsupportedOperationException.',
    },
    {
      title: 'Menghindari NullPointerException dengan Optional',
      body: 'Optional<T> menegaskan di level return type bahwa sebuah method mungkin tidak mengembalikan nilai. Gunakan orElse(), orElseGet(), atau orElseThrow() daripada langsung memanggil .get() tanpa pengecekan.',
      codeLabel: 'Java · Optional yang Aman',
      code: `import java.util.Map;
import java.util.Optional;

Map<String, Integer> nilaiMap = Map.of("Raka", 90);
int nilai = Optional.ofNullable(nilaiMap.get("Dina"))
    .orElse(0);

System.out.println(nilai); // Output: 0`,
      tip: 'Jangan memakai Optional sebagai tipe field class atau parameter method—gunakan terutama sebagai return type method pencarian.',
    },
  ],
  'jv-4': [
    {
      title: 'Loop, Enhanced for & Array vs ArrayList',
      body: 'Ukuran array bawaan (int[]) bersifat tetap sejak dibuat dan dibaca via properti .length (tanpa kurung). Sebaliknya, ArrayList bisa membesar otomatis dan dibaca via method .size(). Gunakan enhanced for-each (for (String s : daftar)) saat tidak membutuhkan indeks.',
      codeLabel: 'Java · Perbandingan length vs size()',
      code: `int[] angka = {10, 20, 30};
int total = 0;
for (int n : angka) {
    total += n;
}
System.out.println("Panjang=" + angka.length + ", Total=" + total);
// Output: Panjang=3, Total=60`,
      tip: 'Hati-hati mengubah isi List saat sedang diiterasi memakai for-each—gunakan removeIf(kondisi) atau Iterator agar terhindar dari ConcurrentModificationException.',
    },
    {
      title: 'Checked vs Unchecked Exception & try-with-resources',
      body: 'Checked exception (misal IOException) wajib ditangani dengan try/catch atau dideklarasikan throws. Unchecked exception (RuntimeException seperti IllegalArgumentException) tidak wajib di-catch di signature. Untuk membuka file, koneksi, atau stream, selalu pakai try-with-resources agar .close() dipanggil otomatis meski terjadi error.',
      codeLabel: 'Java · Membaca File Aman dengan try-with-resources',
      code: `import java.io.BufferedReader;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

String bacaBarisPertama(Path path) {
    try (BufferedReader br = Files.newBufferedReader(path)) {
        return br.readLine();
    } catch (IOException e) {
        return "Gagal membaca: " + e.getMessage();
    }
}`,
      tip: 'Jangan menangkap Exception terlalu umum lalu mengosongkan blok catch—catat log atau lempar ulang dengan konteks yang jelas.',
    },
  ],
  'jv-5': [
    {
      title: 'Generics, Bounded Type & Wildcard',
      body: 'Generics memastikan keamanan tipe saat kompilasi tanpa casting manual berisiko ClassCastException. Gunakan bounded type (<T extends Comparable<T>>) bila method membutuhkan kemampuan perbandingan, dan wildcard PECS (Producer Extends, Consumer Super) saat mendesain API library.',
      codeLabel: 'Java · Method Generic Penemukan Nilai Terbesar',
      code: `public static <T extends Comparable<T>> T maksimum(T a, T b) {
    return a.compareTo(b) >= 0 ? a : b;
}

System.out.println(maksimum(12, 25));        // Output: 25
System.out.println(maksimum("Dina", "Raka")); // Output: Raka`,
      tip: 'Ingat batasan type erasure: di Java, generics hanya memakai tipe referensi (List<Integer>, bukan List<int>).',
    },
    {
      title: 'Arsitektur Layered Sederhana (Controller - Service - Repository)',
      body: 'Memisahkan tanggung jawab mencegah satu file membengkak jadi ribuan baris: Controller mengurus validasi input/output HTTP, Service menyimpan aturan bisnis, dan Repository khusus berinteraksi dengan database.',
      codeLabel: 'Java · Pemisahan Service dan Repository',
      code: `interface UserRepo {
    String cariNamaById(int id);
}

class UserService {
    private final UserRepo repo;
    UserService(UserRepo repo) { this.repo = repo; }

    String sapa(int id) {
        String nama = repo.cariNamaById(id);
        return "Halo, " + (nama != null ? nama : "Tamu");
    }
}`,
      tip: 'Dengan Constructor Injection seperti di atas, UserService sangat mudah diuji dengan repository tiruan (stub/mock) tanpa database nyata.',
    },
  ],
  'jv-6': [
    {
      title: 'Abstract Class vs Interface',
      body: 'Pilih abstract class ketika beberapa subclass berbagi state/field bersama atau logika konstruktor inti (relasi "is-a"). Pilih interface untuk mendefinisikan kemampuan/kontrak perilaku yang bisa diterapkan oleh class yang tidak berhubungan (relasi "can-do").',
      codeLabel: 'Java · Abstract Class BentukGeometri',
      code: `abstract class Bentuk {
    protected final String nama;
    protected Bentuk(String nama) { this.nama = nama; }
    abstract double luas();
    void cetak() { System.out.printf("%s: %.1f%n", nama, luas()); }
}

class Persegi extends Bentuk {
    private final double sisi;
    Persegi(double sisi) { super("Persegi"); this.sisi = sisi; }
    @Override double luas() { return sisi * sisi; }
}

new Persegi(4).cetak(); // Output: Persegi: 16.0`,
      tip: 'Abstract class tidak dapat diinstansiasi langsung dengan kata kunci new—ia wajib diturunkan oleh subclass konkret.',
    },
    {
      title: 'Overriding vs Overloading Method',
      body: 'Overriding terjadi di subclass dengan nama, daftar parameter, dan return type sama untuk mengganti perilaku superclass (runtime polymorphism). Overloading terjadi di class yang sama dengan nama method sama tetapi jumlah/tipe parameter berbeda (compile-time).',
      codeLabel: 'Java · Contoh Method Overloading',
      code: `int tambah(int a, int b) { return a + b; }
int tambah(int a, int b, int c) { return a + b + c; }
double tambah(double a, double b) { return a + b; }`,
      tip: 'Mengubah return type saja tanpa mengubah parameter bukan overloading yang sah dan akan ditolak compiler.',
    },
  ],
  'jv-7': [
    {
      title: 'Enum Kaya Perilaku di Java',
      body: 'Enum di Java adalah class penuh: boleh memiliki field, constructor (selalu private), dan method sendiri. Ini membuat logika pemetaan status atau aturan tarif terpusat rapi di satu tempat.',
      codeLabel: 'Java · Enum dengan Field & Method',
      code: `enum Level {
    PEMULA(50), MENENGAH(100), MAHIR(150);

    private final int xpDasar;
    Level(int xpDasar) { this.xpDasar = xpDasar; }
    int xpDasar() { return xpDasar; }
}

System.out.println(Level.MENENGAH.xpDasar()); // Output: 100`,
      tip: 'Di Java 21+, padukan enum dengan switch expression (case PEMULA -> ...) agar compiler memaksa seluruh nilai enum ditangani.',
    },
    {
      title: 'Efisiensi StringBuilder di Dalam Loop',
      body: 'Karena String bersifat immutable, menggabung teks dengan operator + di dalam loop besar (ribuan iterasi) menciptakan banyak objek String sementara di heap. Gunakan StringBuilder untuk merakit teks secara efisien di satu buffer.',
      codeLabel: 'Java · Merakit Teks Cepat dengan StringBuilder',
      code: `StringBuilder sb = new StringBuilder();
for (int i = 1; i <= 5; i++) {
    if (i > 1) sb.append(", ");
    sb.append("Item-").append(i);
}
System.out.println(sb.toString());
// Output: Item-1, Item-2, Item-3, Item-4, Item-5`,
      tip: 'Untuk menggabung daftar string sederhana dengan pemisah tetap, String.join(", ", list) lebih ringkas dan sudah memakai StringBuilder di balik layar.',
    },
  ],
  'jv-8': [
    {
      title: 'Menjalankan Tugas Paralel dengan ExecutorService',
      body: 'Hindari membuat ribuan Thread mentah secara manual (new Thread(...).start()). Gunakan ExecutorService (thread pool) untuk mengatur jumlah thread yang efisien dan memanfaatkan resource CPU secara terkendali. Di Java 19+, ExecutorService mendukung try-with-resources yang otomatis memanggil close().',
      codeLabel: 'Java · Thread Pool & Future',
      code: `import java.util.concurrent.Executors;
import java.util.concurrent.Future;

try (var pool = Executors.newFixedThreadPool(2)) {
    Future<Integer> f1 = pool.submit(() -> 10 + 20);
    Future<Integer> f2 = pool.submit(() -> 30 + 40);
    System.out.println(f1.get() + f2.get()); // Output: 100
}`,
      tip: 'Untuk tugas paralel I/O berskala besar di Java 21+, pertimbangkan Executors.newVirtualThreadPerTaskExecutor() yang sangat ringan.',
    },
    {
      title: 'Menghindari Race Condition (AtomicInteger & ConcurrentHashMap)',
      body: 'Operasi counter++ di multi-thread TIDAK bersifat atomik (baca -> tambah -> tulis bisa saling menimpa). Gunakan kelas thread-safe dari java.util.concurrent seperti AtomicInteger dan ConcurrentHashMap.',
      codeLabel: 'Java · Counter Aman Multi-Thread',
      code: `import java.util.concurrent.atomic.AtomicInteger;

AtomicInteger counter = new AtomicInteger(0);
int hasil = counter.incrementAndGet();
System.out.println(hasil); // Output: 1`,
      tip: 'Selalu panggil shutdown() (atau pakai try-with-resources) agar JVM tidak menggantung menunggu thread pool selesai.',
    },
  ],

  // =========================================================================
  // C (c-1 .. c-8)
  // =========================================================================
  'c-1': [
    {
      title: 'Referensi Format Specifier printf & scanf',
      body: 'Fungsi printf dan scanf membutuhkan penanda tipe (format specifier) yang cocok persis dengan variabelnya: %d untuk int, %ld untuk long, %u untuk unsigned int, %f untuk float/double (%.2f untuk 2 desimal), %c untuk char, %s untuk string (char*), dan %p untuk alamat pointer. Pada scanf, wajib kirim alamat variabel dengan operator & (kecuali array char).',
      codeLabel: 'C · Input & Output Terformat',
      code: `#include <stdio.h>

int main(void) {
    char nama[32] = "Raka";
    int nilai = 90;
    double rata = 88.756;

    printf("Nama: %s | Nilai: %d | Rata: %.2f\\n", nama, nilai, rata);
    // Output: Nama: Raka | Nilai: 90 | Rata: 88.76
    return 0;
}`,
      tip: 'Saat membaca string dengan scanf, batasi panjang agar mencegah buffer overflow: scanf("%31s", nama); (selalu sisakan 1 byte untuk null terminator \\0).',
    },
    {
      title: 'Kompilasi Ketat dengan Flag Peringatan GCC',
      body: 'Bahasa C membiarkan banyak kesalahan logis lolos tanpa peringatan default. Selalu kompilasi memakai gcc -Wall -Wextra -Wpedantic -std=c11 main.c -o app agar compiler membantu menangkap bug tipe, variabel tak terpakai, dan format specifier salah sebelum program dijalankan.',
      codeLabel: 'Terminal · Perintah Kompilasi C Aman',
      code: `gcc -std=c11 -Wall -Wextra -Wpedantic -g main.c -o app
./app`,
      tip: 'Tambahkan -fsanitize=address,undefined saat debugging di Linux/macOS untuk langsung mendeteksi memory leak, out-of-bounds, dan use-after-free.',
    },
  ],
  'c-2': [
    {
      title: 'Anatomi Pointer: Alamat (&) vs Dereference (*)',
      body: 'Pointer adalah variabel yang menyimpan alamat memori variabel lain. Operator & (address-of) mengambil alamat memori, sedangkan * (dereference) membaca atau mengubah nilai di alamat tersebut. Karena C secara default mengirim argumen fungsi secara pass-by-value (salinan), gunakan pointer agar fungsi bisa mengubah nilai variabel asli di pemanggil.',
      codeLabel: 'C · Fungsi Tukar Nilai dengan Pointer',
      code: `#include <stdio.h>

void tukar(int *a, int *b) {
    int temp = *a;
    *a = *b;
    *b = temp;
}

int main(void) {
    int x = 5, y = 12;
    tukar(&x, &y);
    printf("x=%d, y=%d\\n", x, y); // Output: x=12, y=5
    return 0;
}`,
      tip: 'Selalu inisialisasi pointer baru ke NULL (int *p = NULL;) jika belum menunjuk alamat valid, dan cek if (p != NULL) sebelum dereference.',
    },
    {
      title: 'Keyword const pada Pointer',
      body: 'Membaca deklarasi const pointer paling mudah dari kanan ke kiri: const int *p (isi tidak boleh diubah, alamat boleh pindah), int *const p (alamat tetap, isi boleh diubah), dan const int *const p (keduanya terkunci). Biasakan menandai pointer parameter baca-saja dengan const int *.',
      codeLabel: 'C · Pointer Read-Only untuk Parameter',
      code: `int jumlahkan(const int *arr, size_t n) {
    int total = 0;
    for (size_t i = 0; i < n; i++) total += arr[i];
    return total;
}`,
      tip: 'Jangan pernah mengembalikan pointer ke variabel lokal di dalam fungsi karena memori stack-nya langsung hangus begitu fungsi selesai.',
    },
  ],
  'c-3': [
    {
      title: 'Struct, typedef & Akses Member (. vs ->)',
      body: 'Struct mengelompokkan beberapa tipe data berbeda menjadi satu kesatuan. Gunakan operator titik (.) bila mengakses lewat nilai struct langsung, dan operator panah (->) bila mengakses lewat pointer ke struct (p->id sama dengan (*p).id).',
      codeLabel: 'C · Struct dengan typedef & Pointer',
      code: `#include <stdio.h>

typedef struct {
    int id;
    char nama[32];
} Siswa;

void cetak(const Siswa *s) {
    printf("#%d %s\\n", s->id, s->nama);
}

int main(void) {
    Siswa r = {1, "Dina"};
    cetak(&r); // Output: #1 Dina
    return 0;
}`,
      tip: 'Mengirim pointer const Siswa * ke fungsi jauh lebih hemat daripada menyalin seluruh isi struct besar by-value.',
    },
    {
      title: 'Siklus Aman Alokasi Heap (malloc, calloc, free)',
      body: 'Memori yang dialokasikan dengan malloc/calloc/realloc hidup di heap sampai kamu memanggil free(). Wajib cek apakah hasil malloc bernilai NULL (memori habis). Setelah free(p), setel p = NULL untuk mencegah bug dangling pointer (double free atau use-after-free).',
      codeLabel: 'C · Array Dinamis Aman di Heap',
      code: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    size_t n = 4;
    int *arr = calloc(n, sizeof *arr); // otomatis nol & aman ukuran
    if (!arr) return 1;

    arr[0] = 42;
    printf("%d %d\\n", arr[0], arr[1]); // Output: 42 0

    free(arr);
    arr = NULL;
    return 0;
}`,
      tip: 'Menulis sizeof *arr lebih aman daripada sizeof(int) karena tetap benar meski tipe pointer arr suatu hari diubah.',
    },
  ],
  'c-4': [
    {
      title: 'Array, String Null-Terminated & sizeof',
      body: 'Di C, tidak ada tipe string khusus—string adalah array char yang diakhiri karakter null (\\0). Panjang array lokal dapat dihitung dengan sizeof(arr) / sizeof(arr[0]), tetapi trik ini TIDAK berlaku di dalam parameter fungsi karena array otomatis meluruh (decay) menjadi pointer. Selalu kirim panjang array sebagai parameter terpisah.',
      codeLabel: 'C · Menghitung Panjang Array dengan Aman',
      code: `#include <stdio.h>

void cetak_arr(const int arr[], size_t len) {
    for (size_t i = 0; i < len; i++) {
        printf("%d ", arr[i]);
    }
    puts("");
}

int main(void) {
    int data[] = {3, 6, 9};
    size_t len = sizeof(data) / sizeof(data[0]);
    cetak_arr(data, len); // Output: 3 6 9
    return 0;
}`,
      tip: 'Pastikan selalu menyediakan ruang +1 byte pada char[] untuk karakter penutup \\0.',
    },
    {
      title: 'Rekursi: Base Case Wajib & Risiko Stack Overflow',
      body: 'Setiap fungsi rekursif wajib memiliki base case (kondisi berhenti) dan langkah yang mendekati base case. Rekursi yang terlalu dalam dapat menghabiskan memori stack (stack overflow)—untuk loop sederhana seperti faktorial atau fibonacci besar, versi iteratif lebih aman dan hemat memori.',
      codeLabel: 'C · Faktorial Rekursif',
      code: `unsigned long long faktorial(unsigned int n) {
    if (n <= 1) return 1;        // base case
    return n * faktorial(n - 1); // recursive step
}
// faktorial(5) == 120`,
      tip: 'Waspadai integer overflow: tipe int 32-bit hanya menampung faktorial sampai 12!, setelah itu nilainya meluap.',
    },
  ],
  'c-5': [
    {
      title: 'Operasi File I/O Standar (fopen, fgets, fclose)',
      body: 'Selalu periksa apakah fopen() mengembalikan NULL sebelum membaca/menulis file. Gunakan fgets() untuk membaca baris secara aman dengan batas ukuran buffer (hindari gets() yang sudah dihapus karena rawan buffer overflow), lalu selalu tutup file dengan fclose().',
      codeLabel: 'C · Membaca File Teks Baris per Baris',
      code: `#include <stdio.h>

int main(void) {
    FILE *fp = fopen("catatan.txt", "r");
    if (!fp) {
        perror("Gagal membuka file");
        return 1;
    }
    char baris[256];
    while (fgets(baris, sizeof baris, fp)) {
        printf("%s", baris);
    }
    fclose(fp);
    return 0;
}`,
      tip: 'Gunakan mode "rb"/"wb" saat membaca atau menulis file biner (gambar, audio) agar sistem operasi Windows tidak mengubah byte \\n menjadi \\r\\n.',
    },
    {
      title: 'Preprocessor (#define, Header Guard & Jebakan Makro)',
      body: 'Directive #include menyalin isi header, sedangkan #define mengganti teks sebelum kompilasi. Bungkus selalu isi file header (.h) dengan header guard (#ifndef/#define/#endif) agar tidak terjadi error redefinition. Pada makro fungsi, bungkus setiap parameter dan seluruh ekspresi dengan tanda kurung agar prioritas operator tidak kacau.',
      codeLabel: 'C · Header Guard & Makro Aman',
      code: `#ifndef MATH_UTIL_H
#define MATH_UTIL_H

#define KUADRAT(x) ((x) * (x))

#endif
// KUADRAT(2 + 3) menjadi ((2 + 3) * (2 + 3)) == 25`,
      tip: 'Tanpa kurung ekstra, KUADRAT(2 + 3) akan diekspan menjadi 2 + 3 * 2 + 3 == 11 (bug klasik makro!).',
    },
  ],
  'c-6': [
    {
      title: 'Enum & Operator Bitwise Dasar',
      body: 'Enum memberi nama bermakna pada konstanta integer sehingga kode jauh lebih terbaca. Operator bitwise bekerja langsung di level bit biner: & (AND, cek flag), | (OR, nyalakan flag), ^ (XOR, balik bit), ~ (NOT), << (geser kiri/kali 2), dan >> (geser kanan/bagi 2).',
      codeLabel: 'C · Bit Flag untuk Izin Akses',
      code: `#include <stdio.h>

enum Izin {
    BACA  = 1 << 0, // 001 (1)
    TULIS = 1 << 1, // 010 (2)
    HAPUS = 1 << 2  // 100 (4)
};

int main(void) {
    int user = BACA | TULIS; // 011 (3)
    printf("Bisa baca? %d\\n", (user & BACA) != 0);   // Output: 1
    printf("Bisa hapus? %d\\n", (user & HAPUS) != 0); // Output: 0
    return 0;
}`,
      tip: 'Gunakan tipe unsigned saat melakukan manipulasi bit agar terhindar dari perilaku ambigu sign bit pada operasi shift.',
    },
    {
      title: 'Switch Case & Bahaya Lupa break',
      body: 'Dalam C, switch secara default meneruskan eksekusi ke case di bawahnya (fall-through) bila tidak diakhiri break. Selalu sertakan default untuk menangani nilai tak terduga.',
      codeLabel: 'C · Switch Case Bersih',
      code: `switch (kode) {
    case 1: puts("Mulai"); break;
    case 2: puts("Simpan"); break;
    default: puts("Pilihan tidak valid"); break;
}`,
      tip: 'Jika memang sengaja menggabung dua case tanpa break (misal case 1: case 2:), beri komentar /* fallthrough */ agar rekan tim tahu itu disengaja.',
    },
  ],
  'c-7': [
    {
      title: 'Pointer Arithmetic (Menghitung dalam Satuan Tipe)',
      body: 'Saat kamu menulis p + 1 pada int *p, alamat memori tidak bertambah 1 byte melainkan bertambah sizeof(int) byte (umumnya 4 byte). Oleh karena itu, *(arr + i) identik dengan arr[i].',
      codeLabel: 'C · Traversal Array dengan Pointer',
      code: `#include <stdio.h>

int main(void) {
    int v[] = {10, 20, 30};
    for (int *p = v; p < v + 3; p++) {
        printf("%d ", *p);
    }
    // Output: 10 20 30
    return 0;
}`,
      tip: 'Dilarang melakukan dereference pada pointer p == v + 3 (one-past-the-end)—ia hanya sah untuk perbandingan batas loop.',
    },
    {
      title: 'Function Pointer untuk Callback Dinamis',
      body: 'Function pointer menyimpan alamat sebuah fungsi sehingga kita dapat mengirim fungsi sebagai argumen (seperti komparator pada qsort standar C).',
      codeLabel: 'C · Typedef Function Pointer',
      code: `#include <stdio.h>

typedef int (*Operasi)(int, int);

int tambah(int a, int b) { return a + b; }
int kali(int a, int b)   { return a * b; }

int jalankan(Operasi op, int x, int y) {
    return op(x, y);
}

int main(void) {
    printf("%d %d\\n", jalankan(tambah, 3, 4), jalankan(kali, 3, 4));
    // Output: 7 12
    return 0;
}`,
      tip: 'Menggunakan typedef untuk function pointer membuat sintaksnya jauh lebih mudah dibaca daripada menulis int (*op)(int, int) di setiap parameter.',
    },
  ],
  'c-8': [
    {
      title: 'Daftar Undefined Behavior (UB) Paling Berbahaya di C',
      body: 'Undefined Behavior berarti standar C tidak menjamin hasil apa pun—program bisa tampak berjalan baik di laptopmu lalu crash di server atau dieksploitasi penyerang. Penyebab paling umum: membaca di luar batas array, memakai variabel lokal belum diinisialisasi, dereference NULL/dangling pointer, double free, signed integer overflow, dan pembagian dengan nol.',
      codeLabel: 'C · Pencegahan Buffer Overflow dengan snprintf',
      code: `#include <stdio.h>

int main(void) {
    char buf[16];
    snprintf(buf, sizeof buf, "Halo %s", "GoSchool Indonesia");
    printf("%s\\n", buf); // Output terpotong aman: Halo GoSchool I
    return 0;
}`,
      tip: 'Selalu ganti fungsi tak terbatas seperti strcpy/sprintf/gets dengan padanan berbatas ukuran (snprintf, strncpy + null-terminate, fgets).',
    },
    {
      title: 'Deteksi Bug Memori Otomatis dengan Sanitizer',
      body: 'Menebak lokasi bug memori secara manual sangat melelahkan. Gunakan AddressSanitizer (ASan) dan UndefinedBehaviorSanitizer (UBSan) saat testing agar program langsung melaporkan baris pasti terjadinya leak atau akses memori ilegal.',
      codeLabel: 'Terminal · Build dengan ASan & UBSan',
      code: `gcc -std=c11 -g -O1 -fsanitize=address,undefined main.c -o app_debug
./app_debug`,
      tip: 'Gunakan build sanitizer selama pengembangan dan CI testing, lalu kompilasi versi rilis dengan -O2 tanpa sanitizer.',
    },
  ],

  // =========================================================================
  // C++ (cpp-1 .. cpp-8)
  // =========================================================================
  'cpp-1': [
    {
      title: 'I/O Modern C++ & Pass by Const Reference',
      body: 'Gunakan std::cout dan std::cin untuk I/O bertipe aman, serta "\\n" daripada std::endl di dalam loop karena std::endl memaksa flush buffer setiap baris (lambat). Untuk mengirim objek besar seperti std::string atau std::vector ke fungsi tanpa menyalin memori, gunakan const T& (const reference).',
      codeLabel: 'C++ · Fungsi dengan Const Reference',
      code: `#include <iostream>
#include <string>

void sapa(const std::string& nama) {
    std::cout << "Halo, " << nama << "\\n";
}

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    sapa("Raka"); // Output: Halo, Raka
}`,
      tip: 'Hindari menulis "using namespace std;" di file header (.hpp/.h) karena dapat memicu bentrok nama di seluruh file yang meng-include header tersebut.',
    },
    {
      title: 'Inisialisasi Brace {} untuk Mencegah Narrowing',
      body: 'Uniform initialization memakai kurung kurawal (int x{10};) mencegah bug penyempitan tipe diam-diam (misal int x{3.14}; langsung ditolak compiler, berbeda dengan int x = 3.14; yang diam-diam memotong menjadi 3).',
      codeLabel: 'C++ · Brace Initialization',
      code: `int skor{95};
double rata{88.5};
// int salah{3.14}; // Error compile-time: narrowing conversion!`,
      tip: 'Selalu inisialisasi variabel lokal sejak dibuat agar tidak pernah membaca nilai sampah memori.',
    },
  ],
  'cpp-2': [
    {
      title: 'STL Vector, Sort & Associative Map',
      body: 'std::vector<T> adalah array dinamis standar C++ (selalu utamakan dibanding raw array atau new[]). Gunakan reserve(n) bila perkiraan ukuran sudah diketahui untuk menghindari realokasi berulang. Untuk lookup key-value cepat rata-rata O(1), pilih std::unordered_map; bila perlu key selalu terurut, pilih std::map (O(log n)).',
      codeLabel: 'C++ · Vector, Sort & unordered_map',
      code: `#include <algorithm>
#include <iostream>
#include <string>
#include <unordered_map>
#include <vector>

int main() {
    std::vector<int> angka{30, 10, 20};
    angka.push_back(40);
    std::sort(angka.begin(), angka.end()); // 10, 20, 30, 40

    std::unordered_map<std::string, int> nilai{{"Raka", 90}, {"Dina", 95}};
    if (auto it = nilai.find("Raka"); it != nilai.end()) {
        std::cout << it->first << ": " << it->second << "\\n";
    }
    // Output: Raka: 90
}`,
      tip: 'Waspadai operator[] pada map: membaca nilai["Budi"] otomatis menyisipkan key "Budi" bernilai 0 jika belum ada! Gunakan .find() atau .at() saat hanya membaca.',
    },
    {
      title: 'Iterasi Efisien dengan Range-Based For',
      body: 'Saat mengiterasi container tanpa mengubah elemennya, gunakan for (const auto& x : v) agar tidak menyalin setiap elemen. Bila ingin mengubah elemen di tempat, gunakan for (auto& x : v).',
      codeLabel: 'C++ · Range-Based For Tanpa Copy',
      code: `for (const auto& x : angka) {
    std::cout << x << ' ';
}
// Output: 10 20 30 40`,
      tip: 'Untuk tipe kecil seperti int/double/char, cukup tulis for (auto x : v).',
    },
  ],
  'cpp-3': [
    {
      title: 'Prinsip RAII & Smart Pointer (unique_ptr vs shared_ptr)',
      body: 'RAII (Resource Acquisition Is Initialization) mengikat masa hidup resource (memori, file, mutex) ke masa hidup objek stack sehingga otomatis dibersihkan di destructor meski terjadi exception. Di C++ modern, hindari new/delete mentah: gunakan std::make_unique<T>() untuk kepemilikan tunggal (default terbaik) dan std::make_shared<T>() hanya jika resource benar-benar dibagi beberapa pemilik.',
      codeLabel: 'C++ · unique_ptr Otomatis Bebas Memori',
      code: `#include <iostream>
#include <memory>
#include <string>

struct Buku {
    std::string judul;
};

int main() {
    auto b = std::make_unique<Buku>(Buku{"C++ Modern"});
    std::cout << b->judul << "\\n"; // Output: C++ Modern
    // Memori otomatis dilepas saat b keluar scope — tanpa delete!
}`,
      tip: 'Jika dua objek saling memegang std::shared_ptr satu sama lain, memori tidak akan pernah terbebas (reference cycle)—putus siklus dengan std::weak_ptr.',
    },
    {
      title: 'Move Semantics (std::move) untuk Ownership Transfer',
      body: 'std::unique_ptr tidak dapat disalin, tetapi bisa dipindahkan kepemilikannya memakai std::move(p). Setelah dipindahkan, pointer asal otomatis bernilai nullptr.',
      codeLabel: 'C++ · Memindahkan unique_ptr',
      code: `auto a = std::make_unique<int>(42);
auto b = std::move(a); // sekarang b pemilik tunggal; a == nullptr`,
      tip: 'Jangan mengakses kembali isi objek yang sudah di-std::move selain memberi nilai baru atau membiarkannya dihancurkan.',
    },
  ],
  'cpp-4': [
    {
      title: 'Class, Member Initializer List & const Method',
      body: 'Di constructor C++, selalu inisialisasi member memakai initializer list (Nama(int x) : x_{x} {}) daripada mengisinya di dalam badan constructor agar lebih efisien dan bisa menginisialisasi field const/referensi. Tandai getter dan method yang tidak mengubah state objek dengan kata kunci const.',
      codeLabel: 'C++ · Class Rapi dengan Initializer List',
      code: `#include <iostream>
#include <string>

class Rekening {
    std::string pemilik_;
    int saldo_;
public:
    Rekening(std::string pemilik, int saldo)
        : pemilik_{std::move(pemilik)}, saldo_{saldo} {}

    int saldo() const { return saldo_; }
    const std::string& pemilik() const { return pemilik_; }
};

int main() {
    const Rekening r{"Sari", 150000};
    std::cout << r.pemilik() << ": " << r.saldo() << "\\n";
    // Output: Sari: 150000
}`,
      tip: 'Perbedaan class vs struct di C++: default akses member class adalah private, sedangkan struct adalah public.',
    },
    {
      title: 'Rule of Zero (Andalkan Container & Smart Pointer)',
      body: 'Selama class hanya menyimpan tipe STL (std::string, std::vector, std::unique_ptr), kamu tidak perlu menulis destructor, copy/move constructor, atau assignment operator manual—compiler membuatnya dengan benar secara otomatis.',
      codeLabel: 'C++ · Rule of Zero',
      code: `struct Kelas {
    std::string nama;
    std::vector<std::string> siswa;
    // Tidak perlu destructor manual!
};`,
      tip: 'Rule of Zero membuat kode lebih aman, bebas memory leak, dan lebih mudah dirawat.',
    },
  ],
  'cpp-5': [
    {
      title: 'Anatomi Lambda Expression ([capture](params){ body })',
      body: 'Lambda adalah fungsi anonim ringkas untuk callback dan algoritma STL. Capture list menentukan variabel luar yang dipakai: [] (kosong), [=] (salin by value), [&] (pinjam by reference), atau spesifik seperti [batas] / [&hitung]. Hindari mengembalikan lambda yang menangkap variabel lokal dengan [&] karena memicu dangling reference.',
      codeLabel: 'C++ · Algoritma STL dengan Lambda',
      code: `#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> v{5, 12, 8, 20, 3};
    int batas = 10;

    auto jumlah = std::count_if(v.begin(), v.end(), [batas](int x) {
        return x >= batas;
    });
    std::cout << "Jumlah >= 10: " << jumlah << "\\n"; // Output: Jumlah >= 10: 2
}`,
      tip: 'Untuk menghapus elemen yang memenuhi kondisi dari vector, gunakan idiom std::erase_if(v, predikat) (C++20).',
    },
    {
      title: 'Sort Kustom & Transformasi dengan std::transform',
      body: 'Kombinasikan lambda dengan std::sort untuk mengurutkan struct berdasarkan field tertentu tanpa menulis fungsi pembanding terpisah.',
      codeLabel: 'C++ · Sort Descending',
      code: `std::sort(v.begin(), v.end(), [](int a, int b) {
    return a > b; // strict weak ordering: gunakan > atau <, BUKAN >= atau <=
});`,
      tip: 'Komparator std::sort wajib bersifat strict weak ordering: mengembalikan false saat dua elemen sama (a == b).',
    },
  ],
  'cpp-6': [
    {
      title: 'std::string vs std::string_view (Zero-Copy Read)',
      body: 'std::string memiliki dan mengelola buffer teksnya sendiri di heap/SSO. std::string_view (C++17) hanyalah pandangan read-only (pointer + panjang) tanpa alokasi memori tambahan—ideal untuk parameter fungsi yang hanya membaca teks.',
      codeLabel: 'C++17 · Parameter Read-Only dengan string_view',
      code: `#include <iostream>
#include <string_view>

void cetak_header(std::string_view judul) {
    std::cout << "[" << judul << "]\\n";
}

int main() {
    cetak_header("GoSchool"); // tidak ada alokasi std::string!
    // Output: [GoSchool]
}`,
      tip: 'Jangan pernah mengembalikan std::string_view yang menunjuk ke std::string lokal yang segera hancur saat fungsi berakhir.',
    },
    {
      title: 'Operasi Substring & Pengecekan Aman',
      body: 'Gunakan .starts_with() dan .ends_with() di C++20 untuk mengecek prefiks/sufiks teks secara bersih dan mudah dibaca dibanding mencari posisi manual dengan .find().',
      codeLabel: 'C++20 · starts_with & contains',
      code: `std::string_view file = "laporan.pdf";
bool isPdf = file.ends_with(".pdf"); // true`,
      tip: 'Ingat bahwa std::string_view tidak dijamin memiliki null-terminator (\\0), jadi jangan dioper langsung ke fungsi C yang mengharapkan c_str().',
    },
  ],
  'cpp-7': [
    {
      title: 'std::optional untuk Nilai yang Mungkin Kosong',
      body: 'Daripada mengembalikan nilai ajaib seperti -1 atau "" saat pencarian gagal, gunakan std::optional<T> (C++17). Cek dengan if (hasil) lalu baca dengan *hasil, atau pakai hasil.value_or(default).',
      codeLabel: 'C++17 · Pencarian Aman dengan std::optional',
      code: `#include <iostream>
#include <optional>
#include <vector>

std::optional<int> cari_genap_pertama(const std::vector<int>& v) {
    for (int x : v) {
        if (x % 2 == 0) return x;
    }
    return std::nullopt;
}

int main() {
    auto res = cari_genap_pertama({3, 7, 8, 9});
    std::cout << res.value_or(-1) << "\\n"; // Output: 8
}`,
      tip: 'Memanggil *res pada std::optional kosong adalah Undefined Behavior; gunakan .value_or(...) atau cek if (res) lebih dulu.',
    },
    {
      title: 'Structured Binding untuk Tuple, Pair & Map',
      body: 'Structured binding (auto [a, b] = ...) membuat iterasi map atau pembongkaran struct/pair jauh lebih bersih daripada menulis it->first dan it->second.',
      codeLabel: 'C++17 · Structured Binding pada Map',
      code: `for (const auto& [nama, skor] : nilai) {
    std::cout << nama << " => " << skor << "\\n";
}`,
      tip: 'Selalu gunakan const auto& [k, v] untuk menghindari penyalinan key/value di setiap iterasi.',
    },
  ],
  'cpp-8': [
    {
      title: 'Function Template & Concepts (C++20)',
      body: 'Template memungkinkan satu fungsi bekerja untuk banyak tipe data sekaligus tanpa duplikasi. Di C++20, Concepts (requires) membatasi tipe yang diterima sehingga pesan error compiler jauh lebih singkat, manusiawi, dan mudah dipahami.',
      codeLabel: 'C++20 · Template Dibatasi Concept',
      code: `#include <concepts>
#include <iostream>

template <typename T>
requires std::integral<T> || std::floating_point<T>
T kuadrat(T x) {
    return x * x;
}

int main() {
    std::cout << kuadrat(5) << " " << kuadrat(2.5) << "\\n";
    // Output: 25 6.25
}`,
      tip: 'Sintaks ringkas C++20 bahkan membolehkan std::integral auto x langsung di parameter fungsi (abbreviated function template).',
    },
    {
      title: 'Kapan Menggunakan Template vs Polymorphism Virtual',
      body: 'Template bekerja di waktu kompilasi (static polymorphism, zero overhead runtime, cocok untuk utilitas dan container). Method virtual bekerja di waktu runtime (dynamic polymorphism, cocok ketika tipe objek baru diketahui saat program berjalan).',
      codeLabel: 'C++ · Pilihan Cepat',
      code: `// Static (cepat, tipe diketahui saat compile): template<typename T>
// Dynamic (fleksibel saat runtime): class Shape { virtual double area() const = 0; };`,
      tip: 'Mulai dengan kode konkret sederhana terlebih dahulu; ekstrak menjadi template hanya saat logika yang persis sama dipakai oleh 2+ tipe berbeda.',
    },
  ],
};
