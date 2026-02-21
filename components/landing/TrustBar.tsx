const items = [
  { icon: '🔒', text: 'End-to-End Encryption' },
  { icon: '🛡️', text: 'Zero-Trust Access' },
  { icon: '📋', text: 'Audit-Ready Logs' },
  { icon: '💊', text: 'GST & Drug Compliance' },
  { icon: '🤖', text: 'AI with Human Control' },
];

export default function TrustBar() {
  return (
    <section className="relative bg-gradient-to-br from-white via-gray-50 to-white border-y border-blue-500/20 py-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          {items.map((item) => (
            <div
              key={item.text}
              className="flex flex-col items-center justify-center text-center bg-gray-50 backdrop-blur-sm border border-gray-200 rounded-xl p-4 hover:bg-white hover:scale-105 hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-300"
            >
              <span className="text-2xl mb-2">{item.icon}</span>
              <span className="text-sm text-gray-600 font-medium">{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
