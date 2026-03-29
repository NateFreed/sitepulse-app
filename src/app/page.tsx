'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();
  const [url, setUrl] = useState('');

  function handleAudit(e: React.FormEvent) {
    e.preventDefault();
    if (!url.trim()) return;
    let cleanUrl = url.trim();
    if (!cleanUrl.startsWith('http://') && !cleanUrl.startsWith('https://')) {
      cleanUrl = 'https://' + cleanUrl;
    }
    router.push(`/audit?url=${encodeURIComponent(cleanUrl)}`);
  }

  return (
    <main className="min-h-screen bg-gray-950 text-white flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-4 text-center">
        <div className="max-w-2xl">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-5">
            <span className="text-rose-400">Site</span>Pulse
          </h1>
          <p className="text-xl text-gray-400 mb-3">
            Know what&apos;s wrong with your website. Fix it fast.
          </p>
          <p className="text-sm text-gray-500 mb-8 max-w-md mx-auto">
            AI-powered website audit in plain English. Performance, SEO, mobile, and security.
          </p>
          <form onSubmit={handleAudit} className="flex gap-3 max-w-lg mx-auto mb-4">
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="Enter your website URL..."
              className="flex-1 px-5 py-4 bg-gray-900 border border-gray-800 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-rose-500/50 text-sm"
            />
            <button type="submit" className="px-8 py-4 bg-rose-500 hover:bg-rose-600 rounded-xl font-semibold text-white shadow-lg shadow-rose-500/25 transition-all hover:-translate-y-0.5">
              Audit Free
            </button>
          </form>
          <p className="text-xs text-gray-600">No signup required. Results in seconds.</p>
        </div>
      </div>
    </main>
  );
}
