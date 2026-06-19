export default function FeeFree() {
  const features = [
    "Up to 25 active job posts",
    "Premium Placement and Visibility",
    "Messaging anyone, unlimited",
    "Unlimited invites",
    "View all applicants",
    "Unlimited invites to jobseekers",
  ];
  return (
    <section className="bg-white py-20 px-6">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1 relative">
          <div className="bg-white rounded-2xl shadow-xl p-6 max-w-xs mx-auto relative">
            <div className="absolute -top-5 -right-5 w-14 h-14 bg-cyan-500 rounded-full flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-lg">RR</span>
            </div>
            <p className="text-xs text-gray-400 mb-1">Your Membership Tier</p>
            <h3 className="text-xl font-bold text-blue-600 mb-4">Premium</h3>
            <p className="text-xs font-semibold text-gray-400 uppercase mb-3">Features</p>
            <ul className="space-y-2 mb-6">
              {features.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm text-gray-700">
                  <span className="text-blue-500">V</span> {f}
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-3 bg-gray-50 rounded-xl p-3">
              <div className="w-8 h-8 bg-blue-700 rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-bold">P</span>
              </div>
              <div>
                <p className="text-xs text-gray-400">Upcoming Payment In...</p>
                <p className="text-sm font-semibold text-gray-800">14 Days - $79.99</p>
              </div>
            </div>
          </div>
        </div>
        <div className="flex-1">
          <span className="inline-block border border-green-400 text-green-500 text-xs px-3 py-1 rounded-full mb-4">
            Actually Fee Free
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            Fee-Free Forever
          </h2>
          <p className="text-gray-500 text-sm leading-relaxed">
            We do not charge you fees and we do not put up paywalls. We are the
            bridge that connects job opportunities with the best candidates,
            with no middleman involved.
          </p>
        </div>
      </div>
    </section>
  );
}
