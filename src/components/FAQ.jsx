const faqs = [
  {
    q: "Do I have to sign a long-term contract?",
    a: "No contracts at all. RemoteRecruit is completely flexible. You can cancel or change your plan at any time with no penalties or hidden fees.",
  },
  {
    q: "Can I pay for a whole year?",
    a: "Yes! We offer annual billing which gives you two months free compared to monthly billing. Contact us to set that up.",
  },
  {
    q: "What if I need help?",
    a: "Our support team is available 24/7. You can reach us through live chat, email, or our help center at any time.",
  },
];

export default function FAQ() {
  return (
    <section className="bg-white py-16 px-6">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-10">
          Common Questions
        </h2>
        <div className="space-y-8">
          {faqs.map((faq) => (
            <div key={faq.q}>
              <h3 className="text-base font-bold text-gray-900 mb-2">{faq.q}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
        <button className="mt-10 border border-gray-300 text-gray-700 px-6 py-3 rounded-xl text-sm hover:border-blue-500 hover:text-blue-500 transition">
          More Questions
        </button>
      </div>
    </section>
  );
}
