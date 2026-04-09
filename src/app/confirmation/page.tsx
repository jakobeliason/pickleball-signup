"use client";

import Link from "next/link";

export default function Confirmation() {
  return (
    <main className="flex-1 pickle-pattern flex flex-col">
      {/* Header */}
      <header className="w-full border-b border-pickle-light-gray/50">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="text-2xl font-bold tracking-tight">
              <span className="text-white">Pickle</span>
              <span className="text-pickle-green"> Robot</span>
            </div>
          </div>
          <div className="text-sm text-gray-400">
            MODEX 2026 &bull; Booth C14174
          </div>
        </div>
      </header>

      {/* Confirmation Content */}
      <section className="flex-1 flex items-center justify-center px-4 py-16">
        <div className="max-w-lg w-full text-center">
          {/* Success Icon */}
          <div className="mb-6 inline-flex items-center justify-center w-20 h-20 rounded-full bg-pickle-green/10 border-2 border-pickle-green">
            <svg
              className="w-10 h-10 text-pickle-green"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold mb-4">
            You&rsquo;re <span className="text-pickle-green">Signed Up!</span>
          </h1>

          <p className="text-lg text-gray-300 mb-6">
            Head to{" "}
            <span className="font-semibold text-white">Booth C14174</span>{" "}and
            let the team know you&rsquo;re ready to play. See you on the court!
          </p>

          <div className="bg-pickle-gray border border-pickle-light-gray rounded-xl p-5 mb-8 text-left">
            <h3 className="text-sm font-semibold text-pickle-green mb-3 uppercase tracking-wider">
              While you&rsquo;re here...
            </h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              Pickle Robot builds autonomous truck unloading systems powered by
              Physical AI. Our robots deploy in days, not months, and can unload
              400&ndash;1,500 cases per hour. Ask our team for a live demo!
            </p>
          </div>

          <Link
            href="/"
            className="inline-block text-sm text-pickle-green hover:underline"
          >
            &larr; Back to Sign Up
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-pickle-light-gray/50 py-6 text-center text-xs text-gray-500">
        <p>
          &copy; 2026 Pickle Robot, Inc. &bull; Physical AI for Supply Chain
          Automation
        </p>
        <p className="mt-1">
          MODEX 2026 &bull; Atlanta, GA &bull; April 13&ndash;16, 2026
        </p>
      </footer>
    </main>
  );
}
