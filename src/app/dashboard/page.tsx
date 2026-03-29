'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { getUser } from '@/lib/auth';
import ScoreGauge from '@/components/ScoreGauge';
import AppTutorial from '@/components/AppTutorial';
import { getGrade } from '@/lib/types';

// Mock data — will be replaced by Supabase queries
const MOCK_SITES = [
  {
    id: '1',
    name: 'My Business',
    url: 'https://mybusiness.com',
    monitoring_enabled: true,
    lastAudit: {
      overall_score: 72,
      performance_score: 65,
      seo_score: 78,
      accessibility_score: 85,
      best_practices_score: 60,
      created_at: '2026-03-27T10:00:00Z',
    },
    trend: +3,
  },
];

export default function DashboardPage() {
  const [loading, setLoading] = useState(true);
  const [sites] = useState(MOCK_SITES);

  useEffect(() => {
    async function init() {
      try {
        await getUser();
      } catch {} finally {
        setLoading(false);
      }
    }
    init();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-accent border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 space-y-6">
      <AppTutorial />
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-foreground">Monitored Sites</h1>
        <Link
          href="/audit"
          className="px-4 py-2 bg-accent hover:bg-accent-light rounded-xl text-sm font-semibold text-white shadow-sm shadow-accent/10 transition-all"
        >
          + New Audit
        </Link>
      </div>

      {/* Site cards */}
      <div className="space-y-4">
        {sites.map((site) => {
          const audit = site.lastAudit;
          return (
            <div key={site.id} className="glow-card p-6">
              <div className="flex items-center gap-6">
                {/* Overall score */}
                <ScoreGauge score={audit.overall_score} size="md" />

                {/* Site info */}
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-lg font-semibold text-foreground">{site.name}</h3>
                    {site.monitoring_enabled && (
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-success/15 text-success px-2 py-0.5 rounded-full">
                        Monitoring
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-muted mb-3">{site.url}</p>

                  {/* Category scores */}
                  <div className="flex gap-4">
                    {[
                      { label: 'Speed', score: audit.performance_score },
                      { label: 'SEO', score: audit.seo_score },
                      { label: 'Access.', score: audit.accessibility_score },
                      { label: 'Best Pr.', score: audit.best_practices_score },
                    ].map((cat) => {
                      const grade = getGrade(cat.score);
                      return (
                        <div key={cat.label} className="text-center">
                          <div className="text-lg font-bold" style={{ color: grade.color }}>
                            {grade.letter}
                          </div>
                          <div className="text-[10px] text-muted">{cat.label}</div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Trend + actions */}
                <div className="text-right">
                  {site.trend !== 0 && (
                    <div className={`text-sm font-medium mb-2 ${site.trend > 0 ? 'text-success' : 'text-danger'}`}>
                      {site.trend > 0 ? '↑' : '↓'} {Math.abs(site.trend)} pts
                    </div>
                  )}
                  <Link
                    href={`/audit?url=${encodeURIComponent(site.url)}`}
                    className="text-xs text-accent hover:text-accent-light font-medium transition-colors"
                  >
                    View Report →
                  </Link>
                  <p className="text-xs text-muted/50 mt-1">
                    Last: {new Date(audit.created_at).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {sites.length === 0 && (
        <div className="text-center py-16">
          <p className="text-muted mb-2">No sites monitored yet.</p>
          <p className="text-sm text-muted/60 mb-4">Run your first audit to start monitoring.</p>
          <Link href="/audit" className="px-6 py-3 bg-accent hover:bg-accent-light rounded-xl font-semibold text-white shadow-lg shadow-accent/25 transition-all inline-block">
            Audit a Site
          </Link>
        </div>
      )}
    </div>
  );
}
