export default function ShowcaseTalents() {
  const skills = ["Python Dev", "Javascript", "Front End", "Back End", "iOS Development", "+12"];
  return (
    <section className="bg-gray-50 py-20 px-6">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1">
          <span className="inline-block border border-blue-400 text-blue-500 text-xs px-3 py-1 rounded-full mb-4">
            Custom Profile
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            Showcase Your Talents
          </h2>
          <p className="text-gray-500 text-sm leading-relaxed">
            Personalize your profile with everything that makes you unique. Add
            an introductory video and other media for a personal touch that
            stands out to employers and candidates.
          </p>
        </div>
        <div className="flex-1 relative">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden max-w-xs mx-auto">
            <div className="bg-purple-500 h-24 relative flex items-center justify-center">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                <span className="text-purple-500 text-lg">P</span>
              </div>
              <p className="absolute top-2 left-3 text-white text-xs font-semibold">102 Jobs Completed</p>
              <div className="absolute -bottom-6 left-4 w-12 h-12 rounded-full bg-gray-300 border-2 border-white flex items-center justify-center">
                <span className="text-gray-600 font-bold">D</span>
              </div>
            </div>
            <div className="pt-8 px-4 pb-4">
              <div className="flex items-center gap-3 bg-gray-50 rounded-xl p-3 mb-3">
                <div className="w-8 h-8 rounded-full bg-orange-400 flex items-center justify-center text-white text-xs font-bold">C</div>
                <div>
                  <p className="text-xs text-gray-400">Past Client Feedback</p>
                  <p className="text-sm font-semibold text-gray-800">Best Developer Ever!</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span key={skill} className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
