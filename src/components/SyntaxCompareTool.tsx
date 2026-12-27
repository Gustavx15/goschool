import { useState } from 'react';
import { ArrowLeftRight } from 'lucide-react';

type LangId = 'python' | 'javascript' | 'go' | 'php' | 'java' | 'rust';

interface LangSnippets {
  label: string;
  variable: string;
  condition: string;
  loop: string;
  func: string;
  list: string;
}

const SNIPPETS: Record<LangId, LangSnippets> = {
  python: {
    label: 'Python',
    variable: `nama = "Nadia"\numur = 20\naktif = True`,
    condition: `if skor >= 80:\n    print("Lulus")\nelse:\n    print("Ulangi")`,
    loop: `for i in range(5):\n    print(i)`,
    func: `def tambah(a, b):\n    return a + b`,
    list: `bahasa = ["Python", "Go"]\nbahasa.append("Rust")`,
  },
  javascript: {
    label: 'JavaScript',
    variable: `const nama = "Nadia";\nlet umur = 20;\nconst aktif = true;`,
    condition: `if (skor >= 80) {\n  console.log("Lulus");\n} else {\n  console.log("Ulangi");\n}`,
    loop: `for (let i = 0; i < 5; i++) {\n  console.log(i);\n}`,
    func: `const tambah = (a, b) => a + b;`,
    list: `const bahasa = ["JS", "Go"];\nbahasa.push("Rust");`,
  },
  go: {
    label: 'Go',
    variable: `nama := "Nadia"\numur := 20\naktif := true`,
    condition: `if skor >= 80 {\n    fmt.Println("Lulus")\n} else {\n    fmt.Println("Ulangi")\n}`,
    loop: `for i := 0; i < 5; i++ {\n    fmt.Println(i)\n}`,
    func: `func tambah(a, b int) int {\n    return a + b\n}`,
    list: `bahasa := []string{"Go", "JS"}\nbahasa = append(bahasa, "Rust")`,
  },
  php: {
    label: 'PHP',
    variable: `$nama = "Nadia";\n$umur = 20;\n$aktif = true;`,
    condition: `if ($skor >= 80) {\n    echo "Lulus";\n} else {\n    echo "Ulangi";\n}`,
    loop: `for ($i = 0; $i < 5; $i++) {\n    echo $i;\n}`,
    func: `function tambah($a, $b) {\n    return $a + $b;\n}`,
    list: `$bahasa = ["PHP", "Go"];\n$bahasa[] = "Rust";`,
  },
  java: {
    label: 'Java',
    variable: `String nama = "Nadia";\nint umur = 20;\nboolean aktif = true;`,
    condition: `if (skor >= 80) {\n    System.out.println("Lulus");\n} else {\n    System.out.println("Ulangi");\n}`,
    loop: `for (int i = 0; i < 5; i++) {\n    System.out.println(i);\n}`,
    func: `int tambah(int a, int b) {\n    return a + b;\n}`,
    list: `var bahasa = new ArrayList<>(List.of("Java", "Go"));\nbahasa.add("Rust");`,
  },
  rust: {
    label: 'Rust',
    variable: `let nama = "Nadia";\nlet mut umur = 20;\nlet aktif = true;`,
    condition: `if skor >= 80 {\n    println!("Lulus");\n} else {\n    println!("Ulangi");\n}`,
    loop: `for i in 0..5 {\n    println!("{}", i);\n}`,
    func: `fn tambah(a: i32, b: i32) -> i32 {\n    a + b\n}`,
    list: `let mut bahasa = vec!["Rust", "Go"];\nbahasa.push("Python");`,
  },
};

const TOPICS: { key: keyof Omit<LangSnippets, 'label'>; label: string }[] = [
  { key: 'variable', label: 'Variabel' },
  { key: 'condition', label: 'Percabangan (if/else)' },
  { key: 'loop', label: 'Perulangan (for)' },
  { key: 'func', label: 'Fungsi' },
  { key: 'list', label: 'Array / List' },
];

const LANG_OPTIONS = Object.keys(SNIPPETS) as LangId[];

export function SyntaxCompareTool() {
  const [left, setLeft] = useState<LangId>('python');
  const [right, setRight] = useState<LangId>('go');

  const swap = () => {
    setLeft(right);
    setRight(left);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-3">
        <select
          value={left}
          onChange={(e) => setLeft(e.target.value as LangId)}
          aria-label="Bahasa kiri"
          className="flex-1 rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs font-bold text-[#1E293B] outline-none focus:border-teal-500"
        >
          {LANG_OPTIONS.map((id) => (
            <option key={id} value={id}>
              {SNIPPETS[id].label}
            </option>
          ))}
        </select>
        <button
          type="button"
          onClick={swap}
          aria-label="Tukar bahasa"
          className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white text-slate-600 transition hover:border-teal-400 hover:text-teal-700"
        >
          <ArrowLeftRight className="h-4 w-4" />
        </button>
        <select
          value={right}
          onChange={(e) => setRight(e.target.value as LangId)}
          aria-label="Bahasa kanan"
          className="flex-1 rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs font-bold text-[#1E293B] outline-none focus:border-teal-500"
        >
          {LANG_OPTIONS.map((id) => (
            <option key={id} value={id}>
              {SNIPPETS[id].label}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-3">
        {TOPICS.map((t) => (
          <div key={t.key} className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white">
            <div className="border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2 text-xs font-black text-[#1E293B]">
              {t.label}
            </div>
            <div className="grid gap-0 md:grid-cols-2">
              <div className="border-b border-[#E2E8F0] p-3 md:border-b-0 md:border-r">
                <div className="mb-1.5 text-[10px] font-black uppercase tracking-wide text-teal-700">
                  {SNIPPETS[left].label}
                </div>
                <pre className="overflow-x-auto rounded-xl bg-slate-900 p-3 font-mono text-xs leading-relaxed text-teal-200">
                  {SNIPPETS[left][t.key]}
                </pre>
              </div>
              <div className="p-3">
                <div className="mb-1.5 text-[10px] font-black uppercase tracking-wide text-sky-700">
                  {SNIPPETS[right].label}
                </div>
                <pre className="overflow-x-auto rounded-xl bg-slate-900 p-3 font-mono text-xs leading-relaxed text-sky-200">
                  {SNIPPETS[right][t.key]}
                </pre>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
