import { ChevronRight } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <main className="grow">
        <div className="conatiner mx-auto">
            {/* Seção Hero */}

            <section className="flex flex-col gap-4 items-center bg-orange-50 py-10">
                <h1 className="text-5xl font-bold">Receitas deliciosas</h1>
                <p className="text-xl">Descubra receitas simples e saborosas para todas as ocasiões!</p>

                <Link className="bg-orange-600 hover:bg-orange-700 transition-colors text-white font-bold rounded-lg px-3 py-2 drop-shadow-lg" href="/receitas">
                    Ver todas as receitas 
                </Link>
            </section>

            {/* Receitas em destaque */}
            <section>
                <h2>Receitas em destaque</h2>

                {/* Cards de receitas */}
                <Link href="/receitas">
                    Ver todas as receitas
                    <ChevronRight />
                </Link>
            </section>
        </div>
    </main>
  );
}
