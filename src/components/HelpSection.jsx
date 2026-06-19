export default function HelpSection() {
  return (
    <section className="bg-white py-16 px-6">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12">

        {/* Left: App Screenshot Mock */}
        <div className="flex-1 w-full">
          <div className="bg-blue-800 rounded-2xl overflow-hidden shadow-xl p-4">
            <p className="text-white text-xs mb-1">Welcome Max</p>
            <h3 className="text-white text-lg font-bold mb-4">Let's Find Work</h3>
            <div className="bg-white rounded-xl p-3 space-y-2">
              {["Senior UX Designer", "Senior UI/UX Designer", "Senior UI/UX Designer"].map((job, i) => (
                <div key={i} className="flex items-center gap-2 border border-gray-100 rounded-lg p-2">
                  <div className="w-7 h-7 rounded-full bg-blue-500 flex-shrink-0"></div>
                  <div>
                    <p className="text-xs font-semibold text-gray-800">{job}</p>
                    <p className="text-xs text-gray-400">needed for ongoing support</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Text */}
        <div className="flex-1">
          <p className="text-blue-500 text-sm mb-2">Are you ready?</p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight">
            Help is only a few clicks away!
          </h2>
          <p className="text-gray-500 text-sm mb-6 leading-relaxed">
            Click Below to get set up super quickly and find help now!
          </p>
          <button className="flex items-center gap-3 border-2 border-blue-500 text-blue-500 px-6 py-3 rounded-full font-semibold hover:bg-blue-500 hover:text-white transition">
            <span className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white">→</span>
            Get Started
          </button>
        </div>

      </div>
    </section>
  );
}
