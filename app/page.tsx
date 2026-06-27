export default function Home() {
  const endpoints = [
    { path: "/api/ascii", method: "POST", price: "$0.05", desc: "Image to ASCII art", tier: "standard" },
    { path: "/api/braille", method: "POST", price: "$0.05", desc: "Image to Braille Unicode", tier: "standard" },
    { path: "/api/pixelate", method: "POST", price: "$0.05", desc: "Pixelate image", tier: "standard" },
    { path: "/api/text-banner", method: "POST", price: "$0.05", desc: "Text to FIGlet banner", tier: "standard" },
    { path: "/api/color-ascii", method: "POST", price: "$0.10", desc: "ANSI-colored ASCII art", tier: "premium" },
    { path: "/api/unicode-block", method: "POST", price: "$0.10", desc: "Unicode block art with color", tier: "premium" },
    { path: "/api/list", method: "GET", price: "FREE", desc: "List all endpoints", tier: "free" },
  ];

  return (
    <main className="min-h-screen">
      {/* Nav */}
      <nav className="border-b border-white/10 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold">
              <span className="text-[#8B5CF6]">glyph</span>
              <span className="text-white">forge</span>
            </span>
          </div>
          <div className="flex items-center gap-6 text-sm text-white/60">
            <a href="#endpoints" className="hover:text-white transition">Endpoints</a>
            <a href="#pricing" className="hover:text-white transition">Pricing</a>
            <a href="#how" className="hover:text-white transition">How it works</a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 py-24 text-center">
        <div className="inline-block mb-6 px-3 py-1 rounded-full border border-[#8B5CF6]/30 bg-[#8B5CF6]/10 text-[#8B5CF6] text-xs font-medium">
          x402 Paid API &middot; Base Chain
        </div>
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          Images to text art.<br />
          <span className="text-[#8B5CF6]">Any format.</span>
        </h1>
        <p className="text-white/50 text-lg max-w-2xl mx-auto mb-10">
          Convert images to ASCII, Braille, Unicode blocks, and pixelated art.
          Pay-per-request with x402 micropayments. No API keys needed.
        </p>
        <a
          href="#endpoints"
          className="inline-flex items-center gap-2 bg-[#8B5CF6] hover:bg-[#7C3AED] text-white px-6 py-3 rounded-lg font-medium transition"
        >
          Explore endpoints
          <span className="text-lg">&darr;</span>
        </a>
      </section>

      {/* Stats bar */}
      <section className="border-y border-white/10 bg-white/[0.02]">
        <div className="max-w-6xl mx-auto px-6 py-8 grid grid-cols-3 gap-8 text-center">
          <div>
            <div className="text-3xl font-bold text-[#8B5CF6]">7</div>
            <div className="text-white/40 text-sm mt-1">Endpoints</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-[#8B5CF6]">4</div>
            <div className="text-white/40 text-sm mt-1">Art formats</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-[#8B5CF6]">$0.05</div>
            <div className="text-white/40 text-sm mt-1">Starting price</div>
          </div>
        </div>
      </section>

      {/* Endpoints */}
      <section id="endpoints" className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold mb-2">Endpoints</h2>
        <p className="text-white/40 mb-12">Image processing APIs with x402 micropayment protection.</p>

        {/* Standard tier */}
        <h3 className="text-sm font-medium text-white/30 uppercase tracking-wider mb-4">Standard &mdash; $0.05/request</h3>
        <div className="grid md:grid-cols-2 gap-4 mb-10">
          {endpoints.filter(e => e.tier === "standard").map((ep) => (
            <EndpointCard key={ep.path} {...ep} />
          ))}
        </div>

        {/* Premium tier */}
        <h3 className="text-sm font-medium text-white/30 uppercase tracking-wider mb-4">Premium &mdash; $0.10/request</h3>
        <div className="grid md:grid-cols-2 gap-4 mb-10">
          {endpoints.filter(e => e.tier === "premium").map((ep) => (
            <EndpointCard key={ep.path} {...ep} />
          ))}
        </div>

        {/* Free tier */}
        <h3 className="text-sm font-medium text-white/30 uppercase tracking-wider mb-4">Free</h3>
        <div className="grid md:grid-cols-2 gap-4">
          {endpoints.filter(e => e.tier === "free").map((ep) => (
            <EndpointCard key={ep.path} {...ep} />
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="border-t border-white/10 bg-white/[0.02]">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <h2 className="text-3xl font-bold mb-12 text-center">How it works</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "1", title: "Upload", desc: "Send a base64-encoded image to any endpoint." },
              { step: "2", title: "402", desc: "Server returns a 402 Payment Required with price details." },
              { step: "3", title: "Sign", desc: "Your wallet signs the x402 payment header automatically." },
              { step: "4", title: "Convert", desc: "Image is processed and text art is returned." },
            ].map((s) => (
              <div key={s.step} className="text-center">
                <div className="w-10 h-10 rounded-full bg-[#8B5CF6]/20 text-[#8B5CF6] font-bold flex items-center justify-center mx-auto mb-4">
                  {s.step}
                </div>
                <div className="font-semibold mb-2">{s.title}</div>
                <div className="text-white/40 text-sm">{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold mb-12 text-center">Pricing</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { name: "Standard", price: "$0.05", features: ["ASCII art", "Braille art", "Image pixelation", "FIGlet banners"], accent: false },
            { name: "Premium", price: "$0.10", features: ["Color ASCII art", "Unicode block art", "ANSI true color output", "Higher detail"], accent: true },
            { name: "Free", price: "$0.00", features: ["List all endpoints", "Font listing", "No payment needed"], accent: false },
          ].map((tier) => (
            <div
              key={tier.name}
              className={`rounded-xl p-6 border ${
                tier.accent
                  ? "border-[#8B5CF6] bg-[#8B5CF6]/10"
                  : "border-white/10 bg-white/[0.02]"
              }`}
            >
              <div className="text-sm text-white/40 mb-1">{tier.name}</div>
              <div className="text-3xl font-bold mb-6">{tier.price}<span className="text-white/30 text-base">/request</span></div>
              <ul className="space-y-3">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-white/60">
                    <span className="text-[#8B5CF6]">&#10003;</span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 px-6 py-8">
        <div className="max-w-6xl mx-auto flex items-center justify-between text-sm text-white/30">
          <span className="font-bold text-white/50">
            <span className="text-[#8B5CF6]">glyph</span>forge
          </span>
          <span>x402 micropayments on Base</span>
        </div>
      </footer>
    </main>
  );
}

function EndpointCard({ path, method, price, desc }: { path: string; method: string; price: string; desc: string }) {
  return (
    <div className="rounded-lg border border-white/10 bg-white/[0.02] p-5 hover:border-[#8B5CF6]/30 transition">
      <div className="flex items-center justify-between mb-3">
        <code className="text-sm text-[#8B5CF6] font-mono">{path}</code>
        <div className="flex items-center gap-2">
          <span className="text-xs px-2 py-0.5 rounded bg-white/10 text-white/60">{method}</span>
          <span className="text-xs px-2 py-0.5 rounded bg-[#8B5CF6]/20 text-[#8B5CF6] font-medium">{price}</span>
        </div>
      </div>
      <p className="text-sm text-white/40">{desc}</p>
    </div>
  );
}
