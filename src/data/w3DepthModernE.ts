import type { LessonCard } from './types';

/**
 * Gelombang Konten E — Pendalaman materi ala W3Schools untuk C#, Go, dan Rust.
 * Setiap lesson mendapat kartu tambahan berisi anatomi sintaks, referensi API/trait/package,
 * contoh kode utuh + output yang diharapkan, serta kesalahan umum pemula.
 */
export const W3_DEPTH_MODERN_E: Record<string, LessonCard[]> = {
  // =========================================================================
  // C# (cs-1 .. cs-8)
  // =========================================================================
  'cs-1': [
    {
      title: 'Sintaks C# Modern, Auto-Property & Nullable Reference',
      body: 'C# modern (.NET 8+) mendukung top-level statements (tidak wajib menulis class Program/Main boilerplate untuk skrip kecil), string interpolation ($"Halo {nama}"), dan nullable reference types (string? menandakan boleh null, sedangkan string biasa tidak). Gunakan auto-property { get; init; } untuk nilai yang hanya boleh diisi saat objek dibuat.',
      codeLabel: 'C# · Class, Auto-Property & Interpolasi',
      code: `public class Siswa
{
    public required string Nama { get; init; }
    public int Nilai { get; private set; }

    public void SetNilai(int n)
    {
        if (n is < 0 or > 100)
            throw new ArgumentOutOfRangeException(nameof(n));
        Nilai = n;
    }
}

var s = new Siswa { Nama = "Raka" };
s.SetNilai(90);
Console.WriteLine($"{s.Nama}: {s.Nilai}"); // Output: Raka: 90`,
      tip: 'Padukan null-conditional (?.) dan null-coalescing (??) untuk fallback aman: string kota = user?.Kota ?? "Surabaya";.',
    },
    {
      title: 'var vs Tipe Eksplisit & Konvensi Penamaan .NET',
      body: 'Kata kunci var tetap strongly-typed (tipe ditentukan saat kompilasi, bukan dynamic). Konvensi resmi .NET: PascalCase untuk class, method, dan property publik; camelCase untuk variabel lokal dan parameter; _camelCase untuk field private.',
      codeLabel: 'C# · Perbandingan Tipe Eksplisit & var',
      code: `var total = 150000;          // compiler tahu bertipe int
decimal harga = 19900.50m;   // gunakan decimal (akhiran m) untuk uang!
Console.WriteLine($"{total} | {harga}");`,
      tip: 'Untuk perhitungan uang/finansial, selalu gunakan decimal—jangan float atau double—agar bebas error pembulatan biner.',
    },
  ],
  'cs-2': [
    {
      title: 'Method LINQ Utama (Where, Select, OrderBy, GroupBy)',
      body: 'LINQ (Language Integrated Query) mengolah List, Array, maupun query database secara deklaratif. Ingat bahwa Where/Select bersifat deferred execution (lazy): query baru dieksekusi saat kamu mengiterasinya dengan foreach atau memanggil .ToList(), .Count(), atau .FirstOrDefault().',
      codeLabel: 'C# · Pipeline LINQ Lengkap',
      code: `var skor = new List<int> { 55, 80, 92, 68, 85, 92 };

var hasil = skor
    .Where(n => n >= 75)
    .Distinct()
    .OrderByDescending(n => n)
    .Select(n => $"Nilai: {n}")
    .ToList();

Console.WriteLine(string.Join(" | ", hasil));
// Output: Nilai: 92 | Nilai: 85 | Nilai: 80`,
      tip: 'Gunakan FirstOrDefault() saat data bisa kosong—First() akan melempar InvalidOperationException bila tidak ada elemen yang cocok.',
    },
    {
      title: 'Any() vs Count() > 0 & Agregasi Aman',
      body: 'Untuk sekadar mengecek apakah sebuah koleksi berisi minimal satu elemen cocok, selalu pilih .Any(predikat) daripada .Count() > 0 karena Any() berhenti begitu menemukan elemen pertama.',
      codeLabel: 'C# · Cek Cepat dengan Any & Sum',
      code: `bool adaA = skor.Any(n => n >= 90);
double rata = skor.Average();
Console.WriteLine($"Ada >=90: {adaA}, Rata: {rata:F1}");`,
      tip: 'Pada query LINQ ke database (EF Core), menaruh .ToList() terlalu awal akan menarik seluruh tabel ke RAM sebelum difilter—selalu lakukan Where() sebelum ToList().',
    },
  ],
  'cs-3': [
    {
      title: 'Pola async/await, Task.WhenAll & CancellationToken',
      body: 'Gunakan async Task untuk method asinkron (hindari async void kecuali untuk event handler UI karena exception-nya sulit ditangkap). Jika dua operasi I/O tidak saling bergantung, jalankan paralel memakai Task.WhenAll(). Selalu terima CancellationToken agar request HTTP yang dibatalkan pengguna juga menghentikan kerja server.',
      codeLabel: 'C# · Eksekusi Paralel dengan Task.WhenAll',
      code: `async Task<string> AmbilAsync(string nama, CancellationToken ct)
{
    await Task.Delay(100, ct);
    return $"Data {nama}";
}

var t1 = AmbilAsync("Profil", CancellationToken.None);
var t2 = AmbilAsync("Nilai", CancellationToken.None);
var hasil = await Task.WhenAll(t1, t2);
Console.WriteLine(string.Join(", ", hasil));
// Output: Data Profil, Data Nilai`,
      tip: 'Jangan memanggil .Result atau .Wait() pada Task di aplikasi ASP.NET/UI karena berisiko deadlock dan menghabiskan thread pool.',
    },
    {
      title: 'Task<T> vs ValueTask<T>',
      body: 'Task<T> adalah pilihan default untuk hampir semua kode asinkron. ValueTask<T> hanya perlu dipakai di jalur kode sangat panas (high-throughput) yang hasilnya sering sudah tersedia secara sinkron dari cache.',
      codeLabel: 'C# · Contoh Try-Catch Asinkron',
      code: `try
{
    var data = await AmbilAsync("Kuis", CancellationToken.None);
    Console.WriteLine(data);
}
catch (OperationCanceledException)
{
    Console.WriteLine("Operasi dibatalkan.");
}`,
      tip: 'Beri akhiran Async pada nama method asinkron (misal GetUserAsync) sesuai konvensi .NET.',
    },
  ],
  'cs-4': [
    {
      title: 'Record Class vs Record Struct & Non-Destructive Mutation',
      body: 'record otomatis menghasilkan perbandingan berdasarkan nilai (value-based equality) bukan referensi memori, ToString() yang rapi, dan mendukung ekspresi "with" untuk membuat salinan baru dengan sebagian properti diubah tanpa memodifikasi objek asli.',
      codeLabel: 'C# · Record & Ekspresi with',
      code: `public record Produk(int Id, string Nama, int Harga);

var p1 = new Produk(1, "Buku C#", 75000);
var p2 = p1 with { Harga = 65000 };

Console.WriteLine(p1 == p2); // Output: False
Console.WriteLine(p2);       // Output: Produk { Id = 1, Nama = Buku C#, Harga = 65000 }`,
      tip: 'Pilih record untuk DTO, API response, dan state immutable; pilih class biasa untuk entitas EF Core yang melacak perubahan properti.',
    },
    {
      title: 'Pattern Matching Modern dengan Switch Expression',
      body: 'Switch expression C# jauh lebih ringkas dan aman daripada switch-case klasik karena mendukung relational pattern (< 60, >= 85), type pattern (int n), tuple pattern, dan guard (when).',
      codeLabel: 'C# · Penilaian dengan Switch Expression',
      code: `string Grade(int nilai) => nilai switch
{
    >= 90 => "A",
    >= 80 => "B",
    >= 70 => "C",
    _ => "D"
};

Console.WriteLine(Grade(86)); // Output: B`,
      tip: 'Tanda garis bawah (_) berperan sebagai cabang default (discard pattern) dan membantu compiler memastikan semua kemungkinan sudah tertangani.',
    },
  ],
  'cs-5': [
    {
      title: 'Dependency Injection Lifetime di ASP.NET Core',
      body: 'Container DI bawaan ASP.NET Core memiliki 3 masa hidup (lifetime): AddSingleton (satu instance sepanjang umur aplikasi—cocok untuk cache/config), AddScoped (satu instance per HTTP request—cocok untuk DbContext & Repository), dan AddTransient (instance baru setiap diminta—cocok untuk helper ringan stateless).',
      codeLabel: 'C# · Registrasi DI & Minimal API',
      code: `var builder = WebApplication.CreateBuilder(args);
builder.Services.AddScoped<ISiswaService, SiswaService>();

var app = builder.Build();
app.MapGet("/api/siswa/{id:int}", async (int id, ISiswaService svc) =>
{
    var siswa = await svc.CariAsync(id);
    return siswa is null ? Results.NotFound() : Results.Ok(siswa);
});
app.Run();`,
      tip: 'Jangan pernah meng-inject service Scoped (seperti DbContext) ke dalam service Singleton (captive dependency bug).',
    },
    {
      title: 'Mengembalikan HTTP Status Code yang Tepat',
      body: 'Pada Minimal API atau Controller, gunakan Results.Ok(data) (200), Results.Created(url, data) (201), Results.BadRequest(err) (400), Results.Unauthorized() (401), dan Results.NotFound() (404) agar kontrak API jelas bagi frontend.',
      codeLabel: 'C# · Validasi Cepat di Endpoint',
      code: `app.MapPost("/api/kelas", (BuatKelasDto dto) =>
{
    if (string.IsNullOrWhiteSpace(dto.Nama))
        return Results.BadRequest(new { error = "Nama wajib diisi." });
    return Results.Created("/api/kelas/1", new { id = 1, dto.Nama });
});`,
      tip: 'Gunakan route constraint seperti {id:int} agar URL non-angka langsung ditolak sebagai 404 tanpa melempar exception parsing.',
    },
  ],
  'cs-6': [
    {
      title: 'List<T>, Dictionary<K, V> & TryGetValue()',
      body: 'List<T> adalah koleksi dinamis utama di C#. Untuk lookup key-value cepat, selalu gunakan TryGetValue(key, out var val) daripada langsung mengakses dict[key] yang melempar KeyNotFoundException jika key belum ada.',
      codeLabel: 'C# · Akses Aman Dictionary',
      code: `var nilai = new Dictionary<string, int>(StringComparer.OrdinalIgnoreCase)
{
    ["Raka"] = 90,
    ["Dina"] = 95,
};

var skor = nilai.TryGetValue("raka", out var v) ? v : 0;
Console.WriteLine(skor); // Output: 90`,
      tip: 'Oper StringComparer.OrdinalIgnoreCase ke constructor Dictionary bila key harus dicari tanpa membedakan huruf besar/kecil.',
    },
    {
      title: 'Method String & StringBuilder',
      body: 'Gunakan Trim(), Split(), string.Join(), Replace(), serta StartsWith()/EndsWith() dengan StringComparison.OrdinalIgnoreCase. Untuk merakit string di dalam loop besar, gunakan System.Text.StringBuilder agar tidak boros alokasi heap.',
      codeLabel: 'C# · Manipulasi String Bersih',
      code: `string mentah = "  belajar c#, sql, go  ";
var items = mentah.Trim().Split(',', StringSplitOptions.RemoveEmptyEntries)
    .Select(s => s.Trim().ToUpperInvariant());
Console.WriteLine(string.Join(" | ", items));
// Output: BELAJAR C# | SQL | GO`,
      tip: 'string.IsNullOrWhiteSpace(s) sekaligus mengecek null, string kosong "", maupun spasi saja "   ".',
    },
  ],
  'cs-7': [
    {
      title: 'Interface, Abstract Class & Prinsip SOLID',
      body: 'Ringkasan SOLID praktis di C#: S (Single Responsibility — 1 class 1 alasan berubah), O (Open/Closed — perluas lewat interface tanpa membongkar kode stabil), L (Liskov — subclass harus bisa menggantikan superclass tanpa kejutan), I (Interface Segregation — pecah interface gemuk jadi kecil-kecil), D (Dependency Inversion — bergantung pada abstraksi/interface, bukan concrete class).',
      codeLabel: 'C# · Dependency Inversion dengan Interface',
      code: `public interface INotifier
{
    void Kirim(string tujuan, string pesan);
}

public class PengingatService(INotifier notifier) // primary constructor C# 12
{
    public void Ingatkan(string email) => notifier.Kirim(email, "Waktunya belajar!");
}`,
      tip: 'Primary constructor (class Nama(IDep dep)) memangkas boilerplate deklarasi field & constructor manual di C# 12+.',
    },
    {
      title: 'Sealed Class untuk Keamanan & Performa',
      body: 'Tandai class konkret yang memang tidak dirancang untuk diwarisi dengan kata kunci sealed. Ini mencegah pewarisan tak sengaja sekaligus membantu JIT compiler .NET melakukan optimasi devirtualization.',
      codeLabel: 'C# · Class Sealed',
      code: `public sealed class EmailNotifier : INotifier
{
    public void Kirim(string tujuan, string pesan) =>
        Console.WriteLine($"Ke {tujuan}: {pesan}");
}`,
      tip: 'Pilih komposisi + interface dibanding rantai inheritance dalam lebih dari 2 level.',
    },
  ],
  'cs-8': [
    {
      title: 'EF Core: AsNoTracking() untuk Query Baca Saja',
      body: 'Secara default, Entity Framework Core menyimpan snapshot setiap baris yang dibaca di Change Tracker untuk mendeteksi perubahan saat SaveChangesAsync(). Pada endpoint GET/baca saja, selalu tambahkan .AsNoTracking() agar query jauh lebih cepat dan hemat memori.',
      codeLabel: 'C# · Query EF Core Cepat & Aman',
      code: `var daftar = await db.Siswa
    .AsNoTracking()
    .Where(s => s.Aktif)
    .OrderByDescending(s => s.Nilai)
    .Select(s => new SiswaDto(s.Id, s.Nama, s.Nilai))
    .Take(20)
    .ToListAsync(ct);`,
      tip: 'Melakukan proyeksi .Select(s => new Dto(...)) membuat SQL hanya mengambil kolom yang dipakai—tidak menarik kolom berat yang tidak perlu.',
    },
    {
      title: 'Mencegah N+1 Query dengan Include()',
      body: 'Jika kamu perlu membaca entitas beserta relasinya (misal Pesanan + Item), gunakan eager loading .Include(p => p.Items) supaya data diambil dalam satu query SQL, bukan loop terpisah per baris.',
      codeLabel: 'C# · Eager Loading dengan Include',
      code: `var pesanan = await db.Pesanan
    .AsNoTracking()
    .Include(p => p.Items)
    .FirstOrDefaultAsync(p => p.Id == id, ct);`,
      tip: 'Gunakan migration CLI dotnet ef migrations add NamaMigrasi dan dotnet ef database update untuk melacak perubahan skema database secara terversi.',
    },
  ],

  // =========================================================================
  // Go (go-1 .. go-8)
  // =========================================================================
  'go-1': [
    {
      title: 'Deklarasi Singkat (:=), Zero Value & Error Eksplisit',
      body: 'Di dalam fungsi, gunakan := untuk deklarasi sekaligus inisialisasi (tipe otomatis diinfer). Variabel yang dideklarasikan dengan var tanpa nilai selalu mendapat zero value aman: 0 untuk angka, "" untuk string, false untuk bool, dan nil untuk pointer/slice/map/interface. Go tidak punya exception try/catch untuk error biasa—kembalikan error sebagai nilai terakhir dan cek if err != nil.',
      codeLabel: 'Go · Return Ganda & Penanganan Error',
      code: `package main

import (
    "errors"
    "fmt"
)

func bagi(a, b float64) (float64, error) {
    if b == 0 {
        return 0, errors.New("pembagi tidak boleh nol")
    }
    return a / b, nil
}

func main() {
    hasil, err := bagi(10, 2)
    if err != nil {
        fmt.Println("Error:", err)
        return
    }
    fmt.Printf("Hasil: %.1f\\n", hasil) // Output: Hasil: 5.0
}`,
      tip: 'Kesalahan umum: mengabaikan error dengan garis bawah (val, _ := ...). Selalu tangani atau bungkus errornya agar bug tidak tersembunyi.',
    },
    {
      title: 'Aturan Visibilitas Huruf Kapital (Exported vs Unexported)',
      body: 'Go tidak memiliki kata kunci public atau private. Simbol (fungsi, struct, field, konstanta) yang diawali huruf BESAR otomatis diekspor ke package lain; huruf kecil hanya terlihat di dalam package yang sama.',
      codeLabel: 'Go · Exported Field untuk JSON',
      code: `type User struct {
    ID   int    \`json:"id"\`   // diekspor -> muncul di JSON
    Nama string \`json:"nama"\` // diekspor -> muncul di JSON
    pin  string               // unexported -> diabaikan encoding/json
}`,
      tip: 'Jebakan klasik json.Marshal: jika field struct memakai huruf kecil (nama string), hasil JSON akan menjadi objek kosong {}!',
    },
  ],
  'go-2': [
    {
      title: 'Anatomi Slice (length vs capacity) & Pre-alokasi make',
      body: 'Slice di Go adalah header ringan berisi pointer ke array dasar, length (jumlah elemen saat ini), dan capacity (kapasitas sebelum perlu realokasi). Jika perkiraan jumlah elemen sudah diketahui, pre-alokasi dengan make([]int, 0, n) agar append() tidak sering menyalin ulang array.',
      codeLabel: 'Go · Slice, append & Pre-alokasi',
      code: `s := make([]int, 0, 5)
s = append(s, 10, 20, 30)
fmt.Printf("len=%d cap=%d data=%v\\n", len(s), cap(s), s)
// Output: len=3 cap=5 data=[10 20 30]`,
      tip: 'Slicing (sub := s[1:3]) berbagi backing array yang sama dengan s! Gunakan copy() atau slices.Clone() bila perlu memodifikasi tanpa memengaruhi slice asal.',
    },
    {
      title: 'Struct Method & Implicit Interface',
      body: 'Di Go, sebuah tipe otomatis memenuhi interface hanya dengan memiliki seluruh method yang diminta interface tersebut—tanpa menulis kata kunci "implements". Gunakan pointer receiver (*User) bila method mengubah isi struct; gunakan value receiver (User) untuk method baca ringan.',
      codeLabel: 'Go · Struct & Interface Implisit',
      code: `type Penyapa interface {
    Sapa() string
}

type Siswa struct {
    Nama string
}

func (s Siswa) Sapa() string {
    return "Halo, " + s.Nama
}

func cetak(p Penyapa) { fmt.Println(p.Sapa()) }
// Output saat dipanggil: Halo, Raka`,
      tip: 'Desain interface Go idiomatik: buat kecil dan fokus (1–2 method, seperti io.Reader), lalu taruh definisinya di package pemakai.',
    },
  ],
  'go-3': [
    {
      title: 'Goroutine, Channel & Pola defer Cleanup',
      body: 'Awalan go menjalankan fungsi secara konkuren sebagai goroutine yang sangat ringan. Gunakan channel (make(chan T)) untuk mengirim data antar goroutine secara aman, dan tutup channel dari sisi pengirim (close(ch)) agar receiver tahu tidak ada data lagi. Gunakan defer (LIFO: terakhir dideklarasikan, pertama dieksekusi) untuk menutup file/mutex tepat saat fungsi selesai.',
      codeLabel: 'Go · Komunikasi Aman via Channel',
      code: `package main

import "fmt"

func hitung(angka int, ch chan<- int) {
    ch <- angka * 2
}

func main() {
    ch := make(chan int, 1) // buffered channel
    go hitung(21, ch)
    fmt.Println(<-ch) // Output: 42
}`,
      tip: 'Hindari goroutine leak: pastikan setiap goroutine punya jalan keluar (misal lewat channel tertutup atau ctx.Done()).',
    },
    {
      title: 'Menunggu Beberapa Channel dengan select',
      body: 'Statement select memblokir sampai salah satu kasus komunikasi channel siap. Sangat berguna untuk menggabungkan hasil pekerjaan dengan batas waktu <-ctx.Done().',
      codeLabel: 'Go · select dengan Timeout',
      code: `select {
case res := <-ch:
    fmt.Println("Diterima:", res)
case <-ctx.Done():
    fmt.Println("Waktu habis:", ctx.Err())
}`,
      tip: 'Jangan memanggil defer di dalam loop panjang (misal ribuan iterasi)—ekstrak isi iterasi ke fungsi tersendiri supaya file/resource langsung ditutup setiap putaran.',
    },
  ],
  'go-4': [
    {
      title: 'Map (Comma-Ok Idiom) & Inisialisasi Wajib',
      body: 'Membaca map nil aman (mengembalikan zero value), tetapi MENULIS ke map nil langsung memicu panic! Selalu inisialisasi dengan make(map[K]V) atau literal map. Gunakan idiom v, ok := m[k] untuk membedakan key yang memang bernilai 0 dengan key yang tidak ada.',
      codeLabel: 'Go · Map & Range',
      code: `nilai := make(map[string]int)
nilai["Raka"] = 90
nilai["Dina"] = 95

if v, ok := nilai["Budi"]; ok {
    fmt.Println("Nilai Budi:", v)
} else {
    fmt.Println("Budi belum punya nilai")
}
// Output: Budi belum punya nilai`,
      tip: 'Urutan iterasi map di Go sengaja diacak setiap kali dijalankan. Jika butuh urutan tetap, urutkan slice key-nya terlebih dahulu.',
    },
    {
      title: 'Pointer Aman Tanpa Pointer Arithmetic',
      body: 'Go memiliki pointer (& ambil alamat, * dereference) untuk berbagi/memodifikasi nilai tanpa salinan, tetapi tidak mengizinkan pointer arithmetic seperti C sehingga jauh lebih aman. Selalu cek if p != nil sebelum *p.',
      codeLabel: 'Go · Ubah Nilai Lewat Pointer',
      code: `func tambahSatu(n *int) {
    if n == nil { return }
    *n++
}
x := 9
tambahSatu(&x)
fmt.Println(x) // Output: 10`,
      tip: 'Pada loop for i, v := range slice, variabel v adalah salinan elemen—untuk mengubah isi slice, tulis slice[i] = ...',
    },
  ],
  'go-5': [
    {
      title: 'HTTP Server Modern dengan net/http (Go 1.22+)',
      body: 'Standard library net/http Go sudah sangat kuat untuk produksi tanpa framework berat. Di Go 1.22+, ServeMux mendukung pencocokan method HTTP (GET /api/siswa/{id}) dan pembacaan path parameter via r.PathValue("id").',
      codeLabel: 'Go · Server JSON Ringkas',
      code: `mux := http.NewServeMux()
mux.HandleFunc("GET /api/siswa/{id}", func(w http.ResponseWriter, r *http.Request) {
    id := r.PathValue("id")
    w.Header().Set("Content-Type", "application/json")
    fmt.Fprintf(w, \`{"id":%q}\`, id)
})`,
      tip: 'Selalu atur ReadTimeout, WriteTimeout, dan IdleTimeout pada http.Server di produksi untuk melindungi server dari slowloris attack.',
    },
    {
      title: 'Membatasi Waktu Request dengan context.WithTimeout',
      body: 'Setiap panggilan HTTP keluar atau query database wajib membawa context agar tidak menggantung selamanya saat layanan eksternal lambat. Selalu panggil defer cancel() agar timer internal context dibebaskan.',
      codeLabel: 'Go · HTTP Client dengan Context Timeout',
      code: `ctx, cancel := context.WithTimeout(r.Context(), 3*time.Second)
defer cancel()

req, _ := http.NewRequestWithContext(ctx, http.MethodGet, "/api/status", nil)
resp, err := http.DefaultClient.Do(req)
if err != nil {
    return err
}
defer resp.Body.Close()`,
      tip: 'Selalu panggil defer resp.Body.Close() tepat setelah memastikan err == nil agar koneksi TCP bisa dipakai ulang (keep-alive).',
    },
  ],
  'go-6': [
    {
      title: 'Struktur go.mod & Perintah Go Toolchain',
      body: 'go.mod mendefinisikan nama modul dan daftar dependensi proyek, sedangkan go.sum menyimpan checksum kriptografi untuk keamanan supply-chain. Gunakan go mod tidy setelah menambah atau menghapus import agar go.mod tetap bersih.',
      codeLabel: 'Terminal · Alur Kerja Modul Go',
      code: `go mod init contoh.local/app
go mod tidy
go vet ./...
go test -v ./...`,
      tip: 'Jalankan gofmt -w . (atau aktifkan format-on-save di editor) agar gaya kode seluruh tim selalu seragam 100%.',
    },
    {
      title: 'Table-Driven Test Idiomatik di Go',
      body: 'File test selalu berakhiran _test.go dan fungsi diawali Test*. Pola paling disukai di Go adalah table-driven test: daftarkan seluruh skenario input & ekspektasi dalam satu slice struct lalu jalankan dengan t.Run().',
      codeLabel: 'Go · Table-Driven Unit Test',
      code: `func TestTambah(t *testing.T) {
    cases := []struct{ nama string; a, b, harap int }{
        {"positif", 2, 3, 5},
        {"nol", 0, 7, 7},
    }
    for _, tc := range cases {
        t.Run(tc.nama, func(t *testing.T) {
            if got := tc.a + tc.b; got != tc.harap {
                t.Fatalf("dapat %d, harap %d", got, tc.harap)
            }
        })
    }
}`,
      tip: 'Jalankan go test -cover ./... untuk melihat persentase cakupan unit test tiap package.',
    },
  ],
  'go-7': [
    {
      title: 'sinkronisasi Goroutine dengan sync.WaitGroup & Mutex',
      body: 'Gunakan sync.WaitGroup saat kamu perlu menunggu sekumpulan goroutine selesai bekerja (panggil wg.Add(1) sebelum go func(), defer wg.Done() di dalam goroutine, lalu wg.Wait()). Saat beberapa goroutine membaca/menulis variabel bersama yang sama (terutama map), lindungi aksesnya memakai sync.Mutex.',
      codeLabel: 'Go · Counter Thread-Safe dengan Mutex',
      code: `var (
    mu    sync.Mutex
    total int
    wg    sync.WaitGroup
)

for i := 0; i < 5; i++ {
    wg.Add(1)
    go func() {
        defer wg.Done()
        mu.Lock()
        total++
        mu.Unlock()
    }()
}
wg.Wait()
fmt.Println(total) // Output: 5`,
      tip: 'Jangan pernah menulis ke map biasa secara konkuren dari beberapa goroutine—Go akan menghentikan program dengan fatal error: concurrent map writes.',
    },
    {
      title: 'Wajib Cek Race Condition dengan go test -race',
      body: 'Race condition sering lolos saat pengujian biasa karena bergantung pada timing CPU. Menjalankan go test -race ./... mengaktifkan race detector bawaan Go untuk menangkap akses memori konkuren yang tidak sinkron.',
      codeLabel: 'Terminal · Race Detector',
      code: `go test -race ./...`,
      tip: 'Jadikan go test -race ./... bagian wajib di pipeline CI sebelum kode digabung ke branch utama.',
    },
  ],
  'go-8': [
    {
      title: 'Error Wrapping (%w), errors.Is & errors.As',
      body: 'Saat meneruskan error ke layer di atas, tambahkan konteks memakai fmt.Errorf("gagal muat siswa %d: %w", id, err). Kata kerja %w mempertahankan error asli di dalam rantai sehingga pemanggil tetap bisa memeriksanya memakai errors.Is(err, sql.ErrNoRows) atau mengekstrak custom error memakai errors.As(err, &target).',
      codeLabel: 'Go · Sentinel Error & Wrapping',
      code: `var ErrTidakDitemukan = errors.New("data tidak ditemukan")

func cari(id int) error {
    return fmt.Errorf("siswa id=%d: %w", id, ErrTidakDitemukan)
}

err := cari(7)
fmt.Println(errors.Is(err, ErrTidakDitemukan)) // Output: true`,
      tip: 'Jangan membandingkan error hasil wrap memakai == (err == ErrTidakDitemukan akan bernilai false!). Selalu pakai errors.Is() atau errors.As().',
    },
    {
      title: 'Custom Error Type untuk Informasi Terstruktur',
      body: 'Setiap tipe struct yang mengimplementasikan method Error() string adalah error yang sah di Go. Gunakan ini saat API perlu membawa kode status atau nama field yang gagal validasi.',
      codeLabel: 'Go · Custom ValidationError',
      code: `type ValidationError struct {
    Field string
    Pesan string
}

func (e *ValidationError) Error() string {
    return fmt.Sprintf("%s: %s", e.Field, e.Pesan)
}`,
      tip: 'Tulis pesan error Go dengan huruf kecil dan tanpa tanda titik di akhir agar rapi saat dirangkai dengan %w.',
    },
  ],

  // =========================================================================
  // Rust (rs-1 .. rs-8)
  // =========================================================================
  'rs-1': [
    {
      title: 'Immutable Secara Default, let mut, const & Shadowing',
      body: 'Di Rust, setiap variabel bersifat immutable secara default agar perubahan state selalu disengaja. Tambahkan mut (let mut x = 0;) jika nilainya akan diubah. Rust juga mendukung shadowing: mendeklarasikan ulang let x = x.trim(); dengan tipe berbeda tanpa harus membuat nama variabel baru seperti x_str dan x_num.',
      codeLabel: 'Rust · Mutability & Shadowing',
      code: `fn main() {
    let skor = 80;
    let skor = skor + 10; // shadowing (boleh beda tipe juga)

    let mut nyawa = 3;
    nyawa -= 1;

    const BATAS_MAKS: u32 = 100;
    println!("skor={skor}, nyawa={nyawa}, maks={BATAS_MAKS}");
    // Output: skor=90, nyawa=2, maks=100
}`,
      tip: 'Di Rust, baris terakhir sebuah blok/fungsi tanpa titik koma (;) otomatis menjadi nilai kembalian (expression).',
    },
    {
      title: 'Tipe Angka Eksplisit & Integer Overflow',
      body: 'Pilih ukuran integer secara eksplisit (i32, i64, u32, usize untuk indeks slice/panjang). Pada mode debug, overflow integer langsung panic; pada mode release, gunakan method eksplisit seperti checked_add() atau saturating_add() bila nilai berisiko melampaui batas.',
      codeLabel: 'Rust · Penjumlahan Aman dari Overflow',
      code: `let a: u8 = 250;
let b = a.saturating_add(10);
println!("{b}"); // Output: 255 (tidak wrap/crash)`,
      tip: 'Gunakan tipe usize untuk indeks array/Vec dan hasil .len().',
    },
  ],
  'rs-2': [
    {
      title: '3 Aturan Ownership & Borrowing Checker',
      body: 'Rust menjamin keamanan memori tanpa garbage collector lewat 3 aturan: (1) setiap nilai punya tepat satu owner, (2) saat owner keluar scope nilai langsung dibebaskan (drop), dan (3) pada satu waktu, kamu hanya boleh memiliki BANYAK referensi baca (&T) ATAU tepat SATU referensi tulis (&mut T)—tidak pernah keduanya bersamaan. Ini mencegah data race di waktu kompilasi.',
      codeLabel: 'Rust · Move vs Borrow (&str)',
      code: `fn panjang(s: &str) -> usize {
    s.len()
}

fn main() {
    let judul = String::from("Rust Aman");
    let n = panjang(&judul); // dipinjam (borrow), tidak di-move
    println!("{judul} ({n} byte)"); // Output: Rust Aman (9 byte)
}`,
      tip: 'Utamakan parameter fungsi bertipe &str (bukan &String) dan &[T] (bukan &Vec<T>) agar fungsi bisa menerima lebih banyak jenis argumen.',
    },
    {
      title: 'Tipe Copy vs Move Semantics',
      body: 'Tipe kecil di stack (i32, f64, bool, char) mengimplementasikan trait Copy sehingga otomatis disalin saat di-assign. Tipe pemilik heap (String, Vec<T>) dipindahkan (moved)—mengakses variabel lama setelah move akan ditolak compiler.',
      codeLabel: 'Rust · Menggunakan clone() Secara Sadar',
      code: `let a = String::from("Halo");
let b = a.clone(); // salinan eksplisit di heap
println!("{a} - {b}"); // Output: Halo - Halo`,
      tip: 'Jika borrow checker menolak kodemu, coba pinjam dengan & terlebih dahulu sebelum terburu-buru memakai .clone().',
    },
  ],
  'rs-3': [
    {
      title: 'Option<T>, Result<T, E> & Operator Propagasi ?',
      body: 'Rust tidak memiliki null. Nilai opsional diwakili oleh Option<T> (Some(v) atau None), dan operasi yang bisa gagal mengembalikan Result<T, E> (Ok(v) atau Err(e)). Operator ? adalah pintasan bersih: jika Ok/Some maka ambil nilainya, jika Err/None langsung kembalikan error ke pemanggil.',
      codeLabel: 'Rust · Parsing Angka dengan Result & ?',
      code: `fn parse_tambah(a: &str, b: &str) -> Result<i32, std::num::ParseIntError> {
    let x: i32 = a.trim().parse()?;
    let y: i32 = b.trim().parse()?;
    Ok(x + y)
}

fn main() {
    println!("{:?}", parse_tambah("12", "8")); // Output: Ok(20)
}`,
      tip: 'Hindari .unwrap() dan .expect() di kode produksi karena akan memicu panic (crash). Gunakan match, if let, unwrap_or(), atau operator ?.',
    },
    {
      title: 'Pola if let & Combinator Ringkas',
      body: 'Saat hanya peduli pada satu varian Option/Result (misal Some(nilai)), if let lebih ringkas daripada match penuh. Method map(), and_then(), dan unwrap_or_else() memungkinkan transformasi berantai tanpa indentasi dalam.',
      codeLabel: 'Rust · unwrap_or & if let',
      code: `let angka: Option<i32> = Some(42);
if let Some(n) = angka {
    println!("Ketemu: {n}"); // Output: Ketemu: 42
}
let fallback = None::<i32>.unwrap_or(0);
println!("{fallback}"); // Output: 0`,
      tip: 'Gunakan unwrap_or_else(|| hitung()) bila nilai fallback mahal dihitung karena closure hanya dijalankan saat None.',
    },
  ],
  'rs-4': [
    {
      title: 'Struct, Enum Bernilai Data & Blok impl',
      body: 'Enum di Rust jauh lebih kuat daripada di C/Java: tiap varian dapat membawa data dengan bentuk berbeda (tagged union). Satukan perilaku struct/enum di dalam blok impl dengan &self (baca), &mut self (ubah), atau self (ambil ownership).',
      codeLabel: 'Rust · Enum State & Exhaustive match',
      code: `enum Status {
    Menunggu,
    Berhasil(u32),
    Gagal(String),
}

impl Status {
    fn ringkas(&self) -> String {
        match self {
            Status::Menunggu => "Sedang diproses".to_string(),
            Status::Berhasil(xp) => format!("Selesai (+{xp} XP)"),
            Status::Gagal(err) => format!("Gagal: {err}"),
        }
    }
}

fn main() {
    let s = Status::Berhasil(50);
    println!("{}", s.ringkas()); // Output: Selesai (+50 XP)
}`,
      tip: 'Tambahkan #[derive(Debug, Clone, PartialEq)] di atas struct/enum supaya mudah dicetak dengan {:?} dan dibandingkan.',
    },
    {
      title: 'Exhaustiveness Check pada match',
      body: 'Compiler Rust memaksa setiap cabang match mencakup seluruh kemungkinan varian enum. Bila suatu saat kamu menambahkan varian baru, compiler langsung menunjuk setiap tempat match yang belum menanganinya.',
      codeLabel: 'Rust · Field Init Shorthand',
      code: `struct User { nama: String, umur: u8 }
fn buat(nama: String, umur: u8) -> User {
    User { nama, umur } // otomatis memetakan nama variabel sama
}`,
      tip: 'Hindari wildcard _ => {} bila memungkinkan agar kamu tetap mendapat peringatan compiler ketika varian baru ditambahkan.',
    },
  ],
  'rs-5': [
    {
      title: 'Iterator Zero-Cost & Closure',
      body: 'Rantai iterator Rust (.iter().filter(...).map(...).collect()) bersifat lazy dan dikompilasi menjadi kode mesin secepat loop manual (zero-cost abstraction). Bedakan .iter() (pinjam &T), .iter_mut() (pinjam &mut T), dan .into_iter() (pindahkan ownership T).',
      codeLabel: 'Rust · Pipeline Iterator',
      code: `fn main() {
    let angka = vec![1, 2, 3, 4, 5];
    let hasil: Vec<i32> = angka
        .iter()
        .filter(|&&x| x % 2 == 0)
        .map(|&x| x * 10)
        .collect();
    println!("{hasil:?}"); // Output: [20, 40]
}`,
      tip: 'Gunakan sintaks turbofish .collect::<Vec<_>>() bila tipe hasil tidak ditentukan di sisi kiri variabel.',
    },
    {
      title: 'Trait sebagai Kontrak Perilaku Bersama',
      body: 'Trait mirip dengan interface di bahasa lain, tetapi dapat memiliki method default dan dapat diimplementasikan untuk tipe yang sudah ada. Gunakan trait bound (fn cetak<T: Display>(x: T)) atau sintaks ringkas impl Trait.',
      codeLabel: 'Rust · Definisi Trait & Implementasi',
      code: `trait Ringkas {
    fn ringkasan(&self) -> String;
}

struct Artikel { judul: String }
impl Ringkas for Artikel {
    fn ringkasan(&self) -> String {
        format!("Artikel: {}", self.judul)
    }
}`,
      tip: 'Standar trait yang sering dipakai: Debug, Clone, Display, Default, From/Into, dan Serialize/Deserialize (via serde).',
    },
  ],
  'rs-6': [
    {
      title: 'Vec<T>, HashMap & Entry API',
      body: 'Vec<T> adalah array dinamis di heap. Pada HashMap, Entry API (map.entry(k).or_insert(0)) memungkinkan pengecekan sekaligus penyisipan dalam satu kali lookup hash—sangat rapi untuk menghitung frekuensi kata atau pengelompokan.',
      codeLabel: 'Rust · Menghitung Frekuensi dengan HashMap::entry',
      code: `use std::collections::HashMap;

fn main() {
    let mut hitung = HashMap::new();
    for kata in ["rust", "go", "rust", "rust"] {
        *hitung.entry(kata).or_insert(0) += 1;
    }
    println!("{:?}", hitung.get("rust")); // Output: Some(3)
}`,
      tip: 'Hindari indeks langsung v[i] jika i berasal dari input luar (bisa panic)—gunakan v.get(i) yang mengembalikan Option<&T>.',
    },
    {
      title: 'String Slice (&str) & Batas Karakter UTF-8',
      body: 'String Rust selalu valid UTF-8, sehingga kamu tidak bisa mengindeks karakter tunggal dengan s[0]. Untuk mengiterasi huruf, gunakan s.chars(); untuk membaca panjang byte, gunakan s.len().',
      codeLabel: 'Rust · Iterasi Karakter Aman UTF-8',
      code: `let s = "Halo";
println!("bytes={}, chars={}", s.len(), s.chars().count());
// Output: bytes=4, chars=4`,
      tip: 'Mengambil slice byte di tengah karakter multi-byte (seperti emoji) akan memicu panic.',
    },
  ],
  'rs-7': [
    {
      title: 'Intuisi Lifetimes (\'a) Tanpa Bingung',
      body: 'Lifetime (\'a) tidak memperpanjang umur data—ia hanya memberi tahu compiler hubungan antara umur referensi input dan referensi output agar fungsi tidak pernah mengembalikan dangling reference. Sebagian besar waktu compiler menebaknya otomatis (lifetime elision); kamu hanya menulis \'a ketika ada beberapa referensi input yang ambigu.',
      codeLabel: 'Rust · Memilih String Slice Terpanjang',
      code: `fn terpanjang<'a>(a: &'a str, b: &'a str) -> &'a str {
    if a.len() >= b.len() { a } else { b }
}

fn main() {
    let hasil = terpanjang("rust", "golang");
    println!("{hasil}"); // Output: golang
}`,
      tip: 'Makna anotasi tersebut: referensi yang dikembalikan hidup paling lama selama referensi terpendek antara a dan b masih valid.',
    },
    {
      title: 'Kapan Mengembalikan Owned String vs &\'a str',
      body: 'Jika sebuah fungsi membuat data teks baru di dalamnya (misal format!()), jangan coba kembalikan &str—kembalikan owned String agar ownership pindah rapi ke pemanggil.',
      codeLabel: 'Rust · Return Owned String',
      code: `fn sapa(nama: &str) -> String {
    format!("Halo, {nama}!")
}`,
      tip: 'Saat baru belajar Rust, menggunakan owned String/Vec pada struct aplikasi sering lebih sederhana sebelum mengoptimalkan dengan lifetime.',
    },
  ],
  'rs-8': [
    {
      title: 'Alur Kerja Cargo, Clippy & Rustfmt',
      body: 'Cargo adalah build system, package manager, dan test runner resmi Rust. File Cargo.toml mencatat dependensi (crates). Selain cargo test, biasakan menjalankan cargo clippy untuk saran kode idiomatik dan cargo fmt untuk format otomatis.',
      codeLabel: 'Terminal · Perintah Harian Cargo',
      code: `cargo new halo_rust
cargo check     # cek error super cepat tanpa link penuh
cargo clippy    # linter idiomatik Rust
cargo fmt       # rapikan format kode
cargo test`,
      tip: 'Gunakan cargo check saat menulis kode agar feedback compiler lebih cepat, lalu cargo build --release untuk binary produksi teroptimasi.',
    },
    {
      title: 'Unit Test Bawaan dengan #[cfg(test)]',
      body: 'Di Rust, unit test biasanya ditulis langsung di file modul yang sama di dalam mod tests yang ditandai #[cfg(test)] agar tidak ikut dikompilasi ke binary produksi.',
      codeLabel: 'Rust · Unit Test Langsung di Modul',
      code: `pub fn tambah(a: i32, b: i32) -> i32 { a + b }

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_tambah() {
        assert_eq!(tambah(2, 3), 5);
    }
}`,
      tip: 'Gunakan assert_eq!(aktual, ekspektasi) atau assert_ne! agar saat test gagal kedua nilai langsung ditampilkan berdampingan.',
    },
  ],
};
