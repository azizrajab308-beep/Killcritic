export default function KillCriticWebsite() { return ( <div className="bg-black text-white min-h-screen font-sans"> {/* NAVBAR */} <header className="flex justify-between items-center px-6 py-4 border-b border-zinc-800 sticky top-0 bg-black/80 backdrop-blur"> <h1 className="text-2xl font-black text-green-400">KILLCRITIC</h1> <nav className="flex gap-6 text-sm text-gray-300"> <a href="#tournaments">Tournaments</a> <a href="#leaderboard">Leaderboard</a> <a href="#games">Games</a> <a href="#join" className="text-green-400 font-bold">Join</a> </nav> </header>

{/* HERO */}
  <section className="h-screen flex flex-col justify-center items-center text-center px-6 relative">
    <div className="absolute inset-0 bg-gradient-to-br from-green-500/20 via-transparent to-blue-500/20" />
    
    <h1 className="text-6xl md:text-8xl font-black z-10">KILLCRITIC</h1>
    <p className="mt-6 text-xl text-gray-300 max-w-2xl z-10">
      Compete across every game. Build your global gaming identity.
    </p>
    
    <button className="mt-10 px-8 py-4 bg-green-500 text-black font-bold rounded-2xl z-10 hover:scale-105 transition">
      Start Competing
    </button>
  </section>

  {/* GAMES */}
  <section id="games" className="py-24 px-6">
    <h2 className="text-4xl font-black text-center mb-12">Supported Games</h2>
    <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
      {['eFootball','DLS','PUBG Mobile','Free Fire','EA FC','COD Mobile'].map((game, i) => (
        <div key={i} className="p-6 border border-zinc-800 rounded-2xl bg-zinc-900 hover:border-green-500 transition">
          <h3 className="text-xl font-bold text-green-400">{game}</h3>
          <p className="text-gray-400 mt-2">Compete and rank globally</p>
        </div>
      ))}
    </div>
  </section>

  {/* TOURNAMENTS */}
  <section id="tournaments" className="py-24 px-6 bg-zinc-950">
    <h2 className="text-4xl font-black text-center mb-12">Live Tournaments</h2>
    <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
      {[1,2,3].map((t) => (
        <div key={t} className="p-6 rounded-2xl bg-black border border-zinc-800">
          <div className="h-32 bg-gradient-to-br from-green-500/20 to-blue-500/20 rounded-xl mb-4" />
          <h3 className="font-bold text-lg">Tournament {t}</h3>
          <p className="text-gray-400 text-sm mt-2">Join battles and climb rankings</p>
        </div>
      ))}
    </div>
  </section>

  {/* LEADERBOARD */}
  <section id="leaderboard" className="py-24 px-6">
    <h2 className="text-4xl font-black text-center mb-12">Global Leaderboard</h2>
    <div className="max-w-3xl mx-auto border border-zinc-800 rounded-2xl p-6">
      {[
        ['ShadowX', '12450 XP'],
        ['KingRage', '11820 XP'],
        ['GhostMVP', '11200 XP']
      ].map((p, i) => (
        <div key={i} className="flex justify-between py-4 border-b border-zinc-800">
          <span className="font-bold">{p[0]}</span>
          <span className="text-green-400">{p[1]}</span>
        </div>
      ))}
    </div>
  </section>

  {/* CTA */}
  <section id="join" className="py-32 text-center relative">
    <div className="absolute inset-0 bg-gradient-to-t from-green-500/20 to-transparent" />
    <h2 className="text-5xl font-black">Join the Future of Gaming</h2>
    <p className="text-gray-400 mt-4">One account. Every game. Global competition.</p>
    <button className="mt-8 px-10 py-4 bg-green-500 text-black font-bold rounded-2xl hover:scale-105 transition">
      Create Account
    </button>
  </section>

  {/* FOOTER */}
  <footer className="py-10 text-center text-gray-500 border-t border-zinc-800">
    © 2026 KILLCRITIC. Built for gamers.
  </footer>
</div>

); }
