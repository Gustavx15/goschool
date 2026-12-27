import type { LessonCard } from './types';

/**
 * Gelombang Konten G — Pendalaman materi ala W3Schools untuk Kotlin, Swift, Dart, dan Flutter.
 * Setiap lesson mendapat kartu tambahan berisi anatomi sintaks, referensi API/widget/modifier,
 * contoh kode utuh + output yang diharapkan, serta kesalahan umum pemula.
 */
export const W3_DEPTH_MOBILE_G: Record<string, LessonCard[]> = {
  // =========================================================================
  // Kotlin (kt-1 .. kt-8)
  // =========================================================================
  'kt-1': [
    {
      title: 'val vs var & Operator Null Safety Lengkap',
      body: 'Selalu utamakan val (read-only/immutable) dan pakai var hanya jika nilai benar-benar harus berubah. Kotlin membedakan tipe String (tidak boleh null) dan String? (nullable). Gunakan safe call (?.) untuk mengakses properti aman, Elvis operator (?:) untuk fallback, dan hindari non-null assertion (!!) karena memicu NullPointerException bila nilainya ternyata null.',
      codeLabel: 'Kotlin · Safe Call & Elvis Operator',
      code: `fun main() {
    val nama: String? = null
    val tampil = nama?.trim()?.uppercase() ?: "TAMU"
    println("Halo, $tampil") // Output: Halo, TAMU
}`,
      tip: 'Gunakan string template "$nama" untuk variabel tunggal atau "${user.nama.uppercase()}" untuk ekspresi.',
    },
    {
      title: 'Smart Cast Setelah Cek null atau is',
      body: 'Saat kamu mengecek if (teks != null) atau if (obj is String), compiler Kotlin otomatis melakukan smart cast sehingga kamu langsung bisa memakai method String tanpa casting ulang.',
      codeLabel: 'Kotlin · Smart Cast Aman',
      code: `fun panjangAman(teks: String?): Int {
    if (teks == null) return 0
    return teks.length // otomatis String (non-null)
}`,
      tip: 'Jika properti berupa var yang bisa berubah di thread lain, simpan dulu ke val lokal sebelum dicek null.',
    },
  ],
  'kt-2': [
    {
      title: 'data class: equals, hashCode, toString & copy()',
      body: 'Tambahkan kata kunci data di depan class model agar Kotlin otomatis menghasilkan equals(), hashCode(), toString(), componentN() (untuk destructuring), dan copy(). Ini sangat ideal untuk state UI dan model respons API.',
      codeLabel: 'Kotlin · copy() & Destructuring data class',
      code: `data class Siswa(val id: Int, val nama: String, val nilai: Int)

fun main() {
    val r1 = Siswa(1, "Raka", 85)
    val r2 = r1.copy(nilai = 95)
    val (_, nama, nilai) = r2
    println("$nama: $nilai") // Output: Raka: 95
}`,
      tip: 'data class wajib memiliki minimal satu parameter val/var di primary constructor.',
    },
    {
      title: 'Ekspresi when yang Lebih Kuat dari switch',
      body: 'when bisa dipakai sebagai statement maupun expression (mengembalikan nilai), mendukung rentang (in 80..89), pengecekan tipe (is String), dan tidak membutuhkan break.',
      codeLabel: 'Kotlin · Grade dengan when',
      code: `fun grade(nilai: Int): String = when (nilai) {
    in 90..100 -> "A"
    in 80..89  -> "B"
    in 70..79  -> "C"
    else       -> "D"
}`,
      tip: 'Saat when dipakai sebagai expression untuk enum atau sealed class, compiler memaksa semua cabang ditangani secara exhaustive.',
    },
  ],
  'kt-3': [
    {
      title: 'Coroutines, suspend & Structured Concurrency',
      body: 'Coroutines memungkinkan operasi asinkron ditulis berurutan seperti kode sinkron tanpa memblokir thread UI. Tandai fungsi dengan suspend agar bisa dihentikan sementara dan dilanjutkan. Jalankan paralel memakai async/await di dalam coroutineScope.',
      codeLabel: 'Kotlin · Fetch Paralel dengan async/await',
      code: `import kotlinx.coroutines.*

suspend fun ambil(nama: String): String {
    delay(100)
    return "Data $nama"
}

suspend fun muatSemua(): List<String> = coroutineScope {
    val a = async { ambil("Profil") }
    val b = async { ambil("Nilai") }
    listOf(a.await(), b.await())
}`,
      tip: 'Hindari GlobalScope.launch karena coroutine bisa terus berjalan meski layar/Activity sudah ditutup (memory leak). Di Android gunakan lifecycleScope atau viewModelScope.',
    },
    {
      title: 'Memilih Dispatcher yang Tepat',
      body: 'Gunakan Dispatchers.Main untuk memperbarui UI, Dispatchers.IO untuk jaringan/database/file, dan Dispatchers.Default untuk komputasi CPU berat (sorting besar, parsing JSON berat).',
      codeLabel: 'Kotlin · Pindah Context dengan withContext',
      code: `suspend fun bacaFile(): String = withContext(Dispatchers.IO) {
    // operasi baca file/database aman di background thread
    "isi file"
}`,
      tip: 'Fungsi suspend yang baik selalu main-safe—bungkus bagian I/O di dalamnya dengan withContext(Dispatchers.IO).',
    },
  ],
  'kt-4': [
    {
      title: 'Koleksi Read-Only vs Mutable (listOf vs mutableListOf)',
      body: 'Secara default, listOf(), setOf(), dan mapOf() menghasilkan koleksi read-only. Gunakan mutableListOf() atau mutableMapOf() hanya bila isi koleksi memang harus ditambah/dihapus.',
      codeLabel: 'Kotlin · Chaining filter, map & sortedDescending',
      code: `val skor = listOf(55, 80, 92, 68, 85)
val lulus = skor
    .filter { it >= 75 }
    .map { it + 5 }
    .sortedDescending()
println(lulus) // Output: [97, 90, 85]`,
      tip: 'Untuk koleksi sangat besar dengan banyak tahapan filter/map, tambahkan .asSequence() agar evaluasi dilakukan lazy tanpa membuat list perantara di tiap langkah.',
    },
    {
      title: 'groupBy, associateBy & firstOrNull',
      body: 'Method bawaan koleksi Kotlin sangat kaya: firstOrNull() aman dari NoSuchElementException, groupBy() mengelompokkan menjadi Map<K, List<V>>, dan associateBy() membuat lookup map cepat berdasarkan ID.',
      codeLabel: 'Kotlin · Lookup Aman',
      code: `val pertamaA = skor.firstOrNull { it >= 90 } ?: 0
println(pertamaA) // Output: 92`,
      tip: 'Gunakan kata kunci it hanya di lambda satu parameter yang pendek; untuk lambda bersarang beri nama parameter eksplisit supaya tetap jelas.',
    },
  ],
  'kt-5': [
    {
      title: 'Sealed Interface & Sealed Class untuk UI State',
      body: 'Sealed class/interface membatasi seluruh turunan di dalam file/package yang sama sehingga cocok untuk memodelkan state layar (Loading, Success, Error). Dengan begitu kombinasi mustahil seperti "sedang loading tapi ada data error" tidak mungkin terjadi.',
      codeLabel: 'Kotlin · UiState dengan Sealed Interface',
      code: `sealed interface UiState<out T> {
    data object Loading : UiState<Nothing>
    data class Success<T>(val data: T) : UiState<T>
    data class Error(val pesan: String) : UiState<Nothing>
}

fun render(s: UiState<String>): String = when (s) {
    UiState.Loading -> "Memuat..."
    is UiState.Success -> s.data
    is UiState.Error -> "Gagal: \${s.pesan}"
}`,
      tip: 'Pakai data object (Kotlin 1.9+) untuk state tanpa properti seperti Loading supaya hasil toString() rapi.',
    },
    {
      title: 'Satu Sumber Kebenaran dengan StateFlow',
      body: 'Di ViewModel Android, simpan state mutable sebagai private val _state = MutableStateFlow(...) dan ekspos versi read-only val state: StateFlow<...> = _state.asStateFlow() agar UI tidak bisa mengubah state sembarangan.',
      codeLabel: 'Kotlin · Pola StateFlow di ViewModel',
      code: `// private val _ui = MutableStateFlow<UiState<List<String>>>(UiState.Loading)
// val ui: StateFlow<UiState<List<String>>> = _ui.asStateFlow()`,
      tip: 'Gunakan _ui.update { lama -> ... } saat memodifikasi state agar aman dari race condition.',
    },
  ],
  'kt-6': [
    {
      title: 'Default Argument, Named Argument & Extension Function',
      body: 'Default & named argument menghilangkan kebutuhan menulis banyak overload constructor/method. Extension function memungkinkan kita menambah method praktis ke class yang sudah ada (termasuk String, Int) tanpa mewarisinya.',
      codeLabel: 'Kotlin · Named Arg & Extension Function',
      code: `fun String.rapikan(): String = trim().replace(Regex("\\s+"), " ")

fun sapa(nama: String, gelar: String = "Kak"): String = "Halo $gelar $nama"

fun main() {
    println(sapa(nama = "Dina  Pratama".rapikan()))
    // Output: Halo Kak Dina Pratama
}`,
      tip: 'Extension function diselesaikan secara statis berdasarkan tipe variabel saat kompilasi, bukan polimorfisme runtime.',
    },
    {
      title: 'Single-Expression Function untuk Fungsi Ringkas',
      body: 'Fungsi satu baris cukup ditulis dengan = tanpa kurung kurawal dan kata kunci return.',
      codeLabel: 'Kotlin · Single-Expression',
      code: `fun luasPersegi(sisi: Double): Double = sisi * sisi`,
      tip: 'Tetap tulis return type eksplisit pada fungsi publik API agar kontrak tipe selalu jelas.',
    },
  ],
  'kt-7': [
    {
      title: 'Panduan Cepat Scope Function: let, apply, also, run, with',
      body: 'Gunakan let untuk aksi aman pada nilai nullable (nama?.let { ... }) dan mengembalikan hasil lambda; apply untuk mengonfigurasi properti objek (mengembalikan objek itu sendiri via this); also untuk efek samping seperti logging (mengembalikan objek itu sendiri via it).',
      codeLabel: 'Kotlin · let, apply & also',
      code: `val hasil = StringBuilder().apply {
    append("Halo ")
    append("Kotlin")
}.also {
    println("Panjang: \${it.length}")
}.toString()
// Output: Panjang: 11`,
      tip: 'Jangan menumpuk scope function berlapis-lapis karena akan membingungkan apakah it/this merujuk ke objek luar atau dalam.',
    },
    {
      title: 'Kapan Menghindari Scope Function',
      body: 'Jika blok kode sederhana lebih jelas ditulis dalam 2 baris variabel biasa (val x = ...; val y = ...), pilih cara biasa—keterbacaan lebih penting daripada terlihat singkat.',
      codeLabel: 'Kotlin · Cek Null Rapi dengan let',
      code: `val email: String? = "raka@contoh.id"
email?.let { println("Kirim ke $it") }`,
      tip: 'Di dalam apply dan run gunakan this; di dalam let dan also gunakan it.',
    },
  ],
  'kt-8': [
    {
      title: 'Dasar Jetpack Compose: @Composable, remember & Modifier',
      body: 'Jetpack Compose membangun UI Android secara deklaratif memakai fungsi beranotasi @Composable. Gunakan remember { mutableStateOf(...) } agar state bertahan saat recomposition. Urutan Modifier sangat memengaruhi hasil visual—padding sebelum background menghasilkan margin di luar latar.',
      codeLabel: 'Kotlin · Counter Jetpack Compose',
      code: `@Composable
fun KartuCounter() {
    var hitung by remember { mutableStateOf(0) }
    Column(modifier = Modifier.padding(16.dp)) {
        Text("Total: $hitung")
        Button(onClick = { hitung++ }) {
            Text("Tambah")
        }
    }
}`,
      tip: 'Prinsip state hoisting: pindahkan state ke parent Composable dan oper (value, onValueChange) agar komponen mudah diuji dan dipakai ulang.',
    },
    {
      title: 'LazyColumn untuk Daftar Panjang',
      body: 'Sama seperti RecyclerView atau ListView.builder, gunakan LazyColumn { items(daftar, key = { it.id }) { ... } } agar hanya item yang tampak di layar yang dirender.',
      codeLabel: 'Kotlin · LazyColumn dengan Key Unik',
      code: `// LazyColumn {
//     items(items = daftar, key = { it.id }) { item -> Text(item.nama) }
// }`,
      tip: 'Selalu sertakan parameter key agar animasi dan state item tidak tertukar saat urutan list berubah.',
    },
  ],

  // =========================================================================
  // Swift (sw-1 .. sw-8)
  // =========================================================================
  'sw-1': [
    {
      title: 'let vs var & Safe Unwrapping Optional (if let / guard let)',
      body: 'Gunakan let (konstanta) secara default dan var hanya bila nilai akan berubah. Optional (String?) mewakili nilai yang bisa ada atau nil. Buka nilainya dengan aman memakai if let, guard let (early exit favorit di Swift), atau nil-coalescing (??). Hindari force unwrap (!) karena langsung crash jika bernilai nil.',
      codeLabel: 'Swift · guard let & Nil-Coalescing',
      code: `func sapa(nama: String?) {
    guard let bersih = nama?.trimmingCharacters(in: .whitespaces), !bersih.isEmpty else {
        print("Halo, Tamu")
        return
    }
    print("Halo, \\(bersih)")
}

sapa(nama: nil)     // Output: Halo, Tamu
sapa(nama: "Raka")  // Output: Halo, Raka`,
      tip: 'Keunggulan guard let: variabel hasil unwrap tetap tersedia untuk seluruh sisa blok fungsi di bawahnya, bukan hanya di dalam kurung kurawal.',
    },
    {
      title: 'Argument Label Ekspresif di Fungsi Swift',
      body: 'Swift memisahkan label luar (untuk pemanggil) dan nama parameter dalam agar kode terbaca seperti kalimat alami. Gunakan garis bawah (_) jika ingin menyembunyikan label luar.',
      codeLabel: 'Swift · Label Luar vs Dalam',
      code: `func kirim(pesan teks: String, ke tujuan: String) {
    print("\\(teks) -> \\(tujuan)")
}
kirim(pesan: "Halo", ke: "Dina")`,
      tip: 'Utamakan nama yang jelas di titik pemanggilan karena sebuah fungsi biasanya dibaca lebih sering daripada ditulis.',
    },
  ],
  'sw-2': [
    {
      title: 'struct (Value Type) vs class (Reference Type) & Protocol',
      body: 'Di Swift, struct adalah pilihan default karena bersifat value type (disalin aman, bebas bug berbagi referensi tak sengaja, dan otomatis mendapat memberwise initializer). Gunakan class hanya bila membutuhkan reference semantics, inheritance, atau deinit. Protocol berperan sebagai kontrak perilaku yang bisa diadopsi struct, class, maupun enum.',
      codeLabel: 'Swift · Protocol & Conformance pada Struct',
      code: `protocol Ringkas {
    var deskripsi: String { get }
}

struct Buku: Ringkas {
    let judul: String
    var deskripsi: String { "Buku: \\(judul)" }
}

let b = Buku(judul: "Swift Modern")
print(b.deskripsi) // Output: Buku: Swift Modern`,
      tip: 'Method di dalam struct yang mengubah properti dirinya sendiri wajib diberi kata kunci mutating.',
    },
    {
      title: 'Identifiable & Codable untuk Model API',
      body: 'Cukup tambahkan : Codable agar struct otomatis bisa diubah ke/dari JSON lewat JSONDecoder dan JSONEncoder tanpa parser manual.',
      codeLabel: 'Swift · Model JSON Codable',
      code: `struct Siswa: Codable, Identifiable {
    let id: Int
    let nama: String
}`,
      tip: 'Gunakan enum CodingKeys jika nama field JSON memakai snake_case sementara properti Swift memakai camelCase.',
    },
  ],
  'sw-3': [
    {
      title: 'Swift Concurrency: async/await, async let & @MainActor',
      body: 'Swift modern menggantikan callback bertumpuk (completion handler) dengan async/await dan try await. Gunakan async let untuk menjalankan dua operasi secara paralel, dan tandai ViewModel/UI updater dengan @MainActor agar perubahan UI selalu terjadi di main thread.',
      codeLabel: 'Swift · Fetch Paralel dengan async let',
      code: `func ambilData(_ label: String) async -> String {
    "Data \\(label)"
}

func muatDashboard() async -> (String, String) {
    async let profil = ambilData("Profil")
    async let nilai = ambilData("Nilai")
    return await (profil, nilai)
}`,
      tip: 'Tangani error fungsi async throws memakai do { let x = try await ... } catch { ... }.',
    },
    {
      title: 'Membatalkan Tugas Lama dengan Task',
      body: 'Simpan handle Task bila ingin membatalkannya saat pengguna mengetik ulang pencarian atau keluar layar (task.cancel()).',
      codeLabel: 'Swift · Mengecek Pembatalan',
      code: `// try Task.checkCancellation()`,
      tip: 'Di SwiftUI, modifier .task { ... } otomatis membatalkan task saat View menghilang dari layar.',
    },
  ],
  'sw-4': [
    {
      title: 'Array, Higher-Order Functions & Trailing Closure',
      body: 'Swift menyediakan filter, map, compactMap (map sekaligus membuang hasil nil), dan reduce. Jika closure adalah argumen terakhir fungsi, kamu boleh menuliskannya di luar tanda kurung (trailing closure syntax).',
      codeLabel: 'Swift · compactMap & reduce',
      code: `let mentah = ["10", "abc", "25", "5"]
let angka = mentah.compactMap { Int($0) }
let total = angka.reduce(0, +)
print(angka, total) // Output: [10, 25, 5] 40`,
      tip: 'compactMap sangat berguna untuk mengonversi array string menjadi Int atau URL tanpa if-let panjang.',
    },
    {
      title: 'Dictionary Default Subscript',
      body: 'Akses Dictionary di Swift mendukung default value langsung: hitung[kata, default: 0] += 1.',
      codeLabel: 'Swift · Hitung Frekuensi Ringkas',
      code: `var hitung: [String: Int] = [:]
for k in ["swift", "ios", "swift"] {
    hitung[k, default: 0] += 1
}
print(hitung["swift"] ?? 0) // Output: 2`,
      tip: 'Shorthand $0 dan $1 praktis untuk closure satu baris yang sederhana.',
    },
  ],
  'sw-5': [
    {
      title: 'SwiftUI: @State, @Binding & Komposisi View',
      body: 'SwiftUI merender UI secara deklaratif dari state. Gunakan @State private var untuk state lokal milik satu View, dan oper $namaVariabel sebagai @Binding ke View anak agar anak bisa membaca sekaligus mengubah state induk. Pecah View panjang menjadi sub-View kecil agar preview dan diffing tetap cepat.',
      codeLabel: 'SwiftUI · Counter dengan @State',
      code: `import SwiftUI

struct CounterView: View {
    @State private var hitung = 0

    var body: some View {
        VStack(spacing: 12) {
            Text("Total: \\(hitung)").font(.headline)
            Button("Tambah") { hitung += 1 }
        }
        .padding()
    }
}`,
      tip: 'Selalu tandai properti @State sebagai private karena ia dimiliki sepenuhnya oleh View tersebut.',
    },
    {
      title: 'Urutan Modifier SwiftUI Memengaruhi Layout',
      body: 'Setiap modifier membungkus View sebelumnya dalam layer baru. Menulis .padding().background(.teal) memberi latar sampai area padding, sedangkan .background(.teal).padding() hanya memberi latar di area teks dalam.',
      codeLabel: 'SwiftUI · Urutan Padding & Background',
      code: `Text("Badge")
    .padding(.horizontal, 12)
    .padding(.vertical, 6)
    .background(.teal)
    .foregroundStyle(.white)
    .clipShape(.capsule)`,
      tip: 'Gunakan List atau LazyVStack untuk daftar panjang agar memori tetap rendah.',
    },
  ],
  'sw-6': [
    {
      title: 'Enum dengan Associated Values & Exhaustive switch',
      body: 'Setiap case enum di Swift dapat membawa payload bertipe berbeda (seperti tagged union). Compiler memaksa switch menangani seluruh case sehingga tidak ada state yang terlewat.',
      codeLabel: 'Swift · Enum UiState',
      code: `enum StatusMuat {
    case idle
    case memuat
    case sukses(jumlah: Int)
    case gagal(pesan: String)
}

func deskripsi(_ s: StatusMuat) -> String {
    switch s {
    case .idle: return "Siap"
    case .memuat: return "Memuat..."
    case .sukses(let n): return "Berhasil: \\(n) item"
    case .gagal(let msg): return "Error: \\(msg)"
    }
}`,
      tip: 'Gunakan Raw Value (enum Arah: String) bila perlu nilai tetap seperti string JSON.',
    },
    {
      title: 'Pattern Matching Satu Kasus dengan if case',
      body: 'Bila hanya ingin mengecek satu varian enum, if case lebih ringkas daripada switch penuh.',
      codeLabel: 'Swift · if case let',
      code: `let s = StatusMuat.sukses(jumlah: 5)
if case .sukses(let n) = s {
    print("Ada \\(n) data") // Output: Ada 5 data
}`,
      tip: 'Hindari cabang default: pada switch enum internal agar compiler memperingatkan jika case baru ditambahkan.',
    },
  ],
  'sw-7': [
    {
      title: 'Extension & Computed Property',
      body: 'Extension menambahkan computed property atau method ke tipe yang sudah ada (termasuk String, Date, Int) untuk merapikan kode. Computed property menghitung nilai saat diakses tanpa menyimpan memori tambahan.',
      codeLabel: 'Swift · Extension String & Computed Property',
      code: `extension String {
    var tanpaSpasiTepi: String {
        trimmingCharacters(in: .whitespacesAndNewlines)
    }
}

print("  Halo Swift  ".tanpaSpasiTepi) // Output: Halo Swift`,
      tip: 'Extension di Swift tidak bisa menyimpan stored property baru, hanya computed property dan method.',
    },
    {
      title: 'Property Observer (willSet / didSet)',
      body: 'Tambahkan didSet pada stored property jika ingin menjalankan aksi otomatis (misal simpan ke UserDefaults atau validasi batas) setiap nilai berubah.',
      codeLabel: 'Swift · didSet pada Properti',
      code: `var skor = 0 {
    didSet { if skor < 0 { skor = 0 } }
}`,
      tip: 'didSet tidak dipanggil saat inisialisasi awal di init(), hanya saat nilai diubah setelahnya.',
    },
  ],
  'sw-8': [
    {
      title: 'ARC & Mencegah Retain Cycle dengan [weak self]',
      body: 'Swift mengelola memori class memakai ARC (Automatic Reference Counting). Jika dua objek class saling memegang strong reference (atau closure yang disimpan di properti class menangkap self secara kuat), keduanya tidak pernah dibebaskan (memory leak / retain cycle). Gunakan [weak self] di capture list closure yang disimpan berumur panjang.',
      codeLabel: 'Swift · Capture List [weak self] Aman',
      code: `class Pengunduh {
    var onSelesai: (() -> Void)?
    func mulai() {
        onSelesai = { [weak self] in
            guard let self else { return }
            print("Selesai untuk \\(self)")
        }
    }
}`,
      tip: 'Pakai [weak self] (opsional, jadi nil saat objek sudah dealokasi) sebagai pilihan aman; gunakan [unowned self] hanya jika kamu 100% yakin objek selalu hidup lebih lama daripada closure.',
    },
    {
      title: 'Menemukan Leak Lebih Cepat dengan deinit',
      body: 'Tambahkan deinit { print("Dibebaskan") } sementara saat debugging ViewController/ViewModel—jika pesan tidak pernah muncul saat layar ditutup, berarti ada retain cycle.',
      codeLabel: 'Swift · Cek Siklus Hidup',
      code: `deinit {
    print("Objek berhasil dilepas dari memori")
}`,
      tip: 'Struct tidak mengalami retain cycle karena disalin by value, bukan reference counting.',
    },
  ],

  // =========================================================================
  // Dart (dt-1 .. dt-8)
  // =========================================================================
  'dt-1': [
    {
      title: 'Perbedaan final vs const & Sound Null Safety',
      body: 'Keduanya hanya boleh diisi sekali: final nilainya ditentukan saat runtime (misal DateTime.now() atau hasil API), sedangkan const wajib sudah diketahui saat compile-time (dan otomatis bersifat deeply immutable). Dengan Sound Null Safety, String tidak boleh null dan String? boleh null.',
      codeLabel: 'Dart · final, const & Operator ??=',
      code: `const appName = 'GoSchool';
final waktuMulai = DateTime.now();

String? bio;
bio ??= 'Belum ada bio'; // hanya mengisi jika null
print('$appName: $bio'); // Output: GoSchool: Belum ada bio`,
      tip: 'Gunakan const pada konstruktor widget Flutter sebanyak mungkin agar Flutter melewati rebuild subtree yang tidak berubah.',
    },
    {
      title: 'late Keyword: Gunakan Secara Hati-Hati',
      body: 'late menunda inisialisasi variabel non-null sampai pertama kali dipakai. Namun jika ternyata terbaca sebelum diisi, aplikasi melempar LateInitializationError saat runtime—gunakan nullable String? bila nilai memang bisa kosong.',
      codeLabel: 'Dart · String Interpolation',
      code: `final skor = 92;
print('Skor: $skor, Grade: \${skor >= 90 ? "A" : "B"}');
// Output: Skor: 92, Grade: A`,
      tip: 'Selalu aktifkan linting dart analyze untuk menangkap potensi bug null dan unused variable lebih dini.',
    },
  ],
  'dt-2': [
    {
      title: 'Collection if, Collection for & Spread (...)',
      body: 'Fitur ekspresif Dart ini sangat sering dipakai di pohon widget Flutter untuk membangun List atau Map secara kondisional tanpa mutasi manual.',
      codeLabel: 'Dart · Collection If, For & Spread',
      code: `final tampilAdmin = true;
final dasar = ['Beranda', 'Kelas'];
final menu = [
  ...dasar,
  if (tampilAdmin) 'Admin',
  for (var i = 1; i <= 2; i++) 'Bab $i',
];
print(menu); // Output: [Beranda, Kelas, Admin, Bab 1, Bab 2]`,
      tip: 'Gunakan null-aware spread (...?) bila list yang digabung mungkin bernilai null.',
    },
    {
      title: 'Records (Dart 3) untuk Return Banyak Nilai',
      body: 'Daripada membuat class kecil hanya untuk mengembalikan dua nilai dari fungsi, gunakan Records seperti (int, String) atau named record ({int x, int y}).',
      codeLabel: 'Dart 3 · Return & Destructuring Record',
      code: `(String, int) ambilJuara() => ('Dina', 98);

final (nama, skor) = ambilJuara();
print('$nama -> $skor'); // Output: Dina -> 98`,
      tip: 'Records juga mendukung perbandingan nilai (value equality) otomatis.',
    },
  ],
  'dt-3': [
    {
      title: 'Future, async/await & Future.wait()',
      body: 'Future mewakili satu nilai yang akan tersedia nanti (sukses atau error). Bungkus await di dalam try/catch. Untuk menjalankan beberapa Future independen secara paralel, gunakan Future.wait([...]).',
      codeLabel: 'Dart · Fetch Paralel dengan Future.wait',
      code: `Future<String> muat(String label) async {
  await Future.delayed(const Duration(milliseconds: 50));
  return 'OK: $label';
}

Future<void> main() async {
  final hasil = await Future.wait([muat('Profil'), muat('Nilai')]);
  print(hasil); // Output: [OK: Profil, OK: Nilai]
}`,
      tip: 'Di Flutter, setelah jeda await selalu cek if (!context.mounted) return; sebelum memakai BuildContext untuk navigasi atau SnackBar.',
    },
    {
      title: 'Stream untuk Aliran Data Berkelanjutan',
      body: 'Jika Future mengirim 1 nilai, Stream mengirim deretan nilai dari waktu ke waktu (event klik, timer, Firestore snapshot). Gunakan async* dan yield untuk membuat stream generator.',
      codeLabel: 'Dart · Stream Generator Ringkas',
      code: `Stream<int> hitungMundur(int mulai) async* {
  for (var i = mulai; i >= 1; i--) {
    yield i;
  }
}`,
      tip: 'Jangan lupa memanggil subscription.cancel() pada StreamSubscription di method dispose() agar bebas memory leak.',
    },
  ],
  'dt-4': [
    {
      title: 'Cascade Operator (..) & Extension Method',
      body: 'Cascade (..) memanggil banyak method atau menyetel banyak properti pada objek yang sama tanpa mengulang nama variabelnya. Extension menambah helper method pada tipe bawaan seperti String atau DateTime.',
      codeLabel: 'Dart · Cascade & Extension',
      code: `extension StringExt on String {
  String get kapital => isEmpty ? this : this[0].toUpperCase() + substring(1);
}

final buf = StringBuffer()
  ..write('halo ')
  ..write('dart'.kapital);
print(buf.toString()); // Output: halo Dart`,
      tip: 'Gunakan null-shorting cascade (?..) saat objek awalnya mungkin bernilai null.',
    },
    {
      title: 'Constructor Singkat dengan Initializing Formal',
      body: 'Cukup tulis Siswa(this.id, this.nama); di Dart untuk mengisi field langsung tanpa badan constructor panjang.',
      codeLabel: 'Dart · Named Required Parameter',
      code: `class Siswa {
  final int id;
  final String nama;
  const Siswa({required this.id, required this.nama});
}`,
      tip: 'Menambahkan const pada constructor membuat instance identik bisa dipakai ulang tanpa alokasi baru.',
    },
  ],
  'dt-5': [
    {
      title: 'Sealed Class & Pattern Matching (Dart 3)',
      body: 'sealed class membatasi subclass hanya di file library yang sama. Dipadukan dengan switch expression Dart 3, compiler memastikan seluruh kemungkinan state telah ditangani.',
      codeLabel: 'Dart 3 · Exhaustive Switch Expression',
      code: `sealed class State {}
class Loading extends State {}
class Loaded extends State { final String data; Loaded(this.data); }
class Failed extends State { final String msg; Failed(this.msg); }

String label(State s) => switch (s) {
  Loading() => 'Memuat...',
  Loaded(:final data) => data,
  Failed(:final msg) => 'Gagal: $msg',
};`,
      tip: 'Sintaks objek destructuring Loaded(:final data) langsung mengekstrak field data tanpa perlu casting manual.',
    },
    {
      title: 'Guard Clause (when) di Switch',
      body: 'Tambahkan klausa when di dalam case untuk syarat tambahan seperti rentang angka.',
      codeLabel: 'Dart 3 · Pattern + when',
      code: `String kategori(int n) => switch (n) {
  >= 90 => 'A',
  >= 75 when n < 90 => 'B',
  _ => 'C',
};`,
      tip: 'Gunakan pattern matching untuk memangkas rantai if-else-if panjang menjadi ekspresi deklaratif.',
    },
  ],
  'dt-6': [
    {
      title: 'Referensi Method List, Map & Set Penting',
      body: 'Method yang paling sering dipakai: map(), where(), expand(), any(), every(), fold() (setara reduce dengan nilai awal), serta putIfAbsent() pada Map. Ingat: map() dan where() mengembalikan Iterable lazy—tambahkan .toList() bila perlu List.',
      codeLabel: 'Dart · Transformasi & Fold',
      code: `final angka = [10, 20, 30, 40];
final hasil = angka.where((x) => x >= 20).map((x) => x * 2).toList();
final total = hasil.fold<int>(0, (acc, x) => acc + x);
print('$hasil | Total: $total'); // Output: [40, 60, 80] | Total: 180`,
      tip: 'Gunakan Set (<String>{}) bila butuh menghilangkan duplikat atau melakukan pengecekan .contains() cepat.',
    },
    {
      title: 'Map Unmodifiable & Update Aman',
      body: 'Gunakan map.update(key, (v) => v + 1, ifAbsent: () => 1) untuk menambah counter tanpa cek containsKey() manual.',
      codeLabel: 'Dart · Map Update Counter',
      code: `final hitung = <String, int>{};
for (final k in ['a', 'b', 'a']) {
  hitung.update(k, (v) => v + 1, ifAbsent: () => 1);
}
print(hitung); // Output: {a: 2, b: 1}`,
      tip: 'Gunakan List.unmodifiable() saat mengekspos list internal agar kode luar tidak mengubahnya diam-diam.',
    },
  ],
  'dt-7': [
    {
      title: 'Mixins (with) untuk Berbagi Perilaku Lintas Class',
      body: 'Dart hanya mendukung single inheritance (extends 1 class), tetapi mixin memungkinkan sebuah class meminjam sekumpulan method/properti dari banyak mixin sekaligus memakai kata kunci with.',
      codeLabel: 'Dart · Mixin Logger',
      code: `mixin Logger {
  void log(String pesan) => print('[LOG] $pesan');
}

class AuthService with Logger {
  void login() => log('Login berhasil');
}

AuthService().login(); // Output: [LOG] Login berhasil`,
      tip: 'Gunakan kata kunci "mixin class" jika suatu tipe harus bisa dipakai baik sebagai mixin maupun class biasa.',
    },
    {
      title: 'Factory Constructor (Cache & fromJson)',
      body: 'Berbeda dari constructor biasa, factory constructor boleh mengembalikan instance yang sudah ada (cache/singleton) atau subclass berbeda—paling populer untuk factory User.fromJson(Map<String, dynamic> json).',
      codeLabel: 'Dart · Factory fromJson',
      code: `class User {
  final String nama;
  User(this.nama);
  factory User.fromJson(Map<String, dynamic> json) =>
      User(json['nama'] as String? ?? 'Tamu');
}`,
      tip: 'Validasi tipe field JSON saat parsing agar perubahan skema API langsung terdeteksi jelas.',
    },
  ],
  'dt-8': [
    {
      title: 'Menghindari UI Freeze dengan Isolate.run()',
      body: 'Dart berjalan di satu event loop thread utama. Untuk pekerjaan CPU berat (parsing JSON puluhan megabyte, manipulasi gambar, enkripsi), jalankan di isolate terpisah memakai Isolate.run() (atau compute() di Flutter) agar animasi tetap mulus 60/120fps.',
      codeLabel: 'Dart · Parsing JSON Berat di Isolate',
      code: `import 'dart:convert';
import 'dart:isolate';

Future<Map<String, dynamic>> parseBesar(String rawJson) {
  return Isolate.run(() => jsonDecode(rawJson) as Map<String, dynamic>);
}`,
      tip: 'Jangan memanggil Isolate.run() untuk JSON kecil beberapa kilobyte karena overhead komunikasi antar isolate justru lebih mahal daripada parsing langsung.',
    },
    {
      title: 'Streaming vs Decoding Penuh',
      body: 'Untuk payload sedang, jsonDecode di isolate sudah cukup cepat. Kirim hanya data primitif/serializable ke dalam isolate.',
      codeLabel: 'Dart · Fallback Aman jsonDecode',
      code: `try {
  final data = jsonDecode('{"ok":true}');
  print(data['ok']); // Output: true
} on FormatException {
  print('JSON tidak valid');
}`,
      tip: 'Tangkap FormatException secara spesifik saat mem-parsing string JSON dari sumber eksternal.',
    },
  ],

  // =========================================================================
  // Flutter (fl-1 .. fl-8)
  // =========================================================================
  'fl-1': [
    {
      title: 'Everything is a Widget: Stateless vs Stateful',
      body: 'Hampir seluruh elemen di Flutter—teks, padding, layout, tema, bahkan halaman—adalah Widget. Gunakan StatelessWidget jika tampilannya hanya bergantung pada parameter constructor. Gunakan StatefulWidget jika UI harus berubah sebagai respons interaksi lokal memakai setState().',
      codeLabel: 'Flutter · Kartu Stateless Sederhana',
      code: `class KartuInfo extends StatelessWidget {
  final String judul;
  const KartuInfo({super.key, required this.judul});

  @override
  Widget build(BuildContext context) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Text(judul, style: Theme.of(context).textTheme.titleMedium),
      ),
    );
  }
}`,
      tip: 'Tambahkan const di depan widget statis (SizedBox, Icon, Padding, Text tetap) agar Flutter tidak membangun ulang objek yang sama tiap frame.',
    },
    {
      title: 'Menjaga method build() Tetap Cepat & Bersih',
      body: 'method build() bisa dipanggil berkali-kali dalam satu detik (terutama saat animasi atau keyboard muncul). Jangan pernah menaruh fetch API atau pembuatan controller baru di dalam build().',
      codeLabel: 'Flutter · Menjalankan Side Effect Sekali di initState',
      code: `// @override
// void initState() { super.initState(); muatDataAwal(); }`,
      tip: 'Pecah widget besar menjadi class Widget kecil terpisah (bukan helper method _buildHeader()) agar Flutter bisa mengoptimalkan rebuild.',
    },
  ],
  'fl-2': [
    {
      title: 'Row, Column, Expanded & Mencegah Overflow',
      body: 'Di dalam Row atau Column, teks panjang atau child lebar bisa memicu garis kuning-hitam "RenderFlex overflowed". Bungkus child fleksibel dengan Expanded (mengisi sisa ruang) atau Flexible (boleh mengecil). Gunakan SizedBox(height: 12) atau gap untuk spasi.',
      codeLabel: 'Flutter · Baris Kartu Anti-Overflow',
      code: `Row(
  children: [
    const Icon(Icons.book),
    const SizedBox(width: 12),
    const Expanded(
      child: Text('Judul kursus yang sangat panjang tidak akan overflow', overflow: TextOverflow.ellipsis),
    ),
  ],
)`,
      tip: 'Jangan menaruh ListView di dalam Column tanpa Expanded (atau shrinkWrap: true), karena keduanya sama-sama meminta tinggi tak terbatas.',
    },
    {
      title: 'ListView.builder untuk Performa Ribuan Item',
      body: 'ListView(children: [...]) langsung membangun semua item sekaligus. Untuk daftar panjang atau dinamis, selalu gunakan ListView.builder / ListView.separated agar hanya item yang tampak di layar yang dibuat.',
      codeLabel: 'Flutter · ListView.separated',
      code: `ListView.separated(
  itemCount: items.length,
  separatorBuilder: (_, __) => const Divider(height: 1),
  itemBuilder: (context, i) => ListTile(title: Text(items[i])),
)`,
      tip: 'Gunakan Key (ValueKey(item.id)) pada item stateful di dalam list agar posisinya tidak tertukar saat dihapus/diurutkan.',
    },
  ],
  'fl-3': [
    {
      title: 'Siklus Hidup StatefulWidget & Wajib dispose()',
      body: 'Urutan utama: createState -> initState (sekali saat lahir) -> build -> didUpdateWidget -> dispose (saat dihapus). Setiap controller atau listener yang dibuat (TextEditingController, AnimationController, ScrollController, StreamSubscription) WAJIB ditutup di dispose() agar tidak terjadi memory leak.',
      codeLabel: 'Flutter · Cleanup Controller di dispose()',
      code: `@override
void dispose() {
  _controller.dispose();
  super.dispose();
}`,
      tip: 'Di initState(), panggil super.initState() di baris pertama; di dispose(), panggil super.dispose() di baris terakhir.',
    },
    {
      title: 'Navigasi Push/Pop & Guard mounted',
      body: 'Gunakan Navigator.push() untuk membuka halaman baru dan Navigator.pop(context, hasil) untuk kembali sambil mengirim nilai. Setelah proses await, selalu periksa if (!mounted) return; sebelum memakai context.',
      codeLabel: 'Flutter · Navigasi Aman',
      code: `final hasil = await Navigator.push<bool>(
  context,
  MaterialPageRoute(builder: (_) => const DetailPage()),
);
if (!context.mounted) return;
if (hasil == true) {
  ScaffoldMessenger.of(context).showSnackBar(
    const SnackBar(content: Text('Tersimpan!')),
  );
}`,
      tip: 'Untuk aplikasi dengan banyak rute & deep linking web/mobile, gunakan package go_router.',
    },
  ],
  'fl-4': [
    {
      title: 'FutureBuilder & Menyimpan Future di State',
      body: 'Jebakan paling umum FutureBuilder: memanggil FutureBuilder(future: fetchApi(), ...) langsung di dalam build(). Setiap kali widget rebuild, API akan terpanggil ulang terus-menerus! Simpan objek Future di variabel state pada initState().',
      codeLabel: 'Flutter · Pola FutureBuilder Benar',
      code: `late final Future<String> _dataFuture;

@override
void initState() {
  super.initState();
  _dataFuture = muatProfil(); // hanya dipanggil sekali!
}

// Di dalam build():
FutureBuilder<String>(
  future: _dataFuture,
  builder: (context, snap) {
    if (snap.connectionState == ConnectionState.waiting) {
      return const CircularProgressIndicator();
    }
    if (snap.hasError) return Text('Gagal: \${snap.error}');
    return Text(snap.data ?? '-');
  },
)`,
      tip: 'Pastikan menangani 3 kondisi snapshot: loading (waiting), error (hasError), dan data kosong.',
    },
    {
      title: 'StreamBuilder untuk Data Real-Time',
      body: 'Sama seperti FutureBuilder, simpan instance Stream di state atau ViewModel (jangan buat stream baru di build()) agar langganan tidak terputus dan dibuat ulang setiap frame.',
      codeLabel: 'Flutter · Cek Data StreamBuilder',
      code: `// StreamBuilder<int>(stream: _counterStream, builder: (ctx, snap) => Text('\${snap.data ?? 0}'))`,
      tip: 'Untuk aplikasi skala menengah-besar, pertimbangkan Riverpod (FutureProvider/StreamProvider) yang mengelola caching dan error lebih rapi.',
    },
  ],
  'fl-5': [
    {
      title: 'Tema Material 3 Terpusat dengan ColorScheme.fromSeed',
      body: 'Jangan meng-hardcode hex warna di puluhan widget. Bangun satu ThemeData Material 3 menggunakan ColorScheme.fromSeed(seedColor: ...) untuk mode terang dan gelap, lalu akses lewat Theme.of(context).colorScheme.primary.',
      codeLabel: 'Flutter · Tema Terpusat Terang & Gelap',
      code: `MaterialApp(
  theme: ThemeData(
    useMaterial3: true,
    colorScheme: ColorScheme.fromSeed(seedColor: Colors.teal),
  ),
  darkTheme: ThemeData(
    useMaterial3: true,
    colorScheme: ColorScheme.fromSeed(seedColor: Colors.teal, brightness: Brightness.dark),
  ),
  home: const HomePage(),
);`,
      tip: 'Mengambil warna dari colorScheme otomatis menjamin kontras teks/latar tetap terbaca baik di mode terang maupun gelap.',
    },
    {
      title: 'Layout Responsif dengan LayoutBuilder & ConstrainedBox',
      body: 'Gunakan LayoutBuilder saat widget perlu mengubah tata letak berdasarkan lebar wadahnya sendiri (misal 1 kolom di ponsel, 2–3 kolom di tablet). Batasi lebar konten form/artikel dengan ConstrainedBox(constraints: BoxConstraints(maxWidth: 720)).',
      codeLabel: 'Flutter · Breakpoint dengan LayoutBuilder',
      code: `LayoutBuilder(
  builder: (context, constraints) {
    final isWide = constraints.maxWidth >= 700;
    return isWide ? const RowLayout() : const ColumnLayout();
  },
)`,
      tip: 'Utamakan LayoutBuilder daripada MediaQuery.of(context).size untuk komponen reusable agar bekerja baik di split-screen dan pane tablet.',
    },
  ],
  'fl-6': [
    {
      title: 'Validasi Form dengan GlobalKey<FormState>',
      body: 'Bungkus TextFormField di dalam Form(key: _formKey) dan tulis validator pada tiap field (mengembalikan string pesan error jika tidak valid, atau null jika valid). Panggil _formKey.currentState!.validate() saat tombol submit ditekan.',
      codeLabel: 'Flutter · Form Validasi Lengkap',
      code: `final _formKey = GlobalKey<FormState>();
final _emailCtrl = TextEditingController();

Form(
  key: _formKey,
  child: Column(
    children: [
      TextFormField(
        controller: _emailCtrl,
        keyboardType: TextInputType.emailAddress,
        validator: (v) => (v == null || !v.contains('@')) ? 'Email tidak valid' : null,
      ),
      ElevatedButton(
        onPressed: () {
          if (_formKey.currentState!.validate()) {
            // proses _emailCtrl.text.trim()
          }
        },
        child: const Text('Kirim'),
      ),
    ],
  ),
)`,
      tip: 'Wajib panggil _emailCtrl.dispose() di dalam dispose() StatefulWidget.',
    },
    {
      title: 'UX Keyboard & AutovalidateMode',
      body: 'Atur textInputAction: TextInputAction.next agar tombol Enter di keyboard mobile langsung melompat ke kolom berikutnya, dan pakai AutovalidateMode.onUserInteraction agar pesan merah tidak muncul sebelum pengguna selesai mengetik.',
      codeLabel: 'Flutter · Tombol Tutup Keyboard',
      code: `FocusScope.of(context).unfocus();`,
      tip: 'Tambahkan SingleChildScrollView di sekitar form panjang supaya tidak overflow saat keyboard virtual muncul.',
    },
  ],
  'fl-7': [
    {
      title: 'Animasi Implisit (AnimatedContainer & AnimatedOpacity)',
      body: 'Untuk sebagian besar transisi UI, kamu tidak perlu AnimationController manual. Cukup ganti Container/Opacity dengan AnimatedContainer/AnimatedOpacity lalu beri duration dan curve—Flutter otomatis menganimasikan perubahan nilai setiap setState().',
      codeLabel: 'Flutter · AnimatedContainer Halus',
      code: `AnimatedContainer(
  duration: const Duration(milliseconds: 220),
  curve: Curves.easeOutCubic,
  width: aktif ? 200 : 120,
  height: 48,
  decoration: BoxDecoration(
    color: aktif ? Colors.teal : Colors.grey.shade300,
    borderRadius: BorderRadius.circular(aktif ? 24 : 12),
  ),
)`,
      tip: 'Gunakan AnimatedSwitcher dengan ValueKey berbeda pada child untuk efek cross-fade saat mengganti status atau angka.',
    },
    {
      title: 'Transisi Mulus Antar Halaman dengan Hero',
      body: 'Bungkus gambar/ikon di halaman asal dan halaman tujuan dengan widget Hero(tag: item.id, child: ...) menggunakan tag yang identik dan unik—Flutter otomatis menerbangkan elemen tersebut selama navigasi.',
      codeLabel: 'Flutter · Hero Widget',
      code: `Hero(
  tag: 'cover-\${kursus.id}',
  child: Image.asset(kursus.cover, width: 120),
)`,
      tip: 'Pastikan tidak ada dua widget Hero dengan tag yang sama pada layar yang sama karena akan melempar exception.',
    },
  ],
  'fl-8': [
    {
      title: 'Pemisahan State & Widget (ValueNotifier / Riverpod)',
      body: 'Untuk aplikasi kecil, setState() dan ValueNotifier/ChangeNotifier bawaan Flutter sudah sangat memadai tanpa dependency tambahan. Saat state perlu dibagi ke banyak layar dan butuh caching/testing mudah, naikkan ke Riverpod atau BLoC.',
      codeLabel: 'Flutter · Reaktif Ringan dengan ValueListenableBuilder',
      code: `final hitung = ValueNotifier<int>(0);

ValueListenableBuilder<int>(
  valueListenable: hitung,
  builder: (_, val, __) => Text('Nilai: $val'),
)`,
      tip: 'ValueListenableBuilder hanya me-rebuild bagian kecil UI yang mendengar perubahan, jauh lebih hemat daripada setState() di seluruh halaman.',
    },
    {
      title: 'Widget Testing Praktis dengan flutter_test',
      body: 'Uji komponen UI tanpa emulator memakai testWidgets(). Gunakan pumpWidget() untuk merender, tester.tap() untuk mensimulasikan klik, pump() untuk memajukan frame, dan expect(find.text(...), findsOneWidget) untuk memverifikasi hasil.',
      codeLabel: 'Flutter · Unit/Widget Test Counter',
      code: `testWidgets('counter bertambah saat ditekan', (tester) async {
  await tester.pumpWidget(const MaterialApp(home: CounterPage()));
  expect(find.text('0'), findsOneWidget);

  await tester.tap(find.byIcon(Icons.add));
  await tester.pump();
  expect(find.text('1'), findsOneWidget);
});`,
      tip: 'Jalankan flutter test di terminal untuk memverifikasi seluruh unit test dan widget test dengan cepat.',
    },
  ],
};
