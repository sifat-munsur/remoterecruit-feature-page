export default function Footer() {
  return (
    <footer className="bg-blue-700 py-10 px-6">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">

        {/* Logo */}
        <div className="text-white font-bold text-xl leading-tight">
          <span className="text-cyan-400">Remote</span>
          <br />
          <span>Recruit</span>
        </div>

        {/* Social Icons */}
        <div className="flex items-center gap-4">
          {["f", "in", "ig", "tw", "sc"].map((s) => (
            <div key={s} className="w-8 h-8 rounded-full border border-white border-opacity-40 flex items-center justify-center cursor-pointer hover:bg-white hover:bg-opacity-20 transition">
              <span className="text-white text-xs">{s}</span>
            </div>
          ))}
        </div>

      </div>

      {/* Bottom RR logo */}
      <div className="text-center mt-8">
        <span className="text-white text-opacity-30 text-2xl font-bold opacity-20">RR</span>
      </div>
    </footer>
  );
}
