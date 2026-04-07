import ScrollAnimation from "@/components/ScrollAnimation";
import Link from "next/link";

export default function Home() {
  return (
    <main className="bg-black min-h-screen font-sans selection:bg-red-900 selection:text-white">
      <ScrollAnimation>
        {/* Frame 1 content - Hero */}
        <section className="h-screen w-full flex flex-col items-center justify-center p-8">
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-red-500 via-rose-600 to-red-900 mb-6 drop-shadow-2xl text-center">
            POMEBANK
          </h1>
          <p className="text-xl md:text-3xl text-zinc-200 font-light tracking-wide max-w-2xl text-center drop-shadow-md">
            The ancient elixir for modern cellular rejuvenation.
          </p>
          <div className="mt-32 flex flex-col items-center opacity-80 animate-bounce">
            <span className="text-xs md:text-sm tracking-widest uppercase mb-4 text-zinc-300 font-semibold bg-black/50 px-4 py-1 rounded-full backdrop-blur-sm">
              Scroll to discover
            </span>
            <svg className="drop-shadow-lg text-white" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 5v14M19 12l-7 7-7-7" />
            </svg>
          </div>
        </section>

        {/* Frame 2 content */}
        <section className="h-screen w-full flex items-center justify-start p-8 md:p-24">
          <div className="max-w-xl">
            <h2 className="text-5xl md:text-7xl font-extrabold text-red-500 mb-6 drop-shadow-xl">
              Potent Antioxidants
            </h2>
            <p className="text-lg md:text-2xl text-zinc-300 font-light leading-relaxed drop-shadow-md p-6 rounded-2xl border border-white/5">
              Extracted from the deepest ruby-red arils, our formulation contains 3x more antioxidants than green tea. Protecting your body at the cellular level against oxidative stress.
            </p>
          </div>
        </section>

        {/* Frame 3 content */}
        <section className="h-screen w-full flex items-center justify-end p-8 md:p-24 text-right">
          <div className="max-w-xl flex flex-col items-end">
            <h2 className="text-4xl md:text-6xl font-extrabold text-rose-500 mb-6 drop-shadow-xl">
              Heart Health Restored
            </h2>
            <p className="text-lg md:text-2xl text-zinc-300 font-light leading-relaxed drop-shadow-md p-6 rounded-2xl border border-white/5">
              Clinical studies reveal that daily intake promotes cardiovascular integrity, improving blood flow and reducing arterial plaque formation naturally and effectively.
            </p>
          </div>
        </section>

        {/* Frame 4 content */}
        <section className="h-screen w-full flex flex-col items-center justify-center p-8">
          <div className="absolute inset-0 bg-red-900/10 pointer-events-none mix-blend-overlay"></div>
          <h2 className="text-5xl md:text-8xl font-black text-white mb-12 drop-shadow-2xl z-10 decoration-red-600 underline decoration-8 underline-offset-8">
            Pure. Potent.
          </h2>
          <Link href="/experience" className="z-10 px-12 py-6 bg-gradient-to-r from-red-600 to-rose-800 rounded-full text-2xl font-bold tracking-widest text-white uppercase hover:scale-110 transition-transform duration-500 shadow-[0_0_60px_rgba(225,29,72,0.6)] cursor-pointer ring-4 ring-white/20">
            Experience the Miracle
          </Link>
        </section>
      </ScrollAnimation>
    </main>
  );
}
