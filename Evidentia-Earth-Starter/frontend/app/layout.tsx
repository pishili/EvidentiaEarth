import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Evidentia Earth — Site Risk Intelligence',
  description: 'AI-powered evidence engine for site and land risk screening',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#0a0f1e] text-slate-100 antialiased">
        <nav className="border-b border-slate-800/60 bg-[#0a0f1e]/80 backdrop-blur-md sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
            <a href="/" className="flex items-center gap-2.5 group">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-500/20">
                <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" />
                </svg>
              </div>
              <span className="font-semibold text-white tracking-tight">Evidentia<span className="text-emerald-400">Earth</span></span>
            </a>
            <div className="flex items-center gap-6 text-sm text-slate-400">
              <span className="hidden sm:flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Live data
              </span>
              <a href="http://localhost:8000/docs" target="_blank" rel="noopener noreferrer"
                className="hover:text-slate-200 transition-colors">API Docs</a>
            </div>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}
