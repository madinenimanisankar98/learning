export type LanguageInfo = {
  slug: string;
  name: string;
  icon: string;
};

export const LANGUAGES: LanguageInfo[] = [
  { slug: "python", name: "Python", icon: "🐍" },
  { slug: "java", name: "Java", icon: "☕" },
  { slug: "c", name: "C", icon: "🔧" },
  { slug: "cpp", name: "C++", icon: "⚙️" },
  { slug: "javascript", name: "JavaScript", icon: "🟨" },
  { slug: "typescript", name: "TypeScript", icon: "🔷" },
  { slug: "csharp", name: "C#", icon: "🟪" },
  { slug: "go", name: "Go", icon: "🐹" },
  { slug: "ruby", name: "Ruby", icon: "💎" },
  { slug: "php", name: "PHP", icon: "🐘" },
  { slug: "kotlin", name: "Kotlin", icon: "🟣" },
  { slug: "r", name: "R", icon: "📈" },
];

export function findLanguage(slug: string): LanguageInfo | undefined {
  return LANGUAGES.find((language) => language.slug === slug);
}

const EXTENSIONS: Record<string, string> = {
  python: "py",
  java: "java",
  c: "c",
  "c++": "cpp",
  cpp: "cpp",
  javascript: "js",
  typescript: "ts",
  csharp: "cs",
  "c#": "cs",
  go: "go",
  ruby: "rb",
  php: "php",
  kotlin: "kt",
  r: "r",
};

export function extensionFor(language: string): string {
  return EXTENSIONS[language.trim().toLowerCase()] ?? "txt";
}
