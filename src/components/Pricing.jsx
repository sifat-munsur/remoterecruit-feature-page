export default function Pricing() {
  return (
    <section className="bg-gradient-to-b from-white to-blue-700 py-16 px-6">
      <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-900 mb-12">
        Help Is One Click Away
      </h2>

      <div className="max-w-3xl mx-auto flex flex-col md:flex-row gap-6 items-stretch">

        {/* Free Plan */}
        <div className="flex-1 bg-white rounded-2xl p-6 shadow-lg flex flex-col">
          <div className="mb-4">
            <p className="text-3xl font-bold text-cyan-500">Free</p>
            <p className="text-gray-400 text-sm">Basic</p>
          </div>
          <ul className="space-y-3 mb-6 flex-1">
            {["1 Active Job", "Basic List Placement", "Unlimited Job Applicants", "Invite Anyone to Apply to Your Jobs"].map((f, i) => (
              <li key={f} className={`flex items-center gap-2 text-sm ${i >= 2 ? "text-gray-300" : "text-gray-700"}`}>
                <span className={`text-base ${i >= 2 ? "text-gray-300" : "text-blue-500"}`}>✓</span>
                {f}
              </li>
            ))}
          </ul>
          <button className="w-full border-2 border-gray-200 text-gray-700 py-3 rounded-xl font-semibold hover:border-blue-500 hover:text-blue-500 transition">
            Get Started
          </button>
        </div>

        {/* Premium Plan */}
        <div className="flex-1 bg-white rounded-2xl p-6 shadow-xl flex flex-col">
          <div className="mb-4 flex items-start justify-between">
            <div>
              <p className="text-3xl font-bold text-blue-700">$79.99</p>
              <p className="text-gray-400 text-sm">Per Month</p>
            </div>
            <span className="bg-cyan-500 text-white text-xs px-3 py-1 rounded-full font-semibold">
              Premium
            </span>
          </div>
          <ul className="space-y-3 mb-6 flex-1">
            {["Unlimited Job Posts", "Instant Job Post Approval", "Premium List Placement", "Unlimited Job Applicants"].map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm text-gray-700">
                <span className="text-blue-500 text-base">✓</span>
                {f}
              </li>
            ))}
          </ul>
          <button className="w-full bg-blue-700 text-white py-3 rounded-xl font-semibold hover:bg-blue-800 transition">
            Get Started
          </button>
        </div>

      </div>
    </section>
  );
}
