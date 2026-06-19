export default function Hero() {
  return (
    <section className="relative bg-blue-700 text-white text-center pt-36 pb-32 px-6 overflow-hidden">
      <h1 className="text-3xl md:text-5xl font-bold mb-6 relative z-10">
        RemoteRecruit Difference
      </h1>
      <p className="max-w-xl mx-auto text-sm text-blue-100 leading-relaxed relative z-10">
        RemoteRecruit is connecting the world with an easy-to-use platform that
        lets full-time, part-time, and freelance workers showcase their talents
        to businesses that need them. With no paywalls, no fees, and no
        barriers, there is nothing but you, your talents, and the next step in
        your career.
      </p>
      <div className="absolute bottom-0 left-0 w-full">
        <svg viewBox="0 0 1440 120" xmlns="http://www.w3.org/2000/svg">
          <path fill="#f9fafb" d="M0,80 C360,140 1080,0 1440,80 L1440,120 L0,120 Z" />
        </svg>
      </div>
    </section>
  );
}
