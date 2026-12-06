import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import KidsGame from "@/components/kids/KidsGame";

export default function KidsPage() {
  return (
    <main className="mx-auto max-w-3xl space-y-8 px-6 py-10">
      <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-secondary dark:text-accent">
        <ArrowLeft size={16} /> Home
      </Link>
      <div>
        <h1 className="text-3xl font-bold">Kids Corner</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-300">
          Fun animated learning games for children aged 3 to 7. Pick a topic and tap the answers.
        </p>
      </div>
      <KidsGame />
    </main>
  );
}
