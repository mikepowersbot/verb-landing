import Link from "next/link"

export const metadata = {
  title: "Brand Guidelines - VERB",
  description: "Complete brand identity guidelines for VERB productivity app.",
}

export default function BrandGuidelines() {
  return (
    <div className="min-h-screen bg-background">
      <header className="bg-secondary text-primary py-8 border-b-4 border-secondary">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <h1 className="font-heading text-3xl uppercase">Brand Guidelines</h1>
          <Link
            href="/"
            className="font-body text-sm underline hover:text-accent transition-colors"
          >
            ← Back to Home
          </Link>
        </div>
      </header>

      <main className="container mx-auto px-4 py-16">
        {/* Brand Identity */}
        <section className="mb-20">
          <h2 className="font-heading text-h1 text-text-dark uppercase mb-6">
            Brand Identity
          </h2>
          <div className="space-y-6 font-body text-lg">
            <div>
              <h3 className="font-heading text-h3 uppercase mb-2">Name</h3>
              <p className="text-5xl font-heading font-bold text-accent tracking-tighter">
                VERB
              </p>
            </div>
            <div>
              <h3 className="font-heading text-h3 uppercase mb-2">Tagline</h3>
              <p className="text-2xl italic">Stop planning. Start doing.</p>
            </div>
            <div>
              <h3 className="font-heading text-h3 uppercase mb-2">Purpose</h3>
              <p>
                A no-nonsense productivity tool that uses tactical urgency and minimalist design to combat analysis paralysis and force immediate action.
              </p>
            </div>
          </div>
        </section>

        {/* Logo Concept */}
        <section className="mb-20">
          <h2 className="font-heading text-h1 text-text-dark uppercase mb-6">
            Logo Concept
          </h2>
          <div className="bg-white border-4 border-secondary p-12 shadow-hard max-w-2xl">
            <div className="flex items-center gap-4 flex-wrap">
              <span className="font-heading text-7xl uppercase tracking-tighter text-text-dark">VERB</span>
              <span className="bg-accent text-white text-4xl font-bold w-12 h-12 flex items-center justify-center border-4 border-secondary">
                !
              </span>
            </div>
            <p className="font-body text-sm mt-6 text-gray-600">
              The word VERB in Oswald (all caps, condensed) paired with a red exclamation mark.
              The exclamation mark can be replaced with a red dot or other urgent symbol.
            </p>
          </div>
        </section>

        {/* Colors */}
        <section className="mb-20">
          <h2 className="font-heading text-h1 text-text-dark uppercase mb-6">
            Colors
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Primary White */}
            <div className="border-4 border-secondary shadow-hard">
              <div className="h-32 bg-primary border-b-4 border-secondary"></div>
              <div className="p-4 bg-white">
                <h3 className="font-heading text-xl uppercase">Primary</h3>
                <p className="font-mono text-sm mt-2">#FFFFFF</p>
                <p className="font-body text-sm mt-1 text-gray-600">
                  Pure white - emptiness, clarity
                </p>
                <p className="font-body text-xs mt-2">Use for backgrounds, text on black</p>
              </div>
            </div>

            {/* Secondary Black */}
            <div className="border-4 border-secondary shadow-hard">
              <div className="h-32 bg-secondary"></div>
              <div className="p-4 bg-white">
                <h3 className="font-heading text-xl uppercase">Secondary</h3>
                <p className="font-mono text-sm mt-2">#000000</p>
                <p className="font-body text-sm mt-1 text-gray-600">
                  Pure black - authority, finality
                </p>
                <p className="font-body text-xs mt-2">Use for borders, text, dark backgrounds</p>
              </div>
            </div>

            {/* Accent Red */}
            <div className="border-4 border-secondary shadow-hard">
              <div className="h-32 bg-accent"></div>
              <div className="p-4 bg-white">
                <h3 className="font-heading text-xl uppercase">Accent</h3>
                <p className="font-mono text-sm mt-2">#FF2A2A</p>
                <p className="font-body text-sm mt-1 text-gray-600">
                  Blood red - urgency, danger, action
                </p>
                <p className="font-body text-xs mt-2">Use for buttons, highlights, alerts</p>
              </div>
            </div>

            {/* Background Light Gray */}
            <div className="border-4 border-secondary shadow-hard">
              <div className="h-32 bg-background border-b-4 border-secondary"></div>
              <div className="p-4 bg-white">
                <h3 className="font-heading text-xl uppercase">Background</h3>
                <p className="font-mono text-sm mt-2">#F5F5F5</p>
                <p className="font-body text-sm mt-1 text-gray-600">
                  Light gray - neutral base
                </p>
                <p className="font-body text-xs mt-2">Use for page background</p>
              </div>
            </div>

            {/* Text Dark */}
            <div className="border-4 border-secondary shadow-hard">
              <div className="h-32 bg-text-dark"></div>
              <div className="p-4 bg-white">
                <h3 className="font-heading text-xl uppercase">Text Dark</h3>
                <p className="font-mono text-sm mt-2">#000000</p>
                <p className="font-body text-sm mt-1 text-gray-600">
                  Pure black text
                </p>
                <p className="font-body text-xs mt-2">Use on light backgrounds</p>
              </div>
            </div>

            {/* Text Light */}
            <div className="border-4 border-secondary shadow-hard">
              <div className="h-32 bg-text-light border-b-4 border-secondary"></div>
              <div className="p-4 bg-white">
                <h3 className="font-heading text-xl uppercase">Text Light</h3>
                <p className="font-mono text-sm mt-2">#FFFFFF</p>
                <p className="font-body text-sm mt-1 text-gray-600">
                  Pure white text
                </p>
                <p className="font-body text-xs mt-2">Use on dark backgrounds</p>
              </div>
            </div>
          </div>
        </section>

        {/* Typography */}
        <section className="mb-20">
          <h2 className="font-heading text-h1 text-text-dark uppercase mb-6">
            Typography
          </h2>

          <div className="space-y-12">
            {/* Oswald */}
            <div className="bg-white border-4 border-secondary p-8 shadow-hard">
              <h3 className="font-heading text-2xl uppercase mb-4">
                Oswald (Headings)
              </h3>
              <p className="font-body text-sm mb-6 text-gray-600">
                All caps, condensed sans-serif. Use for hero text, H1, H2, buttons, all uppercase headlines.
                <br />
                <a
                  href="https://fonts.google.com/specimen/Oswald"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent underline"
                >
                  Google Fonts Link
                </a>
              </p>
              <div className="space-y-4">
                <div>
                  <p className="text-sm font-bold uppercase mb-1">Hero Heading</p>
                  <p className="text-hero font-heading uppercase tracking-tight">
                    STOP SCROLLING
                  </p>
                  <p className="font-mono text-xs text-gray-500">96px / 6rem (64px mobile)</p>
                </div>
                <div>
                  <p className="text-sm font-bold uppercase mb-1">H1</p>
                  <p className="text-h1 font-heading uppercase tracking-tight">
                    Benefits
                  </p>
                  <p className="font-mono text-xs text-gray-500">72px / 4.5rem</p>
                </div>
                <div>
                  <p className="text-sm font-bold uppercase mb-1">H2</p>
                  <p className="text-h2 font-heading uppercase tracking-tight">
                    Testimonials
                  </p>
                  <p className="font-mono text-xs text-gray-500">48px / 3rem</p>
                </div>
                <div>
                  <p className="text-sm font-bold uppercase mb-1">Button</p>
                  <p className="text-xl font-heading uppercase tracking-wider">
                    DO IT NOW
                  </p>
                  <p className="font-mono text-xs text-gray-500">24px / 1.5rem</p>
                </div>
              </div>
            </div>

            {/* Courier Prime */}
            <div className="bg-secondary text-primary border-4 border-secondary p-8 shadow-hard">
              <h3 className="font-heading text-2xl uppercase mb-4 text-primary">
                Courier Prime (Body)
              </h3>
              <p className="font-body text-sm mb-6 text-gray-300">
                Monospace, raw, unpolished. Use for body copy, small text, input fields.
                <br />
                <a
                  href="https://fonts.google.com/specimen/Courier+Prime"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent underline"
                >
                  Google Fonts Link
                </a>
              </p>
              <div className="space-y-4">
                <div>
                  <p className="text-sm font-bold uppercase mb-1">Body Text</p>
                  <p className="text-body font-body">
                    Stop planning. Start doing. VERB eliminates procrastination by presenting tasks with violent clarity and forcing immediate execution through a stark, unbuffered interface that refuses to be ignored.
                  </p>
                  <p className="font-mono text-xs text-gray-500 mt-1">16px / 1rem</p>
                </div>
                <div>
                  <p className="text-sm font-bold uppercase mb-1">Caption</p>
                  <p className="font-body text-caption">
                    VERB © 2026. All rights reserved.
                  </p>
                  <p className="font-mono text-xs text-gray-500 mt-1">12px / 0.75rem</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Voice & Tone */}
        <section className="mb-20">
          <h2 className="font-heading text-h1 text-text-dark uppercase mb-6">
            Voice & Tone
          </h2>
          <div className="space-y-8 font-body">
            <div className="bg-white border-4 border-secondary p-8 shadow-hard">
              <h3 className="font-heading text-h3 uppercase mb-4">Core Principles</h3>
              <ul className="list-disc list-inside space-y-3 text-lg">
                <li><strong>Brutally direct:</strong> No sugarcoating. No motivational fluff. Just facts and demands.</li>
                <li><strong>Zero tolerance for excuses:</strong> The interface doesn&apos;t apologize for being harsh. It expects compliance.</li>
                <li><strong>Tactical clarity over comfort:</strong> Comfort is the enemy of progress. VERB is uncomfortable by design.</li>
                <li><strong>Imperative sentences:</strong> Always use command form: &quot;DO it&quot;, &quot;ACT now&quot;, &quot;STOP hesitating&quot;.</li>
                <li><strong>High contrast, no middle ground:</strong> Black or white. Action or inaction. Success or failure.</li>
              </ul>
            </div>

            <div className="bg-white border-4 border-secondary p-8 shadow-hard">
              <h3 className="font-heading text-h3 uppercase mb-4">Do&apos;s and Don&apos;ts</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-heading text-xl uppercase mb-3 text-green-600">DO</h4>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Use thick black borders (2px, 4px, 6px)</li>
                    <li>Use hard shadows with no blur</li>
                    <li>Use all uppercase for headlines</li>
                    <li>Use high contrast colors only</li>
                    <li>Use marquees for urgent messages</li>
                    <li>Add glitch effects on hover</li>
                    <li>Use Times New Roman for decorative text</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-heading text-xl uppercase mb-3 text-red-600">DON&apos;T</h4>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Use rounded corners (radius: 0 only)</li>
                    <li>Use soft colors, gradients, or pastels</li>
                    <li>Use soft shadows or blur effects</li>
                    <li>Be polite or apologetic</li>
                    <li>Use decorative fonts for body text</li>
                    <li>Add unnecessary animations</li>
                    <li>Use any color besides the palette</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Aesthetic References */}
        <section className="mb-20">
          <h2 className="font-heading text-h1 text-text-dark uppercase mb-6">
            Aesthetic Inspiration
          </h2>
          <div className="bg-white border-4 border-secondary p-8 shadow-hard font-body">
            <p className="text-lg mb-4">
              VERB&apos;s visual identity draws from two complementary design movements:
            </p>
            <ul className="list-disc list-inside space-y-4 text-base">
              <li>
                <strong>Neo-Brutalism:</strong> Raw, unpolished aesthetic with bold colors, thick borders, and a deliberate rejection of modern &quot;clean&quot; design. Features 2-4px black borders, hard rectangular shadows, and high-contrast color blocking.
              </li>
              <li>
                <strong>Y2K Revival:</strong> Late 90s/early 2000s digital aesthetic with glitch effects, marquee text bands, Times New Roman mixed with display fonts, and an aggressively retro feel.
              </li>
            </ul>
            <p className="text-lg mt-6">
              The combination creates a visual language that feels both tactical and chaotic, like a system designed to break through complacency. Every element screams urgency and demands attention. There is no serenity here—only action.
            </p>
          </div>
        </section>

        {/* Utility */}
        <section>
          <h2 className="font-heading text-h1 text-text-dark uppercase mb-6">
            Utility Classes
          </h2>
          <div className="bg-white border-4 border-secondary p-8 shadow-hard font-mono text-sm">
            <p className="mb-4">Custom Tailwind utilities defined in globals.css:</p>
            <pre className="bg-gray-800 text-green-400 p-4 overflow-x-auto">
              {`.border-hard { border: 3px solid #000; }
.shadow-hard { box-shadow: 4px 4px 0 0 #000; }
.marquee { overflow: hidden; white-space: nowrap; }
.marquee-content { display: inline-block; animation: marquee 20s linear infinite; }
.glitch-hover:hover { animation: glitch 0.3s infinite; }
.font-decorative { font-family: 'Times New Roman', serif; }`}
            </pre>
          </div>
        </section>
      </main>

      <footer className="bg-secondary text-primary py-8 border-t-4 border-secondary mt-16">
        <div className="container mx-auto px-4 text-center">
          <Link
            href="/"
            className="font-body text-sm underline hover:text-accent transition-colors"
          >
            ← Back to Home
          </Link>
        </div>
      </footer>
    </div>
  )
}
