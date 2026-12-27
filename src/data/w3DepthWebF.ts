import type { LessonCard } from './types';

/**
 * Gelombang Konten F — Pendalaman materi ala W3Schools untuk Tailwind CSS, Vue.js, dan Laravel.
 * Setiap lesson mendapat kartu tambahan berisi anatomi sintaks, referensi utility/directive/artisan,
 * contoh kode utuh + output/perilaku yang diharapkan, serta kesalahan umum pemula.
 */
export const W3_DEPTH_WEB_F: Record<string, LessonCard[]> = {
  // =========================================================================
  // Tailwind CSS (tw-1 .. tw-6)
  // =========================================================================
  'tw-1': [
    {
      title: 'Skala Spacing, Sizing & Filosofi Utility-First',
      body: 'Tailwind CSS membangun tampilan langsung dari class utilitas kecil yang masing-masing mewakili satu aturan CSS. Skala spacing-nya memakai kelipatan 4px (0.25rem): p-1 = 4px, p-2 = 8px, p-4 = 16px, p-6 = 24px, p-8 = 32px. Gunakan prefiks sisi yang tepat: px (kiri-kanan), py (atas-bawah), pt/pr/pb/pl, atau properti logis ps/pe (start/end untuk RTL).',
      codeLabel: 'HTML · Kartu Profil dengan Skala Spacing',
      code: `<article class="max-w-sm rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
  <h2 class="text-lg font-bold text-slate-900">Raka Pratama</h2>
  <p class="mt-1 text-sm text-slate-600">Frontend Engineer · Surabaya</p>
  <button class="mt-4 rounded-xl bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700">
    Lihat Portofolio
  </button>
</article>`,
      tip: 'Jangan menyusun nama class secara dinamis dengan string concatenation (misal "bg-" + warna + "-500") karena scanner Tailwind tidak akan mendeteksi dan membuangnya saat build produksi.',
    },
    {
      title: 'Kapan Ekstrak Komponen vs @apply',
      body: 'Jika pola class yang sama dipakai berulang di banyak tempat, prioritaskan mengekstraknya menjadi komponen (React/Vue/Blade) daripada sering memakai @apply di CSS. Dengan komponen, markup dan gaya tetap terpusat di satu tempat tanpa menambah ukuran file CSS.',
      codeLabel: 'HTML · Pemetaan Class Penuh yang Aman untuk Purge',
      code: `// BENAR: class ditulis utuh agar tetap ikut ter-generate saat build
const badgeColor = {
  ok: 'bg-emerald-100 text-emerald-800',
  warn: 'bg-amber-100 text-amber-800',
  err: 'bg-rose-100 text-rose-800',
};`,
      tip: 'Pakai space-y-4 atau gap-4 pada elemen induk daripada menulis mt-4 manual pada setiap elemen anak.',
    },
  ],
  'tw-2': [
    {
      title: 'Sistem Breakpoint Mobile-First (sm, md, lg, xl, 2xl)',
      body: 'Tailwind bersifat mobile-first: class tanpa prefiks berlaku untuk semua layar mulai dari ukuran terkecil. Prefiks breakpoint berlaku ke atas (min-width): sm (>=640px), md (>=768px), lg (>=1024px), xl (>=1280px), dan 2xl (>=1536px).',
      codeLabel: 'HTML · Grid Kartu Responsif 1 → 2 → 4 Kolom',
      code: `<section class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
  <div class="rounded-xl bg-white p-4 shadow-sm">Kartu 1</div>
  <div class="rounded-xl bg-white p-4 shadow-sm">Kartu 2</div>
  <div class="rounded-xl bg-white p-4 shadow-sm">Kartu 3</div>
  <div class="rounded-xl bg-white p-4 shadow-sm">Kartu 4</div>
</section>`,
      tip: 'Kesalahan umum: menulis sm:flex untuk mobile. Ingat, sm: baru aktif mulai lebar 640px ke atas—gaya mobile selalu ditulis TANPA prefiks.',
    },
    {
      title: 'Flexbox Ringkas & Penjajaran Navbar',
      body: 'Kombinasi paling sering dipakai di antarmuka modern adalah flex items-center justify-between gap-4 untuk navbar, dan flex-col sm:flex-row agar grup tombol menumpuk rapi di ponsel lalu sejajar mendatar di layar lebih lebar.',
      codeLabel: 'HTML · Header Responsif Bersih',
      code: `<header class="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
  <a href="/" class="font-extrabold text-teal-600">GoSchool</a>
  <nav class="hidden items-center gap-6 md:flex">
    <a href="/kelas" class="text-sm font-medium text-slate-700 hover:text-teal-600">Kelas</a>
    <a href="/lab" class="text-sm font-medium text-slate-700 hover:text-teal-600">Lab</a>
  </nav>
</header>`,
      tip: 'Tambahkan min-w-0 pada anak flex yang berisi teks panjang agar class truncate (ellipsis) bisa bekerja dengan benar.',
    },
  ],
  'tw-3': [
    {
      title: 'Dark Mode & State Variants (hover, focus-visible, group)',
      body: 'Gunakan varian dark: untuk menentukan warna mode gelap langsung di sebelah warna mode terang (bg-white dark:bg-slate-900). Untuk interaksi aksesibel, utamakan focus-visible: dibanding menghapus outline. Varian group memungkinkan elemen anak berubah gaya saat elemen induk di-hover.',
      codeLabel: 'HTML · Kartu Interaktif dengan group-hover & dark:',
      code: `<a href="/kursus" class="group block rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-teal-400 focus-visible:outline-2 focus-visible:outline-teal-500 dark:border-slate-800 dark:bg-slate-900">
  <h3 class="font-bold text-slate-900 group-hover:text-teal-600 dark:text-slate-100">
    Belajar Tailwind
  </h3>
  <p class="mt-1 text-sm text-slate-600 dark:text-slate-400">
    Bangun UI responsif tanpa keluar dari HTML.
  </p>
</a>`,
      tip: 'Tersedia juga varian peer untuk menata elemen saudara berdasarkan status checkbox/input (misal peer-checked:bg-teal-600).',
    },
    {
      title: 'Varian Disabled, Active & Motion-Safe',
      body: 'Beri umpan balik visual yang jelas pada tombol saat tidak aktif memakai disabled:opacity-50 disabled:cursor-not-allowed. Untuk animasi atau transisi halus, bungkus dengan motion-safe: agar pengguna dengan preferensi reduced motion tetap nyaman.',
      codeLabel: 'HTML · Tombol Aksesibel & Responsif Sentuhan',
      code: `<button type="submit" class="rounded-xl bg-teal-600 px-5 py-2.5 font-semibold text-white transition active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none">
  Simpan Perubahan
</button>`,
      tip: 'Jangan lupa menyertakan transisi warna/transform (transition duration-150) agar perubahan hover dan active terasa halus.',
    },
  ],
  'tw-4': [
    {
      title: 'Arbitrary Values [...] untuk Kasus Presisi',
      body: 'Ketika nilai desain berada di luar skala default Tailwind, gunakan kurung siku [...] untuk menulis nilai CSS persis tanpa membuka file stylesheet terpisah—misalnya grid-cols-[240px_1fr], max-w-[1440px], atau text-[clamp(1.5rem,3vw,2.5rem)].',
      codeLabel: 'HTML · Layout Dashboard dengan Arbitrary Grid',
      code: `<div class="grid min-h-screen grid-cols-1 md:grid-cols-[260px_1fr]">
  <aside class="border-r border-slate-200 p-4">Sidebar</aside>
  <main class="mx-auto w-full max-w-[1200px] p-6">
    <h1 class="text-[clamp(1.75rem,3vw,2.75rem)] leading-tight font-extrabold">
      Judul Responsif Mulus
    </h1>
  </main>
</div>`,
      tip: 'Di dalam kurung siku arbitrary values, ganti spasi CSS dengan garis bawah (_) agar Tailwind tetap mengenalinya sebagai satu nama class.',
    },
    {
      title: 'Line-Height, Tracking & Tipografi Bersih',
      body: 'Pasangkan ukuran font dengan tinggi baris yang sesuai: heading besar rapat (leading-tight tracking-tight), sedangkan paragraf isi lega (leading-relaxed max-w-prose) supaya mata tidak lelah saat membaca artikel panjang.',
      codeLabel: 'HTML · Gaya Artikel Nyaman Dibaca',
      code: `<article class="max-w-prose space-y-4 text-base leading-relaxed text-slate-700 dark:text-slate-300">
  <h1 class="text-3xl leading-tight font-extrabold tracking-tight text-slate-900 dark:text-white">
    Panduan Desain Modern
  </h1>
  <p>Panjang baris ideal untuk teks bacaan berkisar antara 60 hingga 75 karakter.</p>
</article>`,
      tip: 'Class max-w-prose otomatis membatasi lebar teks di kisaran 65ch agar selalu nyaman dibaca di monitor lebar.',
    },
  ],
  'tw-5': [
    {
      title: 'Design Token dengan @theme di Tailwind v4',
      body: 'Tailwind v4 memindahkan konfigurasi utama dari tailwind.config.js langsung ke file CSS lewat direktif @import "tailwindcss"; dan blok @theme. Setiap variabel yang dideklarasikan di @theme (seperti --color-brand) otomatis menghasilkan utility bg-brand, text-brand, dan border-brand.',
      codeLabel: 'CSS · Konfigurasi @theme Tailwind v4',
      code: `@import "tailwindcss";

@theme {
  --color-brand: #14b8a6;
  --color-brand-dark: #0f766e;
  --font-display: "Plus Jakarta Sans", system-ui, sans-serif;
  --radius-card: 1rem;
}`,
      tip: 'Pada mode dark berbasis class (.dark) di Tailwind v4, definisikan @custom-variant dark (&:where(.dark, .dark *)); agar varian dark: mengikuti toggle tombol tema.',
    },
    {
      title: 'Konsistensi Token Semantik vs Warna Mentah',
      body: 'Daripada menyebar hex warna seperti bg-[#14b8a6] di puluhan file, bungkus dalam token semantik (@theme --color-brand) supaya perubahan palet warna merek di masa depan cukup diedit di satu baris.',
      codeLabel: 'HTML · Menggunakan Token Kustom',
      code: `<button class="rounded-[var(--radius-card)] bg-brand px-4 py-2 text-white hover:bg-brand-dark">
  Mulai Belajar
</button>`,
      tip: 'Gunakan warna netral (slate/zinc) untuk teks dan batas kartu, lalu hemat warna merek hanya untuk CTA dan elemen fokus.',
    },
  ],
  'tw-6': [
    {
      title: 'Performa Build & Ukuran CSS Super Kecil',
      body: 'Tailwind hanya memasukkan class yang benar-benar ditemukan di file sumber ke dalam bundle produksi—biasanya di bawah 10–25 kB gzip bahkan untuk aplikasi besar. Pastikan seluruh folder template (src, app, components) tercakup dengan benar.',
      codeLabel: 'HTML · Helper Aksesibilitas sr-only',
      code: `<button type="button" aria-label="Buka notifikasi" class="rounded-lg p-2 hover:bg-slate-100">
  <span class="sr-only">Buka notifikasi</span>
  <svg aria-hidden="true" class="h-5 w-5" viewBox="0 0 24 24"></svg>
</button>`,
      tip: 'Class sr-only menyembunyikan teks secara visual tetapi tetap terbaca penuh oleh screen reader—sempurna untuk tombol ikon.',
    },
    {
      title: 'Skip Link & Kontras Warna WCAG',
      body: 'Tambahkan skip link tersembunyi (sr-only focus:not-sr-only) di bagian paling atas halaman agar pengguna keyboard bisa melompat langsung ke <main>. Pastikan teks normal memiliki rasio kontras minimal 4.5:1 terhadap latar belakangnya.',
      codeLabel: 'HTML · Skip Link Aksesibel',
      code: `<a href="#konten-utama" class="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-teal-600 focus:px-4 focus:py-2 focus:text-white">
  Loncat ke konten utama
</a>`,
      tip: 'Gunakan DevTools Contrast Checker atau Lab Dev Tools GoSchool untuk memastikan kombinasi warna teks dan background lulus standar WCAG AA.',
    },
  ],

  // =========================================================================
  // Vue.js (vue-1 .. vue-6)
  // =========================================================================
  'vue-1': [
    {
      title: 'Template Syntax, <script setup> & Reaktivitas ref()',
      body: 'Vue 3 merekomendasikan Composition API dengan <script setup>. Gunakan ref() untuk nilai reaktif (primitif maupun objek): di dalam script baca/tulis lewat .value (hitung.value++), tetapi di dalam <template> Vue otomatis membuka nilainya (cukup tulis {{ hitung }}). Gunakan reactive() hanya untuk objek datar bila tidak perlu mengganti seluruh referensinya.',
      codeLabel: 'Vue 3 · Counter Reaktif dengan <script setup>',
      code: `<script setup lang="ts">
import { ref } from 'vue';

const nama = ref('Dina');
const hitung = ref(0);
const tambah = () => { hitung.value++; };
</script>

<template>
  <div class="kartu">
    <h2>Halo, {{ nama }}</h2>
    <button @click="tambah">Klik: {{ hitung }}</button>
  </div>
</template>`,
      tip: 'Kesalahan umum: melakukan destructuring langsung pada objek reactive() (const { a } = state) memutus reaktivitas! Gunakan toRefs(state) jika perlu destructuring.',
    },
    {
      title: 'Referensi Direktif Inti (v-bind, v-on, v-model)',
      body: 'Shorthand direktif Vue: :src / :class menggantikan v-bind:, @click / @submit menggantikan v-on:, dan v-model membuat two-way binding pada input form. Gunakan modifier praktis seperti @submit.prevent (otomatis preventDefault()) dan v-model.trim / v-model.number.',
      codeLabel: 'Vue 3 · Form Input dengan v-model & Modifier',
      code: `<input v-model.trim="cari" placeholder="Cari bahasa..." />
<form @submit.prevent="simpan">
  <input v-model.number="umur" type="number" />
  <button type="submit" :disabled="!cari">Kirim</button>
</form>`,
      tip: 'Jangan pernah memakai v-html untuk menampilkan teks mentah dari input pengguna karena berisiko serangan XSS.',
    },
  ],
  'vue-2': [
    {
      title: 'v-if vs v-show & Rendering Daftar v-for',
      body: 'v-if benar-benar memasang/melepas elemen dari DOM (cocok untuk kondisi jarang berubah), sedangkan v-show hanya menyembunyikan lewat display: none (cocok untuk toggle cepat seperti tab/panel). Pada v-for, selalu sertakan :key unik berupa ID (bukan index array jika urutan bisa berubah).',
      codeLabel: 'Vue 3 · List Produk dengan Filter & Key Unik',
      code: `<template>
  <p v-if="daftar.length === 0">Belum ada data.</p>
  <ul v-else>
    <li v-for="item in daftar" :key="item.id">
      {{ item.nama }} — Rp{{ item.harga }}
    </li>
  </ul>
</template>`,
      tip: 'Aturan Vue 3: jangan menaruh v-if dan v-for pada elemen yang sama. Bungkus dengan <template v-for="..."> atau saring datanya di computed() terlebih dahulu.',
    },
    {
      title: 'Dynamic Class & Style Object Binding',
      body: 'Vue membuat kondisi class sangat rapi lewat sintaks objek :class="{ aktif: isAktif, error: hasError }" maupun array :class="[baseClass, isAktif ? \'bg-teal-600\' : \'bg-slate-200\']".',
      codeLabel: 'Vue 3 · Class Binding Dinamis',
      code: `<button :class="['btn', { 'btn-aktif': terpilih }]" @click="terpilih = !terpilih">
  Status: {{ terpilih ? 'Aktif' : 'Nonaktif' }}
</button>`,
      tip: 'Selalu pisahkan logika class panjang ke dalam computed() agar template tetap mudah dibaca sekilas.',
    },
  ],
  'vue-3': [
    {
      title: 'computed() untuk Nilai Turunan yang Di-cache',
      body: 'computed() menghitung nilai turunan berdasarkan state reaktif dan otomatis meng-cache hasilnya—tidak akan dihitung ulang selama dependensinya tidak berubah. Berbeda dengan method biasa yang selalu dijalankan ulang di setiap render.',
      codeLabel: 'Vue 3 · Total Keranjang dengan computed()',
      code: `<script setup lang="ts">
import { computed, ref } from 'vue';

const harga = ref([25000, 15000, 40000]);
const total = computed(() => harga.value.reduce((a, b) => a + b, 0));
</script>

<template>
  <p>Total: Rp{{ total.toLocaleString('id-ID') }}</p>
</template>`,
      tip: 'Pastikan fungsi di dalam computed() bersifat pure (hanya membaca dan mengembalikan nilai)—jangan melakukan fetch API atau mutasi state di dalamnya.',
    },
    {
      title: 'watch() vs watchEffect() untuk Efek Samping',
      body: 'Gunakan watch(sumber, (baru, lama) => ...) untuk menjalankan efek samping (fetch data, simpan ke localStorage) ketika nilai tertentu berubah. Gunakan watchEffect() jika ingin otomatis melacak semua ref yang dibaca di dalam callback.',
      codeLabel: 'Vue 3 · Debounce Pencarian dengan watch()',
      code: `<script setup lang="ts">
import { ref, watch } from 'vue';

const kueri = ref('');
watch(kueri, (nilaiBaru, _lama, onCleanup) => {
  const t = setTimeout(() => console.log('Cari:', nilaiBaru), 300);
  onCleanup(() => clearTimeout(t));
});
</script>`,
      tip: 'Memanfaatkan argumen onCleanup pada watch() mencegah request lama menimpa hasil pencarian yang lebih baru.',
    },
  ],
  'vue-4': [
    {
      title: 'Props & Emits Bertipe dengan TypeScript',
      body: 'Komunikasi di Vue mengikuti aliran satu arah: induk mengirim data ke anak lewat props (defineProps), dan anak mengirim peristiwa ke induk lewat emit (defineEmits). Jangan pernah memutasi prop langsung di dalam komponen anak.',
      codeLabel: 'Vue 3 · Child Component Typed Props & Emits',
      code: `<script setup lang="ts">
const props = defineProps<{ judul: string; selesai?: boolean }>();
const emit = defineEmits<{ (e: 'toggle'): void }>();
</script>

<template>
  <button @click="emit('toggle')">
    {{ props.selesai ? '[x]' : '[ ]' }} {{ props.judul }}
  </button>
</template>`,
      tip: 'Gunakan <slot /> di komponen pembungkus (Modal, Card) untuk menerima konten JSX/HTML fleksibel dari komponen induk.',
    },
    {
      title: 'Two-Way Binding Komponen Kustom (defineModel)',
      body: 'Di Vue 3.4+, makro defineModel() memangkas boilerplate props modelValue + emit update:modelValue sehingga membuat komponen input kustom jauh lebih singkat.',
      codeLabel: 'Vue 3.4+ · Input Kustom dengan defineModel',
      code: `<script setup lang="ts">
const model = defineModel<string>({ default: '' });
</script>

<template>
  <input v-model="model" class="rounded border px-3 py-2" />
</template>`,
      tip: 'Jaga komponen tetap kecil dan fokus pada satu tanggung jawab agar mudah dipakai ulang di banyak halaman.',
    },
  ],
  'vue-5': [
    {
      title: 'Konfigurasi Vue Router & Route Guard',
      body: 'Vue Router memetakan URL ke komponen halaman SPA. Gunakan <RouterLink to="/kelas"> untuk navigasi tanpa reload, lazy import () => import("./views/KelasView.vue") untuk memecah bundle, dan beforeEach guard untuk melindungi halaman yang membutuhkan login.',
      codeLabel: 'Vue Router · Dynamic Route & Lazy Load',
      code: `import { createRouter, createWebHistory } from 'vue-router';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: () => import('./views/HomeView.vue') },
    { path: '/kelas/:slug', component: () => import('./views/KelasView.vue') },
  ],
});

router.beforeEach((to) => {
  if (to.meta.auth && !localStorage.getItem('token')) return '/login';
});`,
      tip: 'Di dalam komponen, panggil useRoute() untuk membaca params/query saat ini, dan useRouter() untuk navigasi programatik (router.push).',
    },
    {
      title: 'Menangkap Halaman 404 dengan Catch-All Route',
      body: 'Tambahkan rute { path: "/:pathMatch(.*)*", component: NotFoundView } di akhir daftar routes agar pengguna yang membuka URL salah tetap melihat halaman 404 yang rapi.',
      codeLabel: 'Vue Router · Navigasi Programatik',
      code: `import { useRouter } from 'vue-router';
const router = useRouter();
router.push({ path: '/kelas/vue' });`,
      tip: 'Pada server produksi (Nginx/Cloudflare/Vercel), pastikan semua path non-aset diarahkan kembali ke index.html (SPA fallback).',
    },
  ],
  'vue-6': [
    {
      title: 'Pinia Store (Setup Store Style) & storeToRefs',
      body: 'Pinia adalah state management resmi Vue 3. Setup Store memakai fungsi yang mirip <script setup> (ref jadi state, computed jadi getter, function jadi action). Saat mengambil state/getter dengan destructuring di komponen, WAJIB bungkus dengan storeToRefs(store) agar reaktivitas tidak hilang.',
      codeLabel: 'Pinia · Store Keranjang Ringkas',
      code: `import { defineStore } from 'pinia';
import { computed, ref } from 'vue';

export const useCartStore = defineStore('cart', () => {
  const items = ref<string[]>([]);
  const total = computed(() => items.value.length);
  function add(item: string) { items.value.push(item); }
  return { items, total, add };
});`,
      tip: 'Action (fungsi seperti add) boleh langsung di-destructure dari store—hanya state dan getter yang membutuhkan storeToRefs().',
    },
    {
      title: 'Composables untuk Logika yang Dipakai Ulang',
      body: 'Composable di Vue adalah fungsi berawalan "use" yang mengembalikan ref/computed/method (padanan Custom Hook di React), ideal untuk membungkus fitur seperti useDebounce, useFetch, atau useTheme.',
      codeLabel: 'Vue 3 · Composable useCounter',
      code: `import { ref } from 'vue';

export function useCounter(awal = 0) {
  const count = ref(awal);
  const inc = () => { count.value++; };
  return { count, inc };
}`,
      tip: 'Selalu bersihkan event listener atau timer di dalam onUnmounted() saat menulis composable agar bebas memory leak.',
    },
  ],

  // =========================================================================
  // Laravel (lv-1 .. lv-8)
  // =========================================================================
  'lv-1': [
    {
      title: 'Routing, Resource Controller & Perintah Artisan',
      body: 'Di Laravel, rute web didefinisikan di routes/web.php dan rute API di routes/api.php. Gunakan Route Model Binding ({siswa}) agar Laravel otomatis mencari record di database dan mengembalikan 404 jika tidak ada. Generator php artisan make:model Siswa -mcr membuat Model, Migration, dan Resource Controller sekaligus.',
      codeLabel: 'PHP · Laravel Route & Controller Ringkas',
      code: `// routes/api.php
use Illuminate\\Support\\Facades\\Route;
use App\\Http\\Controllers\\SiswaController;

Route::apiResource('siswa', SiswaController::class);

// Di terminal:
// php artisan make:model Siswa -mcr
// php artisan route:list`,
      tip: 'Selalu beri nama rute (->name("siswa.show")) agar URL tidak di-hardcode di Blade atau redirect.',
    },
    {
      title: 'Dependency Injection Otomatis di Controller',
      body: 'Service Container Laravel otomatis meng-inject class request, service, maupun model langsung melalui parameter constructor atau method controller.',
      codeLabel: 'PHP · Controller dengan Route Model Binding',
      code: `public function show(Siswa $siswa)
{
    return response()->json($siswa);
}`,
      tip: 'Jalankan php artisan serve untuk server dev lokal, dan php artisan tinker untuk bereksperimen langsung dengan Eloquent di terminal.',
    },
  ],
  'lv-2': [
    {
      title: 'Eloquent ORM: $fillable, Relasi & Migration Aman',
      body: 'Selalu definisikan properti $fillable pada Model untuk melindungi aplikasi dari celah Mass Assignment saat memakai Model::create($validated). Untuk relasi antar tabel, gunakan method hasMany(), belongsTo(), dan belongsToMany().',
      codeLabel: 'PHP · Model & Relasi Eloquent',
      code: `class Kelas extends Model
{
    protected $fillable = ['nama', 'tingkat'];

    public function siswa()
    {
        return $this->hasMany(Siswa::class);
    }
}

$kelas = Kelas::create(['nama' => '10A', 'tingkat' => 10]);`,
      tip: 'Jangan pernah memasukkan $request->all() langsung ke Model::create()—selalu oper $request->validated() hasil validasi.',
    },
    {
      title: 'Migration Terversi & Constraint Foreign Key',
      body: 'Migration berfungsi seperti Git untuk skema database. Gunakan foreignId("kelas_id")->constrained()->cascadeOnDelete() agar tipe kolom dan relasi foreign key sesuai standar.',
      codeLabel: 'PHP · Skema Migration Bersih',
      code: `Schema::create('siswa', function (Blueprint $table) {
    $table->id();
    $table->string('nama');
    $table->foreignId('kelas_id')->constrained('kelas')->restrictOnDelete();
    $table->timestamps();
});`,
      tip: 'Di server produksi jangan jalankan migrate:fresh (menghapus seluruh tabel)—selalu jalankan php artisan migrate --force.',
    },
  ],
  'lv-3': [
    {
      title: 'Validasi dengan Form Request & Mencegah N+1 Query',
      body: 'Untuk endpoint dengan aturan validasi kompleks, pisahkan aturan ke class Form Request (php artisan make:request StoreSiswaRequest) agar controller tetap ramping. Selalu gunakan eager loading with("kelas") saat membaca koleksi berelasi untuk mencegah masalah performa N+1 query.',
      codeLabel: 'PHP · Eager Loading & Validasi Ketat',
      code: `$validated = $request->validate([
    'nama' => ['required', 'string', 'min:3', 'max:100'],
    'email' => ['required', 'email', 'unique:siswa,email'],
]);

// Baik: hanya 2 query total (bukan N+1)
$daftar = Siswa::with('kelas:id,nama')->latest()->paginate(15);`,
      tip: 'Aktifkan Model::preventLazyLoading(!app()->isProduction()) di AppServiceProvider agar bug N+1 langsung terdeteksi saat development!',
    },
    {
      title: 'Middleware untuk Autentikasi & Rate Limiting',
      body: 'Middleware menyaring setiap request sebelum masuk ke controller—cocok untuk pengecekan login (auth:sanctum), peran admin, atau pembatasan spam request (throttle:60,1).',
      codeLabel: 'PHP · Grup Route Terlindungi Middleware',
      code: `Route::middleware(['auth:sanctum', 'throttle:60,1'])->group(function () {
    Route::get('/profil', [ProfilController::class, 'show']);
});`,
      tip: 'Selalu pisahkan logika otorisasi per record menggunakan Laravel Policy (php artisan make:policy).',
    },
  ],
  'lv-4': [
    {
      title: 'Blade Template, @csrf & Perlindungan XSS',
      body: 'Di Blade, sintaks kurung kurawal ganda {{ $nama }} otomatis memanggil htmlspecialchars() untuk mencegah XSS. Hanya gunakan {!! $html !!} jika sumber HTML benar-benar tepercaya/sudah disanitasi. Di setiap form POST/PUT/DELETE, wajib sertakan direktif @csrf.',
      codeLabel: 'Blade · Form Aman dengan @csrf & @method',
      code: `<form method="POST" action="{{ route('siswa.update', $siswa) }}">
  @csrf
  @method('PUT')
  <input name="nama" value="{{ old('nama', $siswa->nama) }}" required>
  @error('nama')
    <p class="text-sm text-rose-600">{{ $message }}</p>
  @enderror
  <button type="submit">Simpan</button>
</form>`,
      tip: 'Helper old("nama", $default) menjaga isi kolom tetap ada jika validasi server gagal dan halaman dikembalikan.',
    },
    {
      title: 'Blade Component (<x-card>) untuk UI Reusable',
      body: 'Pecah bagian UI yang sering berulang menjadi Blade Component di resources/views/components/ agar tampilan tetap konsisten tanpa duplikasi HTML.',
      codeLabel: 'Blade · Memanggil Komponen',
      code: `<x-kartu-kelas :judul="$kelas->nama">
  <p>Jumlah siswa: {{ $kelas->siswa_count }}</p>
</x-kartu-kelas>`,
      tip: 'Gunakan withCount("siswa") di query Eloquent agar Laravel menghitung relasi langsung di SQL tanpa memuat semua baris anaknya.',
    },
  ],
  'lv-5': [
    {
      title: 'API Resource untuk Membentuk Respons JSON Konsisten',
      body: 'Jangan mengembalikan objek Eloquent mentah ke API karena rawan membocorkan kolom sensitif atau berubah tanpa sengaja saat struktur tabel berubah. Gunakan JsonResource (php artisan make:resource SiswaResource) untuk mengontrol format JSON secara eksplisit.',
      codeLabel: 'PHP · SiswaResource',
      code: `class SiswaResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'nama' => $this->nama,
            'kelas' => $this->whenLoaded('kelas', fn () => $this->kelas->nama),
        ];
    }
}`,
      tip: 'whenLoaded() memastikan relasi hanya disisipkan jika sudah di-eager-load, sehingga tidak memicu lazy query tersembunyi.',
    },
    {
      title: 'Autentikasi Token dengan Laravel Sanctum',
      body: 'Sanctum ideal untuk autentikasi SPA dan aplikasi mobile: saat login berhasil, buat token lewat $user->createToken("mobile")->plainTextToken, lalu hapus token saat logout dengan $request->user()->currentAccessToken()->delete().',
      codeLabel: 'PHP · Logout & Cabut Token Sanctum',
      code: `public function logout(Request $request)
{
    $request->user()->currentAccessToken()->delete();
    return response()->json(['message' => 'Berhasil keluar']);
}`,
      tip: 'Untuk SPA di domain yang sama, Sanctum dapat memakai cookie HttpOnly + CSRF yang lebih aman daripada menyimpan token di localStorage.',
    },
  ],
  'lv-6': [
    {
      title: 'Factory & Seeder untuk Data Uji Realistis',
      body: 'Factory mendefinisikan template data palsu menggunakan Faker, sementara Seeder memanggil Factory untuk mengisi database pengembangan atau pengujian otomatis. Gunakan state() pada Factory untuk skenario khusus seperti ->nonaktif() atau ->admin().',
      codeLabel: 'PHP · Menggunakan Factory di Seeder & Test',
      code: `Siswa::factory()
    ->count(20)
    ->for($kelas)
    ->create();`,
      tip: 'Di Seeder yang mungkin dijalankan berulang kali, gunakan firstOrCreate() untuk akun admin default agar tidak gagal karena error duplicate unique key.',
    },
    {
      title: 'Menjalankan Seeder Terarah',
      body: 'Kamu bisa menjalankan satu file seeder spesifik tanpa mengulang seluruh database seeder memakai flag --class.',
      codeLabel: 'Terminal · Perintah Seeder',
      code: `php artisan db:seed --class=KelasSeeder`,
      tip: 'Jangan pernah memasukkan data produksi rahasia atau password lemah statis ke dalam Seeder publik.',
    },
  ],
  'lv-7': [
    {
      title: 'Local Query Scope untuk Query yang Sering Dipakai',
      body: 'Pindahkan filter Eloquent yang berulang (misal siswa aktif, nilai lulus) ke Local Scope (method berawalan scope di Model) supaya query tetap DRY dan mudah dirangkai.',
      codeLabel: 'PHP · Local Scope Aktif & Lulus',
      code: `class Siswa extends Model
{
    public function scopeAktif(Builder $q): Builder
    {
        return $q->where('aktif', true);
    }
}

$hasil = Siswa::aktif()->orderBy('nama')->get();`,
      tip: 'Biasakan menulis query filter di level SQL (Eloquent) bukan memfilter ribuan baris hasil ->get() memakai Collection PHP.',
    },
    {
      title: 'Collection Method Praktis Setelah Query',
      body: 'Setelah dataset kecil diambil, Collection Laravel menyediakan method ekspresif seperti pluck(), keyBy(), groupBy(), map(), dan filter()->values().',
      codeLabel: 'PHP · Mengolah Hasil Collection',
      code: `$namaList = $siswaCollection->pluck('nama');
$perKelas = $siswaCollection->groupBy('kelas_id');`,
      tip: 'Gunakan ->values() setelah ->filter() bila hasil Collection akan dikirim sebagai JSON array [...].',
    },
  ],
  'lv-8': [
    {
      title: 'Memindahkan Tugas Lambat ke Queue & Job',
      body: 'Jangan membuat pengguna menunggu pengiriman email, pembuatan PDF, atau kompresi gambar di dalam HTTP request utama. Masukkan pekerjaan itu ke Queue dengan Job (php artisan make:job KirimNotifJob) lalu jalankan worker di background.',
      codeLabel: 'PHP · Dispatch Job ke Queue',
      code: `KirimNotifJob::dispatch($user->id, 'Selamat datang!')->onQueue('emails');
// Jalankan worker:
// php artisan queue:work --tries=3`,
      tip: 'Buat kode Job bersifat idempotent (aman dijalankan ulang bila terjadi retry jaringan) agar email atau transaksi tidak terduplikasi.',
    },
    {
      title: 'Caching Cepat dengan Cache::remember()',
      body: 'Untuk data yang jarang berubah namun sering dibaca (daftar katalog, statistik ringkasan), bungkus query dengan Cache::remember() dan hapus cache dengan Cache::forget() saat data diperbarui.',
      codeLabel: 'PHP · Cache 10 Menit dengan remember()',
      code: `$statistik = Cache::remember('dashboard.stats', now()->addMinutes(10), function () {
    return [
        'total_siswa' => Siswa::count(),
        'total_kelas' => Kelas::count(),
    ];
});`,
      tip: 'Di produksi, jalankan php artisan optimize (cache config, route, view) untuk memangkas waktu bootstrap setiap request Laravel.',
    },
  ],
};
