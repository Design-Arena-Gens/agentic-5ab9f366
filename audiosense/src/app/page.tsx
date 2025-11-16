export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-x-0 top-[-20%] h-[50rem] bg-[radial-gradient(circle_at_top,rgba(147,197,253,0.25),rgba(8,47,73,0))]" />
        <div className="absolute -left-[30%] top-[40%] h-[28rem] w-[28rem] rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute -right-[25%] top-[10%] h-[26rem] w-[26rem] rounded-full bg-indigo-400/10 blur-3xl" />
        <div className="absolute bottom-[-20%] left-1/2 h-[40rem] w-[70rem] -translate-x-1/2 rounded-[30rem] bg-[linear-gradient(110deg,rgba(14,116,144,0.12),rgba(67,56,202,0.08),rgba(14,165,233,0.06))] blur-2xl" />
      </div>

      <header className="sticky top-0 z-30 px-6 pt-8 backdrop-blur-xl md:px-10 lg:px-16">
        <div className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-white/5 bg-white/5 px-6 py-4 shadow-[0_20px_60px_rgba(15,23,42,0.35)] backdrop-blur-2xl sm:px-8 sm:py-5">
          <div className="text-[1.35rem] font-medium tracking-[0.28em] uppercase text-slate-100">
            AudioSense
          </div>
          <nav className="hidden gap-8 text-sm text-slate-300 md:flex">
            <a className="transition-colors hover:text-white/90" href="#">
              Home
            </a>
            <a className="transition-colors hover:text-white/90" href="#">
              Analyze Audio
            </a>
            <a className="transition-colors hover:text-white/90" href="#">
              Insights
            </a>
            <a className="transition-colors hover:text-white/90" href="#">
              Modify Audio
            </a>
            <a className="transition-colors hover:text-white/90" href="#">
              About
            </a>
          </nav>
          <button className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.32em] text-slate-100 transition-colors hover:border-white/20 hover:bg-white/15 md:text-[0.7rem]">
            Launch
          </button>
        </div>
      </header>

      <main className="relative mx-auto flex max-w-6xl flex-col gap-28 px-6 pb-32 pt-16 md:px-10 lg:px-16">
        <section className="relative grid gap-12 lg:grid-cols-[minmax(0,1fr),0.9fr] lg:items-center">
          <div className="space-y-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.32em] text-cyan-200/90">
              Audio Intelligence
            </span>
            <div className="space-y-5">
              <h1 className="text-4xl font-medium leading-[1.15] text-slate-50 md:text-5xl lg:text-[3.35rem]">
                Intelligent Audio Analysis &amp; Enhancement
              </h1>
              <p className="max-w-xl text-base leading-relaxed text-slate-300 md:text-lg">
                Upload audio, understand its structure, and enhance it with
                AI-powered controls. AudioSense surfaces clarity, depth, and
                artistic balance through a premium, minimalist interface.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <button className="group flex items-center justify-center rounded-full bg-cyan-500/90 px-8 py-3 text-sm font-medium text-slate-950 transition-all hover:bg-cyan-400 hover:text-slate-900">
                Upload Audio
                <span className="ml-2 inline-block transition-transform group-hover:translate-x-1">
                  →
                </span>
              </button>
              <button className="rounded-full border border-white/10 bg-white/5 px-8 py-3 text-sm font-medium text-slate-100 transition-colors hover:border-white/20 hover:bg-white/10">
                Try Demo
              </button>
            </div>
            <div className="flex flex-wrap gap-6 text-sm text-slate-400">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-2.5 w-2.5 rounded-full bg-cyan-400" />
                Real-time spectral maps
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-flex h-2.5 w-2.5 rounded-full bg-indigo-400" />
                Adaptive mastering
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                Insightful breakdowns
              </div>
            </div>
          </div>

          <div className="relative flex items-center justify-center">
            <div className="absolute inset-0 -translate-y-16 rounded-full bg-gradient-to-tr from-cyan-500/20 via-indigo-500/10 to-transparent blur-3xl" />
            <div className="relative w-full max-w-lg overflow-hidden rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-[0_30px_80px_rgba(8,47,73,0.35)] backdrop-blur-xl">
              <div className="mb-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-cyan-500/20 text-cyan-200">
                    ◉
                  </span>
                  <div>
                    <p className="text-sm text-slate-200">Spectral Cloud</p>
                    <p className="text-xs text-slate-400">AI-enhanced focusing</p>
                  </div>
                </div>
                <div className="rounded-full border border-white/10 px-4 py-2 text-xs uppercase tracking-[0.28em] text-slate-300">
                  Live
                </div>
              </div>
              <div className="relative h-64 rounded-3xl bg-slate-900/80">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(64,224,208,0.25),_transparent_55%),radial-gradient(ellipse_at_bottom,_rgba(99,102,241,0.22),_transparent_60%)]" />
                <div className="absolute inset-6 grid grid-cols-12 gap-2">
                  {Array.from({ length: 12 }).map((_, index) => (
                    <div
                      key={index}
                      className="relative overflow-hidden rounded-full bg-white/5"
                    >
                      <div
                        className="absolute bottom-0 w-full rounded-full bg-gradient-to-t from-cyan-400/80 via-indigo-400/70 to-white/20 transition-all"
                        style={{
                          height: `${40 + Math.sin(index) * 25 + (index % 3) * 18}%`,
                          filter: "drop-shadow(0 0 12px rgba(59, 130, 246, 0.35))",
                        }}
                      />
                    </div>
                  ))}
                </div>
                <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-xs text-slate-400">
                  <span>Low Frequency</span>
                  <span>High Frequency</span>
                </div>
              </div>
              <div className="mt-6 grid gap-4 text-xs text-slate-300 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/5 bg-white/5 p-4">
                  <p className="text-slate-400">Noise Floor</p>
                  <p className="mt-1 text-lg text-cyan-200">-42 dB</p>
                </div>
                <div className="rounded-2xl border border-white/5 bg-white/5 p-4">
                  <p className="text-slate-400">Dynamic Range</p>
                  <p className="mt-1 text-lg text-indigo-300">13.4 LU</p>
                </div>
                <div className="rounded-2xl border border-white/5 bg-white/5 p-4">
                  <p className="text-slate-400">Stereo Spread</p>
                  <p className="mt-1 text-lg text-emerald-300">Wide</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="relative grid gap-10 rounded-[32px] border border-white/10 bg-white/5 p-10 shadow-[0_30px_80px_rgba(8,47,73,0.35)] backdrop-blur-xl lg:grid-cols-[0.9fr_minmax(0,1fr)]">
          <div className="space-y-5">
            <h2 className="text-2xl font-medium text-white md:text-3xl">
              Upload &amp; Analyze
            </h2>
            <p className="max-w-lg text-base leading-relaxed text-slate-300">
              Drag in your audio file to unlock nuanced insights. AudioSense
              identifies transients, tonal balance, silence, and dialogue clarity
              before recommending AI-guided enhancement pathways.
            </p>
            <div className="flex flex-wrap gap-4 text-xs uppercase tracking-[0.24em] text-slate-400">
              <span className="rounded-full border border-white/10 px-4 py-2">
                Lossless Ready
              </span>
              <span className="rounded-full border border-white/10 px-4 py-2">
                Secure Processing
              </span>
              <span className="rounded-full border border-white/10 px-4 py-2">
                AI Enhancements
              </span>
            </div>
          </div>
          <div className="relative flex flex-col gap-6 rounded-[26px] border border-dashed border-cyan-400/40 bg-slate-950/60 p-8 text-center shadow-[0_20px_50px_rgba(8,47,73,0.35)]">
            <div className="absolute inset-0 -z-10 rounded-[26px] bg-[conic-gradient(from_180deg_at_50%_50%,rgba(8,145,178,0.15),rgba(30,64,175,0.05),rgba(14,165,233,0.12))]" />
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl border border-white/10 bg-white/10 text-3xl text-cyan-200 shadow-[0_10px_30px_rgba(34,211,238,0.35)]">
              ⬈
            </div>
            <div>
              <p className="text-lg font-medium text-white">Drag &amp; Drop</p>
              <p className="mt-2 text-sm text-slate-400">
                Drop a file here or click to browse your library.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-slate-400">
              <span className="rounded-full bg-white/5 px-3 py-1">.mp3</span>
              <span className="rounded-full bg-white/5 px-3 py-1">.wav</span>
              <span className="rounded-full bg-white/5 px-3 py-1">.aiff</span>
            </div>
            <button className="mx-auto inline-flex items-center justify-center rounded-full bg-cyan-500/90 px-8 py-3 text-sm font-medium text-slate-950 transition-colors hover:bg-cyan-400">
              Analyze Audio
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
