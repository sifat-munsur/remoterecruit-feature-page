export default function Navbar() {
  return (
    <nav className="absolute top-0 left-0 w-full flex items-center justify-between px-8 py-5 z-10">
      <div className="text-white font-bold text-xl leading-tight">
        <span className="text-cyan-400">Remote</span>
        <br />
        <span>Recruit</span>
      </div>
      <div className="flex items-center gap-4">
        <button className="text-white text-sm">Sign In</button>
        <button className="border border-white text-white text-sm px-5 py-2 rounded-full">
          Sign Up
        </button>
      </div>
    </nav>
  );
}
