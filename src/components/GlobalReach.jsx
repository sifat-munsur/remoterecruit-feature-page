export default function GlobalReach() {
  return (
    <section className="bg-gray-50 py-20 px-6">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1">
          <span className="inline-block border border-blue-400 text-blue-500 text-xs px-3 py-1 rounded-full mb-4">
            Global Reach
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            The First Fully Global Job Board, Anywhere, Ever
          </h2>
          <p className="text-gray-500 text-sm leading-relaxed">
            RemoteRecruit connects candidates with opportunities around the world.
            With remote-first workforce, you need to find the best jobs and the
            best people for them, wherever they may be.
          </p>
        </div>
        <div className="flex-1 relative">
          <div className="bg-white rounded-2xl shadow-lg p-4 w-full max-w-xs mx-auto">
            <p className="text-xs text-gray-400 mb-2">Welcome Back</p>
            <h3 className="text-base font-bold text-gray-800 mb-3">Lets Find Work</h3>
            <div className="flex gap-2 mb-4">
              <button className="text-xs px-3 py-1 rounded-full bg-blue-600 text-white">All Jobs</button>
              <button className="text-xs px-3 py-1 rounded-full bg-gray-100 text-gray-500">Remote</button>
              <button className="text-xs px-3 py-1 rounded-full bg-gray-100 text-gray-500">Full-time</button>
            </div>
            <div className="flex items-center gap-3 border border-gray-100 rounded-xl p-3 mb-2">
              <div className="w-9 h-9 rounded-full bg-orange-400 flex items-center justify-center text-white font-bold">F</div>
              <div>
                <p className="text-xs text-blue-500">Python Developer</p>
                <p className="text-sm font-semibold text-gray-800">Felonious Gru</p>
              </div>
            </div>
            <div className="flex items-center gap-3 border border-gray-100 rounded-xl p-3 mb-2">
              <div className="w-9 h-9 rounded-full bg-purple-400 flex items-center justify-center text-white font-bold">M</div>
              <div>
                <p className="text-xs text-blue-500">Front End Wizard</p>
                <p className="text-sm font-semibold text-gray-800">Mel Muselphiem</p>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-4 -right-4 w-14 h-14 bg-cyan-500 rounded-full flex items-center justify-center shadow-lg">
            <span className="text-white font-bold text-lg">RR</span>
          </div>
        </div>
      </div>
    </section>
  );
}
