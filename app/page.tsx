export default function LandingPage() {
  return (
    <main
      className="cinematic-bg min-h-screen text-white flex flex-col items-center justify-center px-6 py-10 relative overflow-hidden"
    >
      {/* Gate Animation Layers */}
      <div className="gate-container absolute inset-0">
        <div className="gate-door"></div>
        <div className="light-burst"></div>
        <div className="fog-layer"></div>
        <div className="embers"></div>
      </div>

      {/* Content */}
      <section className="max-w-3xl text-center space-y-10 relative z-10">

        <h1 className="text-6xl font-extrabold chrome-text tracking-widest fade-in">
          RAPYARD
        </h1>

        <p className="text-xl molten font-semibold fade-in-delay">
          THE FORGE IS OPEN. EVERY LEGEND STARTS AS A SPARK.
        </p>

        <div className="panel rounded-xl p-6 space-y-4 fade-in-delay">
          <h2 className="text-2xl font-bold">THE GATE</h2>
          <p className="text-white/70">
            Some are here to watch. Some are here to build. Some are here to battle.
            Some are here to learn. Whoever you are — welcome to The Yard.
          </p>
        </div>

        <div className="space-y-4 button-enter">
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full bg-white/10 border border-white/20 rounded px-4 py-3"
          />

          <button className="w-full py-3 rounded text-lg cinematic-btn">
            ENTER THE YARD
          </button>
        </div>

        <p className="text-white/40 text-sm tracking-widest fade-in-delay">
          BLEED THA BLOCK — THIS IS ONLY THE BEGINNING
        </p>

      </section>
    </main>
  );
}
