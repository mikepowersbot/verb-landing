import Link from "next/link"
import { Target, Zap, Shield, Ban } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative bg-secondary text-primary min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background decorative VERB watermark */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="font-decorative text-[20vw] text-white/5 select-none">
            VERB
          </div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center space-y-8">
            <h1 className="font-heading text-hero md:text-6xl lg:text-7xl font-bold uppercase tracking-tighter">
              STOP SCROLLING
            </h1>
            <p className="font-body text-xl md:text-2xl max-w-2xl mx-auto">
              Stop planning. Start doing.
            </p>
            <div className="pt-8">
              <Button
                variant="brutal"
                size="3xl"
                className="glitch-hover"
                aria-label="Do it now - take action immediately"
              >
                DO IT NOW
              </Button>
            </div>
          </div>
        </div>

        {/* Marquee Banner */}
        <div className="absolute bottom-0 left-0 right-0 bg-accent text-white overflow-hidden border-t-4 border-secondary">
          <div className="marquee">
            <div className="marquee-content font-heading text-2xl uppercase tracking-wider">
              PROCRASTINATION IS A DISEASE. VERB IS THE CURE. • PROCRASTINATION IS A DISEASE. VERB IS THE CURE. • PROCRASTINATION IS A DISEASE. VERB IS THE CURE. • PROCRASTINATION IS A DISEASE. VERB IS THE CURE. • PROCRASTINATION IS A DISEASE. VERB IS THE CURE. •
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="font-heading text-h2 text-text-dark text-center mb-16 uppercase">
            BENEFITS
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="border-hard shadow-hard bg-white">
              <CardHeader>
                <div className="bg-accent text-white p-4 border-b-4 border-secondary mb-4">
                  <Target className="w-8 h-8" />
                </div>
                <CardTitle className="font-heading text-h3 uppercase">
                  Instant Execution
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="font-body text-base text-text-dark">
                  No planning mode. No settings. Just one button. Action is immediate and irreversible.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-hard shadow-hard bg-white">
              <CardHeader>
                <div className="bg-text-dark text-white p-4 border-b-4 border-secondary mb-4">
                  <Zap className="w-8 h-8" />
                </div>
                <CardTitle className="font-heading text-h3 uppercase">
                  Zero Config
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="font-body text-base text-text-dark">
                  No accounts. No syncing. No learning curve. It just works. Period.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-hard shadow-hard bg-white">
              <CardHeader>
                <div className="bg-accent text-white p-4 border-b-4 border-secondary mb-4">
                  <Shield className="w-8 h-8" />
                </div>
                <CardTitle className="font-heading text-h3 uppercase">
                  Brutal Accountability
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="font-body text-base text-text-dark">
                  The interface doesn&apos;t apologize. It demands. You either do it or you don&apos;t. No excuses.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-hard shadow-hard bg-white">
              <CardHeader>
                <div className="bg-text-dark text-white p-4 border-b-4 border-secondary mb-4">
                  <Ban className="w-8 h-8" />
                </div>
                <CardTitle className="font-heading text-h3 uppercase">
                  No Escape
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="font-body text-base text-text-dark">
                  No snooze. No &quot;remind me later&quot;. No back buttons. You face the task head-on.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-secondary text-primary">
        <div className="container mx-auto px-4">
          <h2 className="font-heading text-h2 text-center mb-16 uppercase">
            Testimonials
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-primary text-secondary p-8 border-4 border-primary shadow-hard font-mono text-lg">
              <p className="mb-4">
                &quot;VERB changed my life. I finally cleaned my garage. I finally wrote that novel. I finally called my mother.&quot;
              </p>
              <p className="text-right font-bold">— D.K.</p>
            </div>

            <div className="bg-primary text-secondary p-8 border-4 border-primary shadow-hard font-mono text-lg">
              <p className="mb-4">
                &quot;I&apos;ve tried every productivity app. They all ask too much. VERB asks for one thing: DO. It&apos;s perfect.&quot;
              </p>
              <p className="text-right font-bold">— S.R.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 bg-background text-text-dark">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-heading text-h1 mb-8 uppercase">
            READY TO ACT?
          </h2>
          <p className="font-body text-xl mb-12 max-w-2xl mx-auto">
            Your future self will thank you. Or hate you. Either way, something happens.
          </p>
          <Button
            variant="brutal"
            size="3xl"
            className="border-6 border-secondary shadow-hard glitch-hover"
            aria-label="Take action now with VERB"
          >
            DO IT NOW
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-secondary text-primary py-12 border-t-4 border-secondary">
        <div className="container mx-auto px-4 text-center">
          <p className="font-heading text-2xl uppercase tracking-wider mb-4">
            VERB
          </p>
          <p className="font-body text-sm opacity-80">
            © {new Date().getFullYear()} VERB. All rights reserved.
          </p>
          <Link
            href="/brand-guidelines"
            className="font-body text-sm underline mt-4 inline-block hover:text-accent transition-colors"
          >
            Brand Guidelines
          </Link>
        </div>
      </footer>
    </div>
  )
}
