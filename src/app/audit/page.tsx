'use client';

import { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import ScoreGauge from '@/components/ScoreGauge';
import CategoryCard from '@/components/CategoryCard';
import RecommendationCard from '@/components/RecommendationCard';

// Mock audit data — will be replaced by real API calls
const MOCK_AUDIT = {
  url: 'https://example.com',
  overallScore: 67,
  categories: [
    { name: 'Performance', icon: '⚡', score: 72, issues: 3, description: 'Page load speed and core web vitals' },
    { name: 'SEO', icon: '🔍', score: 58, issues: 5, description: 'Search engine optimization and discoverability' },
    { name: 'Mobile', icon: '📱', score: 85, issues: 1, description: 'Mobile responsiveness and usability' },
    { name: 'Security', icon: '🔒', score: 53, issues: 4, description: 'HTTPS, headers, and vulnerability checks' },
  ],
  recommendations: [
    {
      title: 'Enable text compression',
      description: 'Your server is not compressing text-based resources (HTML, CSS, JS).',
      severity: 'critical' as const,
      category: 'Performance',
      impact: 'Enabling gzip or Brotli compression can reduce transfer size by 60-80%, significantly improving load times.',
      fixSteps: [
        'If using Nginx, add "gzip on;" to your server config',
        'If using Cloudflare, enable Brotli in Speed → Optimization settings',
        'Verify compression with curl -H "Accept-Encoding: gzip" -I your-url',
      ],
    },
    {
      title: 'Add meta descriptions to all pages',
      description: '3 pages are missing meta descriptions, reducing click-through rates from search results.',
      severity: 'warning' as const,
      category: 'SEO',
      impact: 'Pages with meta descriptions get 5.8% higher click-through rates on average.',
      fixSteps: [
        'Add a unique <meta name="description"> tag to each page\'s <head>',
        'Keep descriptions between 120-160 characters',
        'Include your primary keyword naturally in the description',
      ],
    },
    {
      title: 'Missing HTTPS redirect',
      description: 'HTTP version of your site is accessible without redirecting to HTTPS.',
      severity: 'critical' as const,
      category: 'Security',
      impact: 'Non-HTTPS sites are flagged as "Not Secure" by Chrome, reducing user trust and hurting SEO rankings.',
      fixSteps: [
        'Add a 301 redirect from HTTP to HTTPS in your server config',
        'In Cloudflare: SSL/TLS → Edge Certificates → Always Use HTTPS → On',
        'Test with: curl -I http://your-domain.com (should show 301 redirect)',
      ],
    },
    {
      title: 'Images not optimized',
      description: 'Several images are served without modern formats or proper sizing.',
      severity: 'warning' as const,
      category: 'Performance',
      impact: 'Optimized images load 40-60% faster. Consider WebP format and responsive srcset attributes.',
      fixSteps: [
        'Convert images to WebP format using tools like Squoosh or ImageOptim',
        'Add width and height attributes to prevent layout shifts',
        'Use srcset for responsive images on different screen sizes',
      ],
    },
    {
      title: 'Missing Open Graph tags',
      description: 'Your pages lack Open Graph meta tags for social media sharing.',
      severity: 'info' as const,
      category: 'SEO',
      impact: 'Pages shared on social media will show generic previews instead of custom titles, descriptions, and images.',
      fixSteps: [
        'Add og:title, og:description, og:image meta tags to each page',
        'Use an image at least 1200x630px for optimal social previews',
        'Test with Facebook\'s Sharing Debugger or Twitter Card Validator',
      ],
    },
  ],
};

function AuditContent() {
  const searchParams = useSearchParams();
  const url = searchParams.get('url');
  const [scanning, setScanning] = useState(false);
  const [inputUrl, setInputUrl] = useState(url || '');
  const [auditData, setAuditData] = useState(url ? MOCK_AUDIT : null);

  async function handleScan(e: React.FormEvent) {
    e.preventDefault();
    if (!inputUrl.trim()) return;
    setScanning(true);
    // Simulate scan delay
    setTimeout(() => {
      setAuditData({ ...MOCK_AUDIT, url: inputUrl.trim() });
      setScanning(false);
    }, 2000);
  }

  async function handleShare() {
    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch {}
  }

  return (
    <div className="max-w-3xl mx-auto py-8 px-4 space-y-8">
      {/* URL input */}
      <form onSubmit={handleScan} className="flex gap-3">
        <input
          type="url"
          value={inputUrl}
          onChange={(e) => setInputUrl(e.target.value)}
          placeholder="Enter your website URL..."
          className="flex-1 px-4 py-3 bg-surface border border-border rounded-xl text-foreground placeholder-muted/50 focus:outline-none focus:ring-2 focus:ring-accent/50 text-sm"
          required
        />
        <button
          type="submit"
          disabled={scanning}
          className="px-6 py-3 bg-accent hover:bg-accent-light disabled:opacity-50 rounded-xl font-semibold text-white shadow-lg shadow-accent/25 transition-all"
        >
          {scanning ? 'Scanning...' : 'Audit Site'}
        </button>
      </form>

      {/* Scanning state */}
      {scanning && (
        <div className="text-center py-16">
          <div className="h-10 w-10 mx-auto mb-4 animate-spin rounded-full border-3 border-accent border-t-transparent" />
          <p className="text-foreground font-medium">Analyzing {inputUrl}...</p>
          <p className="text-sm text-muted mt-1">Checking performance, SEO, mobile, and security</p>
        </div>
      )}

      {/* Audit results */}
      {auditData && !scanning && (
        <>
          {/* Overall score */}
          <div className="text-center">
            <ScoreGauge score={auditData.overallScore} size="lg" label="Overall Score" />
            <p className="text-sm text-muted mt-3">{auditData.url}</p>
            <button
              onClick={handleShare}
              className="mt-3 text-xs text-accent hover:text-accent-light font-medium transition-colors"
            >
              Share your score →
            </button>
          </div>

          {/* Category breakdown */}
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-muted mb-3">Categories</h2>
            <div className="grid grid-cols-2 gap-3">
              {auditData.categories.map((cat) => (
                <CategoryCard
                  key={cat.name}
                  name={cat.name}
                  score={cat.score}
                  icon={cat.icon}
                  issues={cat.issues}
                  description={cat.description}
                />
              ))}
            </div>
          </div>

          {/* Recommendations */}
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-muted mb-3">
              Recommendations ({auditData.recommendations.length})
            </h2>
            <div className="space-y-2">
              {auditData.recommendations.map((rec, i) => (
                <RecommendationCard key={i} {...rec} />
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="glow-card p-6 text-center">
            <h3 className="text-lg font-semibold text-foreground mb-2">Want weekly monitoring?</h3>
            <p className="text-sm text-muted mb-4">Get alerted when your site breaks. AI recommendations updated weekly.</p>
            <a href="/auth/signup" className="inline-block px-6 py-3 bg-accent hover:bg-accent-light rounded-xl font-semibold text-white shadow-lg shadow-accent/25 transition-all">
              Start Free Monitoring
            </a>
          </div>
        </>
      )}
    </div>
  );
}

export default function AuditPage() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center py-20">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-accent border-t-transparent" />
      </div>
    }>
      <AuditContent />
    </Suspense>
  );
}
