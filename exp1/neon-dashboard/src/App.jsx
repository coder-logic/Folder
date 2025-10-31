import React from "react";

export default function App() {
  const cards = [
    {
      title: "💡 Analytics",
      text: "Track live system performance and futuristic metrics in real time.",
    },
    {
      title: "🚀 Launch Pad",
      text: "Initiate hyperdrive, manage modules, or deploy drone fleets instantly.",
    },
    {
      title: "🧠 AI Control",
      text: "Interact with AI modules — voice commands, auto-scripts, and predictions.",
    },
  ];

  return (
    <div className="text-white min-h-screen flex flex-col items-center justify-center overflow-hidden relative"
      style={{
        background: "radial-gradient(circle at top left, #1e1b4b, #0f172a)",
        animation: "bgMove 10s infinite alternate",
      }}
    >
      <style>{`
        @keyframes bgMove {
          0% { background-position: left top; }
          100% { background-position: right bottom; }
        }
        .glass {
          backdrop-filter: blur(16px) saturate(180%);
          background-color: rgba(255, 255, 255, 0.1);
          border-radius: 1rem;
          border: 1px solid rgba(255, 255, 255, 0.3);
        }
        .neon-text {
          text-shadow: 0 0 10px #00ffff, 0 0 20px #00ffff, 0 0 40px #00ffff;
        }
        .glow:hover {
          box-shadow: 0 0 20px #38bdf8, 0 0 40px #0ea5e9;
          transform: scale(1.05);
        }
      `}</style>

      {/* Header */}
      <h1 className="text-5xl md:text-6xl font-bold neon-text mb-12 tracking-wide animate-pulse">
        ⚡ Cyber Dashboard ⚡
      </h1>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-4 w-full max-w-6xl">
        {cards.map((card, idx) => (
          <div key={idx} className="glass p-6 glow transition duration-300 cursor-pointer">
            <h2 className="text-2xl font-semibold mb-2">{card.title}</h2>
            <p className="text-gray-200">{card.text}</p>
          </div>
        ))}
      </div>

      {/* Floating Circles */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute w-64 h-64 bg-cyan-500 rounded-full blur-3xl opacity-30 animate-ping top-10 left-20"></div>
        <div className="absolute w-80 h-80 bg-purple-500 rounded-full blur-3xl opacity-30 animate-pulse bottom-10 right-20"></div>
      </div>

      {/* Footer */}
      <footer className="mt-16 text-sm text-gray-400">
        © 2025 NeonUI Labs — made with 💙 and Tailwind CSS
      </footer>
    </div>
  );
}
