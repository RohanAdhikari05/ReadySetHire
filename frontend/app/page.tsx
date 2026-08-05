import Link from "next/link"; 
import { redirect } from "next/navigation"; 
import { auth } from "@clerk/nextjs/server"; 

export default async function Home() { 
  const { userId } = await auth(); 
  
  // Redirect logged-in users instantly to avoid flashing landing page
  if (userId) redirect("/dashboard"); 

  return ( 
    <div className="min-h-screen bg-zinc-50 text-zinc-900 font-sans dark:bg-zinc-950 dark:text-zinc-50 selection:bg-blue-500 selection:text-white"> 
      
      {/* 1. NAVBAR */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-zinc-200/80 bg-white/80 backdrop-blur-md dark:border-zinc-800/80 dark:bg-zinc-950/80">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tight text-blue-600 dark:text-blue-500">
            <span>🤖</span> ReadySetHire
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-600 dark:text-zinc-400">
            <Link href="#features" className="hover:text-blue-600 dark:hover:text-blue-500 transition">Features</Link>
            <Link href="#pricing" className="hover:text-blue-600 dark:hover:text-blue-500 transition">Pricing</Link>
            <Link href="#faq" className="hover:text-blue-600 dark:hover:text-blue-500 transition">FAQ</Link>
          </div>

          {/* Auth Actions */}
          <div className="flex items-center gap-4">
            <Link href="/sign-in" className="text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50 transition">
              Sign In
            </Link> 
            <Link href="/sign-up" className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition"> 
              Get Started Free
            </Link> 
          </div>
        </div>
      </nav>

      {/* 2. HERO SECTION */}
      <section className="relative pt-32 pb-24 overflow-hidden lg:pt-40 lg:pb-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <span className="inline-flex items-center rounded-full bg-blue-50 dark:bg-blue-950/50 px-3 py-1 text-sm font-medium text-blue-700 dark:text-blue-400 ring-1 ring-inset ring-blue-700/10 dark:ring-blue-400/20 mb-6">
            Powered by Next-Gen LLMs
          </span>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl max-w-3xl mx-auto bg-gradient-to-b from-zinc-900 to-zinc-600 dark:from-zinc-50 dark:to-zinc-400 bg-clip-text text-transparent">
            Ace your next tech interview with real-time AI
          </h1>
          <p className="mt-6 text-lg leading-8 text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            Practice mock interviews tailored to specific job descriptions. Get instant feedback on your answers, body language, and pacing.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Link href="/sign-up" className="rounded-xl bg-blue-600 px-6 py-3 text-base font-semibold text-white shadow-md hover:bg-blue-500 transition">
              Start Free Mock Interview
            </Link>
            <Link href="#features" className="text-base font-semibold leading-6 text-zinc-900 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-500 transition">
              See how it works <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
        {/* Subtle Background Glow */}
        <div className="absolute top-1/2 left-1/2 -z-10 h-[600px] w-[600px] -translate-x-1/12 -translate-y-1/2 rounded-full bg-blue-500/10 blur-[120px] dark:bg-blue-500/5" />
      </section>

      {/* 3. FEATURES SECTION */}
      <section id="features" className="py-24 border-y border-zinc-200 dark:border-zinc-900 bg-zinc-100/50 dark:bg-zinc-900/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Everything you need to get hired</h2>
            <p className="mt-4 text-zinc-600 dark:text-zinc-400">Stop guessing what interviewers want. Let AI analyze your performance scientifically.</p>
          </div>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {/* Feature 1 */}
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-8 shadow-sm">
              <div className="text-2xl mb-4">🎙️</div>
              <h3 className="text-lg font-semibold mb-2">Voice & Text Analytics</h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">Speak naturally. Our engine processes audio to evaluate your delivery speed, filler words, and tone.</p>
            </div>
            {/* Feature 2 */}
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-8 shadow-sm">
              <div className="text-2xl mb-4">🎯</div>
              <h3 className="text-lg font-semibold mb-2">Role-Specific Questions</h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">Paste any job description to generate dynamically customized technical and situational prompts.</p>
            </div>
            {/* Feature 3 */}
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-8 shadow-sm">
              <div className="text-2xl mb-4">📈</div>
              <h3 className="text-lg font-semibold mb-2">Instant Score Breakdown</h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">Receive an immediate rubric-based score highlighting exactly where your argument lacked evidence.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FAQ SECTION */}
      <section id="faq" className="py-24 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold tracking-tight text-center mb-12">Frequently Asked Questions</h2>
        <div className="space-y-8">
          <div>
            <h4 className="text-base font-semibold mb-2">How accurate is the AI feedback?</h4>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">Extremely. TalkPrep leverages state-of-the-art linguistic models fine-tuned on thousands of successful tech and product management interviews.</p>
          </div>
          <div>
            <h4 className="text-base font-semibold mb-2">Do I need a webcam to use this?</h4>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">No, you can do audio-only simulation or pure text chat practice if you prefer not to use your camera.</p>
          </div>
        </div>
      </section>

      {/* 5. FOOTER */}
      <footer className="border-t border-zinc-200 dark:border-zinc-900 py-8 text-center text-xs text-zinc-500">
        <p>&copy; {new Date().getFullYear()} TalkPrep.ai. All rights reserved.</p>
      </footer>

    </div> 
  ); 
}

